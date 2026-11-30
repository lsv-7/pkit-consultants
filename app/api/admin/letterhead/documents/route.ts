import { NextResponse } from "next/server";
import { verifyAdmin } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export async function GET() {
  const isAdmin = await verifyAdmin();
  if (!isAdmin) {
    return NextResponse.json({ success: false, error: "Unauthorized access" }, { status: 401 });
  }

  try {
    const docs = await prisma.letterheadDocument.findMany({
      orderBy: { createdAt: "desc" },
      take: 100,
    });

    // Map to frontend expected shape
    const formatted = docs.map((d) => ({
      id: d.id,
      title: d.title,
      recipientName: d.recipientName,
      recipientCompany: d.recipientCompany || "",
      documentType: d.documentType,
      refNo: d.refNo || "",
      date: d.date,
      format: d.format,
      createdAt: d.createdAt.toISOString(),
      createdBy: d.createdBy,
      data: {
        refNo: d.refNo || "",
        date: d.date,
        recipientName: d.recipientName,
        recipientTitle: d.recipientTitle || "",
        recipientCompany: d.recipientCompany || "",
        recipientAddress: d.recipientAddress || "",
        subject: d.subject || "",
        salutation: d.salutation || "",
        body: d.body,
        closing: d.closing || "Sincerely,",
        signatoryName: d.signatoryName || "M. Prasanna Kumar",
        signatoryTitle: d.signatoryTitle || "Founder & Managing Director",
        signatoryCompany: d.signatoryCompany || "PK IT Consultants",
        includeSignature: d.includeSignature,
        referenceNotes: d.referenceNotes || "",
      },
    }));

    return NextResponse.json({ success: true, documents: formatted });
  } catch (err: unknown) {
    console.error("Failed to fetch documents from database:", err);
    return NextResponse.json(
      { success: false, error: err instanceof Error ? err.message : "Failed to load documents" },
      { status: 500 }
    );
  }
}

export async function POST(req: Request) {
  const isAdmin = await verifyAdmin();
  if (!isAdmin) {
    return NextResponse.json({ success: false, error: "Unauthorized access" }, { status: 401 });
  }

  try {
    const payload = await req.json();

    const created = await prisma.letterheadDocument.create({
      data: {
        title: payload.title || payload.subject || "Official Correspondence",
        documentType: payload.documentType || "Official Business Letter",
        refNo: payload.refNo || null,
        date: payload.date || new Date().toISOString().split("T")[0],
        recipientName: payload.recipientName || "General Recipient",
        recipientTitle: payload.recipientTitle || null,
        recipientCompany: payload.recipientCompany || null,
        recipientAddress: payload.recipientAddress || null,
        subject: payload.subject || null,
        salutation: payload.salutation || null,
        body: payload.body || "",
        closing: payload.closing || "Sincerely,",
        signatoryName: payload.signatoryName || "M. Prasanna Kumar",
        signatoryTitle: payload.signatoryTitle || "Founder & Managing Director",
        signatoryCompany: payload.signatoryCompany || "PK IT Consultants",
        referenceNotes: payload.referenceNotes || null,
        includeSignature: payload.includeSignature !== false,
        format: payload.format || "PDF & DOCX",
        createdBy: "Administrator",
      },
    });

    return NextResponse.json({
      success: true,
      document: {
        id: created.id,
        title: created.title,
        recipientName: created.recipientName,
        recipientCompany: created.recipientCompany || "",
        documentType: created.documentType,
        refNo: created.refNo || "",
        date: created.date,
        format: created.format,
        createdAt: created.createdAt.toISOString(),
        createdBy: created.createdBy,
        data: payload,
      },
    });
  } catch (err: unknown) {
    console.error("Failed to save document to database:", err);
    return NextResponse.json(
      { success: false, error: err instanceof Error ? err.message : "Failed to save document" },
      { status: 500 }
    );
  }
}

export async function DELETE(req: Request) {
  const isAdmin = await verifyAdmin();
  if (!isAdmin) {
    return NextResponse.json({ success: false, error: "Unauthorized access" }, { status: 401 });
  }

  try {
    const { searchParams } = new URL(req.url);
    const id = searchParams.get("id");

    if (!id) {
      return NextResponse.json({ success: false, error: "Document ID is required" }, { status: 400 });
    }

    await prisma.letterheadDocument.delete({
      where: { id },
    });

    return NextResponse.json({ success: true, message: "Document deleted successfully" });
  } catch (err: unknown) {
    console.error("Failed to delete document from database:", err);
    return NextResponse.json(
      { success: false, error: err instanceof Error ? err.message : "Failed to delete document" },
      { status: 500 }
    );
  }
}
