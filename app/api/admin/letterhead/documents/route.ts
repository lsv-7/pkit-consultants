import { NextResponse } from "next/server";
import { verifyAdmin } from "@/lib/auth";
import fs from "fs";
import path from "path";

const DATA_DIR = path.join(process.cwd(), "data");
const DOCS_FILE = path.join(DATA_DIR, "letterhead-documents.json");

function ensureStorage() {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
  if (!fs.existsSync(DOCS_FILE)) {
    fs.writeFileSync(DOCS_FILE, JSON.stringify([], null, 2), "utf-8");
  }
}

function readDocuments(): any[] {
  ensureStorage();
  try {
    const raw = fs.readFileSync(DOCS_FILE, "utf-8");
    return JSON.parse(raw);
  } catch {
    return [];
  }
}

function writeDocuments(docs: any[]) {
  ensureStorage();
  fs.writeFileSync(DOCS_FILE, JSON.stringify(docs, null, 2), "utf-8");
}

export async function GET() {
  const isAdmin = await verifyAdmin();
  if (!isAdmin) {
    return NextResponse.json({ success: false, error: "Unauthorized access" }, { status: 401 });
  }

  const docs = readDocuments();
  return NextResponse.json({ success: true, documents: docs });
}

export async function POST(req: Request) {
  const isAdmin = await verifyAdmin();
  if (!isAdmin) {
    return NextResponse.json({ success: false, error: "Unauthorized access" }, { status: 401 });
  }

  try {
    const payload = await req.json();
    const docs = readDocuments();

    const newDoc = {
      id: payload.id || `LH-${Date.now()}-${Math.random().toString(36).substring(2, 7)}`,
      title: payload.title || payload.subject || "Official Correspondence",
      recipientName: payload.recipientName || "General Recipient",
      recipientCompany: payload.recipientCompany || "",
      documentType: payload.documentType || "Official Business Letter",
      refNo: payload.refNo || "",
      date: payload.date || new Date().toISOString().split("T")[0],
      format: payload.format || "PDF & DOCX",
      createdAt: new Date().toISOString(),
      createdBy: "Administrator",
      data: payload,
    };

    // Prepend new document
    const updated = [newDoc, ...docs.filter((d) => d.id !== newDoc.id)].slice(0, 50);
    writeDocuments(updated);

    return NextResponse.json({ success: true, document: newDoc });
  } catch (err: unknown) {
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

    const docs = readDocuments();
    const filtered = docs.filter((d) => d.id !== id);
    writeDocuments(filtered);

    return NextResponse.json({ success: true, message: "Document deleted successfully" });
  } catch (err: unknown) {
    return NextResponse.json(
      { success: false, error: err instanceof Error ? err.message : "Failed to delete document" },
      { status: 500 }
    );
  }
}
