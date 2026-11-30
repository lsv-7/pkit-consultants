import { NextResponse } from "next/server";
import { verifyAdmin } from "@/lib/auth";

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
      const mammoth = await import("mammoth");
      const result = await mammoth.extractRawText({ buffer });
      extractedText = result.value || "";
    } else if (filename.endsWith(".pdf")) {
      try {
        const { PDFParse } = await import("pdf-parse");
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
    let closing = "";
    let signatoryName = "";
    let signatoryTitle = "";

    const bodyLines: string[] = [];
    let insideBody = false;

    for (let i = 0; i < lines.length; i++) {
      const line = lines[i];

      // Match Reference Number (e.g. Ref:, Ref No:, Ref:)
      if (!refNo && /^ref(\.|\s*no\.?|\s*:)/i.test(line)) {
        refNo = line.replace(/^ref(\.|\s*no\.?|\s*:)\s*/i, "").trim();
        continue;
      }

      // Match Date
      if (!date && /^(date\s*:|[0-9]{1,2}[\/\-\.][0-9]{1,2}[\/\-\.][0-9]{2,4}|(?:jan|feb|mar|apr|may|jun|jul|aug|sep|oct|nov|dec)[a-z]*\s+[0-9]{1,2},?\s+[0-9]{4})/i.test(line)) {
        date = line.replace(/^date\s*:\s*/i, "").trim();
        continue;
      }

      // Match Subject Line
      if (!subject && /^(subject|sub|re)\s*:\s*/i.test(line)) {
        subject = line.replace(/^(subject|sub|re)\s*:\s*/i, "").trim();
        continue;
      }

      // Match Salutation (e.g. Dear Mr. Smith, Respected Sir, Attention:)
      if (!salutation && /^(dear\s+|to\s+whom|respected\s+|attention\s*:)/i.test(line)) {
        salutation = line.trim();
        insideBody = true;
        continue;
      }

      // Match Closing (e.g. Sincerely, Regards, Best regards, Yours truly)
      if (insideBody && /^(sincerely|regards|best\s+regards|yours\s+sincerely|yours\s+faithfully|yours\s+truly|warm\s+regards),?$/i.test(line)) {
        closing = line.trim();
        // Subsequent lines after closing are typically signatory name & title
        if (i + 1 < lines.length) signatoryName = lines[i + 1].trim();
        if (i + 2 < lines.length) signatoryTitle = lines[i + 2].trim();
        break; // Stop collecting body
      }

      if (insideBody) {
        bodyLines.push(line);
      } else {
        // Before salutation, lines are likely recipient block
        if (!recipientName && !/^(pk\s+it|connecting)/i.test(line)) {
          recipientName = line;
        } else if (!recipientCompany) {
          recipientCompany = line;
        } else if (!recipientAddress) {
          recipientAddress = line;
        } else {
          recipientAddress += ", " + line;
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
