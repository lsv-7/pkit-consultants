import { NextResponse } from "next/server";
import { verifyAdmin } from "@/lib/auth";
import mammoth from "mammoth";
import { PDFParse } from "pdf-parse";

export async function POST(req: Request) {
  const isAdmin = await verifyAdmin();
  if (!isAdmin) {
    return NextResponse.json({ success: false, error: "Unauthorized access" }, { status: 401 });
  }

  try {
    const formData = await req.formData();
    const file = formData.get("file") as File | null;

    if (!file) {
      return NextResponse.json(
        { success: false, error: "No document file uploaded" },
        { status: 400 }
      );
    }

    // File size limit: 10MB
    const MAX_SIZE = 10 * 1024 * 1024;
    if (file.size > MAX_SIZE) {
      return NextResponse.json(
        { success: false, error: "File exceeds 10MB maximum limit" },
        { status: 400 }
      );
    }

    const filename = file.name.toLowerCase();
    const arrayBuffer = await file.arrayBuffer();
    const buffer = Buffer.from(arrayBuffer);

    let extractedText = "";
    let isScannedPdf = false;

    if (filename.endsWith(".docx")) {
      const result = await mammoth.extractRawText({ buffer });
      extractedText = result.value || "";
    } else if (filename.endsWith(".pdf")) {
      try {
        const parser = new PDFParse(new Uint8Array(buffer));
        const parsed = await parser.getText();
        extractedText = parsed.text || "";
        await parser.destroy();

        // If PDF contains very little text (e.g. less than 20 characters), it's likely a scanned image
        if (extractedText.trim().length < 20) {
          isScannedPdf = true;
        }
      } catch (pdfErr) {
        console.error("PDF parse error:", pdfErr);
        isScannedPdf = true;
      }
    } else if (filename.endsWith(".txt") || filename.endsWith(".md")) {
      extractedText = buffer.toString("utf-8");
    } else {
      return NextResponse.json(
        {
          success: false,
          error: "Unsupported file format. Please upload a Word document (.docx), PDF (.pdf), or text file (.txt).",
        },
        { status: 400 }
      );
    }

    if (isScannedPdf) {
      return NextResponse.json({
        success: false,
        isScanned: true,
        error:
          "This PDF appears to contain scanned images or flat graphics without an OCR/selectable text layer. Please type or paste your letter text directly into the editor.",
      });
    }

    if (!extractedText.trim()) {
      return NextResponse.json({
        success: false,
        error: "The uploaded file is empty or could not be parsed. Please check the document content.",
      });
    }

    // Clean up carriage returns
    const normalized = extractedText.replace(/\r\n/g, "\n").replace(/\r/g, "\n").trim();

    // Intelligent parser for common letter elements
    const lines = normalized.split("\n").map((l) => l.trim()).filter(Boolean);

    let refNo = "";
    let date = "";
    let recipientName = "";
    let recipientTitle = "";
    let recipientCompany = "";
    let recipientAddress = "";
    let subject = "";
    let salutation = "";
    let closing = "Sincerely,";
    let signatoryName = "M. Prasanna Kumar";
    let signatoryTitle = "Founder & Managing Director";
    const bodyLines: string[] = [];

    let inBody = false;

    for (let i = 0; i < lines.length; i++) {
      const line = lines[i];

      // Ref No
      const refMatch = line.match(/^(?:ref(?:erence)?(?:\s*no\.?)?)\s*[:\-]\s*(.*)$/i);
      if (refMatch && !refNo) {
        refNo = refMatch[1].trim();
        continue;
      }

      // Date
      const dateMatch = line.match(/^(?:date)\s*[:\-]\s*(.*)$/i);
      if (dateMatch && !date) {
        date = dateMatch[1].trim();
        continue;
      }

      // Subject
      const subjMatch = line.match(/^(?:subject|re|sub)\s*[:\-]\s*(.*)$/i);
      if (subjMatch && !subject) {
        subject = subjMatch[1].trim();
        continue;
      }

      // Salutation (Dear ...)
      if (/^(?:dear|to whom|esteemed|respected|distinguished)\b/i.test(line) && !salutation) {
        salutation = line;
        inBody = true;
        continue;
      }

      // Closing (Sincerely, Regards, etc.)
      const closingMatch = line.match(/^(?:sincerely|warm regards|best regards|respectfully|yours faithfully|with kind regards),?$/i);
      if (closingMatch && inBody) {
        closing = line.endsWith(",") ? line : `${line},`;
        if (i + 1 < lines.length) {
          signatoryName = lines[i + 1];
        }
        if (i + 2 < lines.length) {
          signatoryTitle = lines[i + 2];
        }
        break;
      }

      // Recipient (To: ...)
      const toMatch = line.match(/^to\s*[:\-]\s*(.*)$/i);
      if (toMatch && !recipientName && !inBody) {
        recipientName = toMatch[1].trim();
        continue;
      }

      // Body lines
      if (inBody) {
        bodyLines.push(line);
      } else {
        // Pre-body lines that didn't match metadata
        if (!recipientName && i < 4) {
          recipientName = line;
        } else {
          bodyLines.push(line);
        }
      }
    }

    const bodyText = bodyLines.length > 0 ? bodyLines.join("\n\n") : normalized;

    return NextResponse.json({
      success: true,
      extracted: {
        raw: normalized,
        refNo,
        date,
        recipientName,
        recipientTitle,
        recipientCompany,
        recipientAddress,
        subject,
        salutation: salutation || "Dear Sir / Madam,",
        body: bodyText,
        closing,
        signatoryName,
        signatoryTitle,
      },
    });
  } catch (err: unknown) {
    console.error("Document extraction error:", err);
    return NextResponse.json(
      { success: false, error: err instanceof Error ? err.message : "Failed to extract document content" },
      { status: 500 }
    );
  }
}
