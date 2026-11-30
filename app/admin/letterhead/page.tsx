"use client";

import { useState, useRef, useEffect } from "react";
import Link from "next/link";
import {
  FileSignature,
  Printer,
  Download,
  ArrowLeft,
  Copy,
  Check,
  RefreshCw,
  Sparkles,
  Building2,
  Calendar,
  User,
  FileText,
  ShieldCheck,
  Eye,
  Edit3,
  Upload,
  Clipboard,
  History,
  Trash2,
  AlertCircle,
  FileDown,
  Maximize2,
  ZoomIn,
  ZoomOut,
  ChevronDown,
  Layers,
  CheckCircle2,
  Search,
} from "lucide-react";
import { Button } from "@/components/ui/Button";
import { COMPANY } from "@/lib/company";
import { formatDisplayDate, formatDateInput } from "@/lib/date";

interface LetterheadData {
  refNo: string;
  date: string;
  recipientName: string;
  recipientTitle: string;
  recipientCompany: string;
  recipientAddress: string;
  subject: string;
  salutation: string;
  body: string;
  closing: string;
  includeSignature: boolean;
  signatoryName: string;
  signatoryTitle: string;
  signatoryCompany: string;
  referenceNotes?: string;
}

interface SavedDoc {
  id: string;
  title: string;
  recipientName: string;
  recipientCompany: string;
  documentType: string;
  refNo: string;
  date: string;
  format: string;
  createdAt: string;
  data: LetterheadData;
}

// 9 Comprehensive Official Document Types
const DOCUMENT_PRESETS: Record<
  string,
  { label: string; defaultTitle: string; defaultRefPrefix: string; data: Partial<LetterheadData> }
> = {
  proposal: {
    label: "Client Proposal Cover Letter",
    defaultTitle: "Strategic Enterprise Technology Proposal",
    defaultRefPrefix: "PROP",
    data: {
      recipientName: "Mohammed Al Mansoori",
      recipientTitle: "Chief Technology Officer",
      recipientCompany: "Emirates Strategic Enterprises LLC",
      recipientAddress: "Downtown Commercial District, Dubai, UAE",
      subject: "STRATEGIC ENTERPRISE IT CONSULTING & AI WORKFLOW AUTOMATION PROPOSAL",
      salutation: "Dear Mr. Al Mansoori,",
      body: `We are pleased to submit this strategic proposal on behalf of PK IT Consultants for the comprehensive digital transformation and AI workflow engineering initiatives discussed for your organization.

Our enterprise engagement model connects business objectives directly with advanced technology, deploying seasoned senior architects to engineer resilient, high-performance systems aligned with UAE corporate governance and global security benchmarks.

Key engagement deliverables encompassed within this roadmap include:
• Comprehensive Enterprise Cloud Architecture & Security Audit
• Custom Autonomous AI Agent Pipelines with Private Governance
• Mission-Critical Legacy System Modernization & Microservices
• 24/7 Enterprise SLA Support, Knowledge Transfer, and Operational Handoff

We remain at your service to discuss commercial parameters, project milestones, and resource scheduling at your convenience. We look forward to an impactful technology partnership.`,
      closing: "Sincerely,",
      includeSignature: true,
      signatoryName: "M. Prasanna Kumar",
      signatoryTitle: "Founder & Managing Director",
      signatoryCompany: "PK IT Consultants",
      referenceNotes: "Enclosure: Scope of Work Document (SOW-2026-v2.1) & Commercial Schedule",
    },
  },
  business: {
    label: "Official Business Letter",
    defaultTitle: "Official Corporate Correspondence",
    defaultRefPrefix: "CORR",
    data: {
      recipientName: "Rashid Al Nuaimi",
      recipientTitle: "Managing Director",
      recipientCompany: "Gulf Regional Technologies Group",
      recipientAddress: "Dubai Internet City, Building 14, Dubai, UAE",
      subject: "FORMAL NOTICE OF STRATEGIC CONSULTANCY ENGAGEMENT & PROTOCOLS",
      salutation: "Dear Mr. Al Nuaimi,",
      body: `This formal communication serves to establish official corporate protocols between PK IT Consultants and Gulf Regional Technologies Group regarding our strategic technology consultancy agreement.

As discussed during our executive briefing at Dubai Internet City, our technical leadership team has finalized governance standards, resource allocations, and confidentiality frameworks for the upcoming enterprise roadmap.

Our advisory council is available to coordinate with your executive steering committee to ensure complete operational alignment across all UAE jurisdictions.`,
      closing: "With highest regards,",
      includeSignature: true,
      signatoryName: "M. Prasanna Kumar",
      signatoryTitle: "Founder & Managing Director",
      signatoryCompany: "PK IT Consultants",
      referenceNotes: "Registered in the Emirate of Dubai, United Arab Emirates.",
    },
  },
  project: {
    label: "Project Update / Milestone Report",
    defaultTitle: "Technical Milestone Achievement Notice",
    defaultRefPrefix: "OPS",
    data: {
      recipientName: "Fatima Al Hashimi",
      recipientTitle: "VP of Digital Transformation",
      recipientCompany: "Al Naboodah Enterprises",
      recipientAddress: "Business Bay, Dubai, UAE",
      subject: "PROJECT MILESTONE 3 ACHIEVEMENT NOTICE — ENTERPRISE CLOUD SYSTEM MIGRATION",
      salutation: "Dear Ms. Al Hashimi,",
      body: `We are pleased to inform you that our engineering team has successfully concluded Milestone 3 of your enterprise cloud architecture migration project.

Completed technical deliverables:
• Zero-downtime database cutover to high-availability multi-region clusters
• 99.99% SLA benchmark verification under simulated peak load conditions
• Automated zero-trust security configuration and role-based access enforcement

Our lead solution architect will lead the upcoming sprint review session this Thursday to present verified performance telemetry and project timelines for Milestone 4.`,
      closing: "Warm regards,",
      includeSignature: true,
      signatoryName: "M. Prasanna Kumar",
      signatoryTitle: "Founder & Managing Director",
      signatoryCompany: "PK IT Consultants",
      referenceNotes: "Verified telemetry reports available in your PK IT Client Portal.",
    },
  },
  quotation: {
    label: "Quotation Cover Letter",
    defaultTitle: "Commercial Quotation & Financial Terms",
    defaultRefPrefix: "QUOT",
    data: {
      recipientName: "Procurement Directorate",
      recipientTitle: "Head of Strategic Procurement",
      recipientCompany: "Oasis Commercial Holdings LLC",
      recipientAddress: "Jebel Ali Free Zone, Dubai, UAE",
      subject: "FORMAL TRANSMITTAL OF COMMERCIAL QUOTATION — CUSTOM SOFTWARE DEVELOPMENT",
      salutation: "Dear Members of the Procurement Board,",
      body: `Please find enclosed our formal commercial quotation for the custom software development and enterprise API integration program outlined in your tender specifications.

Our pricing structure reflects fixed-milestone deliverables, transparent engineering hours, and comprehensive post-launch warranty support compliant with UAE commercial standards.

This quotation remains valid for 30 calendar days from the date of issue. We would be pleased to answer any clarifications regarding commercial milestones or resource allocations.`,
      closing: "Respectfully,",
      includeSignature: true,
      signatoryName: "M. Prasanna Kumar",
      signatoryTitle: "Founder & Managing Director",
      signatoryCompany: "PK IT Consultants",
      referenceNotes: "Attached: Itemized Commercial Quotation Document & VAT Breakdown",
    },
  },
  invoice_cover: {
    label: "Invoice Cover Letter",
    defaultTitle: "Invoice Transmittal & Milestone Delivery",
    defaultRefPrefix: "INV-TR",
    data: {
      recipientName: "Finance & Accounts Department",
      recipientTitle: "Senior Financial Controller",
      recipientCompany: "Crescent Capital Holdings",
      recipientAddress: "DIFC Gate Precinct, Dubai, UAE",
      subject: "TRANSMITTAL OF TAX INVOICE — MILESTONE COMPLETION",
      salutation: "Dear Finance Directorate,",
      body: `Enclosed please find our official UAE Tax Invoice corresponding to the verified completion and sign-off of Milestone 2 under our master services agreement.

Invoice details:
• Milestone Delivered: Production Security Audit & API Gateway Configuration
• Payment Terms: Net 15 days via Electronic Funds Transfer (EFT)
• VAT Registration Number: Verified compliant with UAE Federal Tax Authority (FTA)

We thank you for your ongoing partnership. Kindly remit remittance advice to billing@pkitconsultants.com upon payment processing.`,
      closing: "Sincerely,",
      includeSignature: true,
      signatoryName: "M. Prasanna Kumar",
      signatoryTitle: "Founder & Managing Director",
      signatoryCompany: "PK IT Consultants",
      referenceNotes: "EFT Banking details indicated on the attached official Tax Invoice.",
    },
  },
  partnership: {
    label: "Partnership Proposal",
    defaultTitle: "Strategic Alliance & Co-Innovation Proposal",
    defaultRefPrefix: "PART",
    data: {
      recipientName: "Hussain Al Rostamani",
      recipientTitle: "Chief Executive Officer",
      recipientCompany: "Emirates FinTech Ventures",
      recipientAddress: "Dubai Future District, One Central, Dubai, UAE",
      subject: "STRATEGIC TECHNOLOGY PARTNERSHIP PROPOSAL — FINTECH & ENTERPRISE AI ACCELERATION",
      salutation: "Dear Mr. Al Rostamani,",
      body: `On behalf of PK IT Consultants, I am writing to propose a formal strategic partnership between our technology consultancy and Emirates FinTech Ventures.

By combining PK IT Consultants' proven software engineering, AI agent systems, and cloud architecture capabilities with your market-leading fintech portfolio, we envision substantial co-innovation opportunities across the UAE and broader GCC region.

Key pillars of proposed collaboration:
• Preferential enterprise architecture scoping for portfolio venture companies
• Joint incubation of proprietary AI automation pipelines and compliance tools
• Co-branded technology workshops and executive briefings in Dubai

We welcome the opportunity to meet at your One Central offices to explore alliance structures and joint value creation.`,
      closing: "With warm regards,",
      includeSignature: true,
      signatoryName: "M. Prasanna Kumar",
      signatoryTitle: "Founder & Managing Director",
      signatoryCompany: "PK IT Consultants",
      referenceNotes: "Confidentiality protected under Mutual Non-Disclosure Agreement.",
    },
  },
  employment: {
    label: "Employment / Internship Letter",
    defaultTitle: "Official Corporate Offer / Internship Verification",
    defaultRefPrefix: "HR",
    data: {
      recipientName: "Candidate / Intern Name",
      recipientTitle: "Associate Software Engineer",
      recipientCompany: "PK IT Consultants Engineering Division",
      recipientAddress: "Dubai, United Arab Emirates",
      subject: "OFFICIAL OFFER OF ENGAGEMENT — ASSOCIATE SOFTWARE ENGINEER",
      salutation: "Dear Colleague,",
      body: `We are pleased to formally confirm your selection for the position of Associate Software Engineer at PK IT Consultants, based in Dubai, United Arab Emirates.

Throughout your tenure, you will work alongside senior software architects on cutting-edge enterprise cloud systems, AI agent workflows, and mission-critical client infrastructure.

Key employment terms:
• Primary Office Location: Deira, Dubai, UAE (with hybrid flexibility)
• Department: Software Engineering & Artificial Intelligence Solutions
• Working Hours: Sunday to Thursday, 09:00 - 18:00 GST

Please review the full employment terms attached hereto and return your signed acceptance counterpart within five business days.`,
      closing: "Welcome to the team,",
      includeSignature: true,
      signatoryName: "M. Prasanna Kumar",
      signatoryTitle: "Founder & Managing Director",
      signatoryCompany: "PK IT Consultants",
      referenceNotes: "Subject to standard UAE Ministry of Human Resources & Emiratisation (MOHRE) approval.",
    },
  },
  authorization: {
    label: "Certificate / Authorization Letter",
    defaultTitle: "Corporate Letter of Authorization",
    defaultRefPrefix: "AUTH",
    data: {
      recipientName: "To Whom It May Concern",
      recipientTitle: "Regulatory & Commercial Directorate",
      recipientCompany: "Relevant Government & Enterprise Authorities",
      recipientAddress: "Dubai, United Arab Emirates",
      subject: "FORMAL CORPORATE LETTER OF AUTHORIZATION & DELEGATION",
      salutation: "To Whom It May Concern,",
      body: `This official letter confirms that PK IT Consultants, a registered technology consultancy operating in Dubai, United Arab Emirates, hereby authorizes the bearer of this letter to act as our designated technical representative for official project activities.

The designated representative is fully authorized to:
• Conduct technical site inspections and architecture reviews
• Submit and receive technical project documentation and specifications
• Liaise with enterprise stakeholders on behalf of PK IT Consultants

This authorization is valid for 90 days from the date of issue unless revoked in writing by authorized company management.`,
      closing: "Certified and authorized,",
      includeSignature: true,
      signatoryName: "M. Prasanna Kumar",
      signatoryTitle: "Founder & Managing Director",
      signatoryCompany: "PK IT Consultants",
      referenceNotes: "Official Corporate Seal & Commercial Registration, Dubai, UAE.",
    },
  },
  correspondence: {
    label: "General Correspondence",
    defaultTitle: "Official Correspondence",
    defaultRefPrefix: "GEN",
    data: {
      recipientName: "Respected Partner / Client",
      recipientTitle: "Executive Leadership",
      recipientCompany: "Enterprise Client Organization",
      recipientAddress: "Dubai, United Arab Emirates",
      subject: "OFFICIAL CORRESPONDENCE REGARDING TECHNOLOGY CONSULTANCY SERVICES",
      salutation: "Dear Sir / Madam,",
      body: `Thank you for contacting PK IT Consultants. We are writing to formally acknowledge receipt of your inquiry and confirm our commitment to delivering engineering excellence.

Our Dubai-based technology consultancy specializes in connecting business objectives directly with technology through AI agent workflows, custom software engineering, and resilient enterprise cloud architectures.

A senior consultant will review your specifications and contact your office shortly to arrange an initial scoping discussion.`,
      closing: "Sincerely,",
      includeSignature: true,
      signatoryName: "M. Prasanna Kumar",
      signatoryTitle: "Founder & Managing Director",
      signatoryCompany: "PK IT Consultants",
      referenceNotes: "Official corporate correspondence from PK IT Consultants, Dubai, UAE.",
    },
  },
};

export default function LetterheadGeneratorPage() {
  // Mode tabs: 'type' | 'upload' | 'paste' | 'history'
  const [creationMode, setCreationMode] = useState<"type" | "upload" | "paste" | "history">("type");
  const [selectedPreset, setSelectedPreset] = useState<string>("proposal");
  const [activeScreenTab, setActiveScreenTab] = useState<"edit" | "preview">("edit");
  const [previewScale, setPreviewScale] = useState<number>(0.85);

  // Form State
  const [docTitle, setDocTitle] = useState("Strategic Enterprise Technology Proposal");
  const [formData, setFormData] = useState<LetterheadData>({
    refNo: "PKIT/PROP/2026/0412",
    date: formatDateInput(new Date().toISOString()),
    recipientName: "Mohammed Al Mansoori",
    recipientTitle: "Chief Technology Officer",
    recipientCompany: "Emirates Strategic Enterprises LLC",
    recipientAddress: "Downtown Commercial District, Dubai, UAE",
    subject: "STRATEGIC ENTERPRISE IT CONSULTING & AI WORKFLOW AUTOMATION PROPOSAL",
    salutation: "Dear Mr. Al Mansoori,",
    body: DOCUMENT_PRESETS.proposal.data.body || "",
    closing: "Sincerely,",
    includeSignature: true,
    signatoryName: "M. Prasanna Kumar",
    signatoryTitle: "Founder & Managing Director",
    signatoryCompany: "PK IT Consultants",
    referenceNotes: "Enclosure: Scope of Work Document (SOW-2026-v2.1) & Commercial Schedule",
  });

  // Upload & Paste states
  const [uploadLoading, setUploadLoading] = useState(false);
  const [uploadError, setUploadError] = useState<string | null>(null);
  const [pasteText, setPasteText] = useState("");

  // Export & Action states
  const [docxDownloading, setDocxDownloading] = useState(false);
  const [savedSuccess, setSavedSuccess] = useState(false);
  const [copied, setCopied] = useState(false);

  // History state
  const [savedDocs, setSavedDocs] = useState<SavedDoc[]>([]);
  const [historySearch, setHistorySearch] = useState("");

  const fileInputRef = useRef<HTMLInputElement>(null);

  // Fetch document history from database on mount
  useEffect(() => {
    fetchSavedDocs();
  }, []);

  async function fetchSavedDocs() {
    try {
      const res = await fetch("/api/admin/letterhead/documents");
      const json = await res.json();
      if (json.success && Array.isArray(json.documents)) {
        setSavedDocs(json.documents);
      }
    } catch (e) {
      console.error("Failed to load documents history from database", e);
    }
  }

  // Handle Preset Change
  const handlePresetSelect = (presetKey: string) => {
    const preset = DOCUMENT_PRESETS[presetKey];
    if (!preset) return;
    setSelectedPreset(presetKey);
    setDocTitle(preset.defaultTitle);

    const year = new Date().getFullYear();
    const randomSeq = Math.floor(100 + Math.random() * 900);
    const newRef = `PKIT/${preset.defaultRefPrefix}/${year}/${randomSeq}`;

    setFormData((prev) => ({
      ...prev,
      refNo: newRef,
      recipientName: preset.data.recipientName || prev.recipientName,
      recipientTitle: preset.data.recipientTitle || "",
      recipientCompany: preset.data.recipientCompany || "",
      recipientAddress: preset.data.recipientAddress || "",
      subject: preset.data.subject || prev.subject,
      salutation: preset.data.salutation || prev.salutation,
      body: preset.data.body || prev.body,
      closing: preset.data.closing || "Sincerely,",
      signatoryName: preset.data.signatoryName || "M. Prasanna Kumar",
      signatoryTitle: preset.data.signatoryTitle || "Founder & Managing Director",
      signatoryCompany: preset.data.signatoryCompany || "PK IT Consultants",
      referenceNotes: preset.data.referenceNotes || "",
    }));
  };

  // Handle Field Changes
  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  // Text Formatter Helper (Inserts markdown or bullet)
  const applyTextFormat = (type: "bold" | "italic" | "bullet" | "number" | "underline") => {
    const textarea = document.getElementById("letterhead-body-input") as HTMLTextAreaElement | null;
    if (!textarea) return;

    const start = textarea.selectionStart;
    const end = textarea.selectionEnd;
    const selected = textarea.value.substring(start, end);

    let replacement = "";
    if (type === "bold") {
      replacement = selected ? `**${selected}**` : `**Bold Text**`;
    } else if (type === "italic") {
      replacement = selected ? `*${selected}*` : `*Italic Text*`;
    } else if (type === "underline") {
      replacement = selected ? `<u>${selected}</u>` : `<u>Underlined Text</u>`;
    } else if (type === "bullet") {
      replacement = selected
        ? selected
            .split("\n")
            .map((l) => (l.trim().startsWith("•") ? l : `• ${l}`))
            .join("\n")
        : `• Key Deliverable 1\n• Key Deliverable 2\n• Key Deliverable 3`;
    } else if (type === "number") {
      replacement = selected
        ? selected
            .split("\n")
            .map((l, i) => `${i + 1}. ${l.replace(/^\d+[\.\)]\s*/, "")}`)
            .join("\n")
        : `1. First Stage\n2. Second Stage\n3. Third Stage`;
    }

    const updated = textarea.value.substring(0, start) + replacement + textarea.value.substring(end);
    setFormData((prev) => ({ ...prev, body: updated }));

    setTimeout(() => {
      textarea.focus();
      textarea.setSelectionRange(start, start + replacement.length);
    }, 50);
  };

  // File Upload Extraction Handler
  const handleFileUpload = async (file: File) => {
    setUploadLoading(true);
    setUploadError(null);

    try {
      const data = new FormData();
      data.append("file", file);

      const res = await fetch("/api/admin/letterhead/extract", {
        method: "POST",
        body: data,
      });

      const json = await res.json();

      if (!json.success) {
        setUploadError(json.error || "Failed to parse document");
        return;
      }

      const ext = json.extracted;
      setFormData((prev) => ({
        ...prev,
        refNo: ext.refNo || prev.refNo,
        date: ext.date || prev.date,
        recipientName: ext.recipientName || prev.recipientName,
        recipientTitle: ext.recipientTitle || prev.recipientTitle,
        recipientCompany: ext.recipientCompany || prev.recipientCompany,
        recipientAddress: ext.recipientAddress || prev.recipientAddress,
        subject: ext.subject || prev.subject,
        salutation: ext.salutation || prev.salutation,
        body: ext.body || prev.body,
        closing: ext.closing || prev.closing,
        signatoryName: ext.signatoryName || prev.signatoryName,
        signatoryTitle: ext.signatoryTitle || prev.signatoryTitle,
      }));

      setDocTitle(ext.subject ? `Letter: ${ext.subject}` : `Document: ${file.name}`);
      setCreationMode("type");
      setActiveScreenTab("preview");
    } catch (err: unknown) {
      setUploadError(err instanceof Error ? err.message : "File processing error");
    } finally {
      setUploadLoading(false);
    }
  };

  // Paste Text Insertion Handler
  const handleInsertPastedText = () => {
    if (!pasteText.trim()) return;
    setFormData((prev) => ({ ...prev, body: pasteText.trim() }));
    setPasteText("");
    setCreationMode("type");
    setActiveScreenTab("preview");
  };

  // Download Word (.DOCX) Handler
  const handleDownloadDocx = async () => {
    setDocxDownloading(true);
    try {
      const res = await fetch("/api/admin/letterhead/docx", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      if (!res.ok) throw new Error("Failed to generate Word document");

      const blob = await res.blob();
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      const safeRef = (formData.refNo || "Letter").replace(/[^a-zA-Z0-9_-]/g, "_");
      a.download = `PKIT-Letterhead-${safeRef}.docx`;
      document.body.appendChild(a);
      a.click();
      window.URL.revokeObjectURL(url);
      document.body.removeChild(a);

      // Record to history in database automatically
      saveCurrentDocument("Word (.DOCX)");
    } catch (err) {
      console.error("DOCX download error:", err);
      alert("Error generating DOCX document. Please try again.");
    } finally {
      setDocxDownloading(false);
    }
  };

  // Native Print / PDF Export
  const handlePrintPdf = () => {
    saveCurrentDocument("PDF Document");
    window.print();
  };

  // Save Document to History in Database
  const saveCurrentDocument = async (format = "PDF / DOCX") => {
    try {
      const payload = {
        ...formData,
        title: docTitle || formData.subject || "Official Letter",
        documentType: DOCUMENT_PRESETS[selectedPreset]?.label || "Custom Letter",
        format,
      };

      const res = await fetch("/api/admin/letterhead/documents", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const json = await res.json();
      if (json.success) {
        setSavedSuccess(true);
        setTimeout(() => setSavedSuccess(false), 3000);
        fetchSavedDocs();
      }
    } catch (e) {
      console.error("Failed to save to database history", e);
    }
  };

  // Restore document from history
  const handleLoadDoc = (doc: SavedDoc) => {
    setDocTitle(doc.title);
    setFormData(doc.data);
    setCreationMode("type");
    setActiveScreenTab("preview");
  };

  // Delete document from history
  const handleDeleteDoc = async (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    if (!confirm("Are you sure you want to delete this document from history?")) return;
    try {
      const res = await fetch(`/api/admin/letterhead/documents?id=${id}`, {
        method: "DELETE",
      });
      if (res.ok) {
        fetchSavedDocs();
      }
    } catch (err) {
      console.error("Failed to delete document", err);
    }
  };

  // Copy Plain Text
  const handleCopyText = () => {
    const fullText = `${formData.refNo}\nDate: ${formData.date}\n\nTo:\n${formData.recipientName}\n${formData.recipientTitle}\n${formData.recipientCompany}\n${formData.recipientAddress}\n\nSUBJECT: ${formData.subject}\n\n${formData.salutation}\n\n${formData.body}\n\n${formData.closing}\n${formData.signatoryName}\n${formData.signatoryTitle}\n${formData.signatoryCompany}`;
    navigator.clipboard.writeText(fullText);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  // Filtered History
  const filteredDocs = savedDocs.filter((d) => {
    const q = historySearch.toLowerCase();
    return (
      d.title.toLowerCase().includes(q) ||
      d.recipientName.toLowerCase().includes(q) ||
      d.refNo.toLowerCase().includes(q) ||
      d.documentType.toLowerCase().includes(q)
    );
  });

  // Dynamic Multi-Page Pagination Engine
  const paginateBody = (bodyText: string) => {
    let rawParagraphs = bodyText.split(/\n\s*\n/).map((p) => p.trim()).filter(Boolean);
    if (rawParagraphs.length === 1 && bodyText.split("\n").length > 2) {
      rawParagraphs = bodyText.split("\n").map((p) => p.trim()).filter(Boolean);
    }
    if (rawParagraphs.length === 0) return [[]];

    // Page 1 budget: ~850 characters (leaves safe space for recipient block, subject line, salutation)
    // Page 2+ budget: ~1400 characters (leaves space for signatory and footer artwork)
    const pages: string[][] = [];
    let currentPage: string[] = [];
    let currentChars = 0;
    let limit = 850;

    for (const para of rawParagraphs) {
      const pLen = para.length;
      if (currentChars + pLen > limit && currentPage.length > 0) {
        pages.push(currentPage);
        currentPage = [para];
        currentChars = pLen;
        limit = 1400;
      } else {
        currentPage.push(para);
        currentChars += pLen + 40;
      }
    }
    if (currentPage.length > 0) {
      pages.push(currentPage);
    }
    return pages.length > 0 ? pages : [[]];
  };

  const paginatedPages = paginateBody(formData.body);
  const totalPages = paginatedPages.length;

  return (
    <>
      {/* Stylesheet link for letterhead */}
      <link rel="stylesheet" href="/letterhead.css" />

      {/* Screen Toolbar / Top Control Header */}
      <div className="no-print space-y-6 mb-8">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 bg-[#0F172A] border border-[#1E293B] p-5 rounded-2xl shadow-xl">
          <div className="flex items-center gap-3.5">
            <div className="p-3 bg-[var(--gold)]/10 text-[var(--gold)] border border-[var(--gold)]/20 rounded-xl flex-shrink-0">
              <FileSignature size={24} />
            </div>
            <div>
              <div className="flex items-center gap-2.5">
                <h1 className="text-xl font-bold text-white tracking-tight">Official Letterhead Generator</h1>
                <span className="px-2.5 py-0.5 text-[11px] font-semibold bg-[var(--gold)]/10 text-[var(--gold)] border border-[var(--gold)]/20 rounded-full">
                  Dubai Official Spec
                </span>
                {totalPages > 1 && (
                  <span className="px-2.5 py-0.5 text-[11px] font-semibold bg-blue-500/10 text-blue-400 border border-blue-500/20 rounded-full">
                    {totalPages} Pages
                  </span>
                )}
              </div>
              <p className="text-xs text-slate-400 mt-0.5">
                Generate, edit, and export corporate correspondence on the official PK IT Consultants letterhead template.
              </p>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-wrap items-center gap-2">
            <Button
              variant="secondary"
              size="sm"
              onClick={handleCopyText}
              className="gap-1.5 h-9 bg-slate-800 hover:bg-slate-700 text-slate-200 border-slate-700 text-xs"
            >
              {copied ? <Check size={14} className="text-emerald-400" /> : <Copy size={14} />}
              {copied ? "Copied" : "Copy Text"}
            </Button>

            <Button
              variant="secondary"
              size="sm"
              onClick={() => saveCurrentDocument("Saved Draft")}
              className="gap-1.5 h-9 bg-slate-800 hover:bg-slate-700 text-slate-200 border-slate-700 text-xs"
            >
              {savedSuccess ? <CheckCircle2 size={14} className="text-emerald-400" /> : <History size={14} />}
              {savedSuccess ? "Saved to DB!" : "Save Draft"}
            </Button>

            <Button
              variant="secondary"
              size="sm"
              onClick={handleDownloadDocx}
              disabled={docxDownloading}
              className="gap-1.5 h-9 bg-blue-950/40 hover:bg-blue-900/60 text-blue-300 border-blue-800/40 text-xs"
            >
              <FileDown size={14} />
              {docxDownloading ? "Generating..." : "Download Word (.docx)"}
            </Button>

            <Button
              variant="primary"
              size="sm"
              onClick={handlePrintPdf}
              className="gap-1.5 h-9 bg-gradient-to-r from-[var(--gold)] to-[var(--gold-dark)] text-slate-950 font-semibold shadow-lg shadow-[var(--gold)]/20 text-xs"
            >
              <Printer size={14} />
              Print / Save PDF
            </Button>
          </div>
        </div>

        {/* Mode Selector Navigation */}
        <div className="flex flex-wrap items-center justify-between gap-3 bg-[#0F172A]/70 border border-[#1E293B] p-2 rounded-xl">
          <div className="flex items-center gap-1.5">
            <button
              onClick={() => setCreationMode("type")}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-all ${
                creationMode === "type"
                  ? "bg-[var(--gold)] text-slate-950 shadow-md"
                  : "text-slate-400 hover:text-slate-200 hover:bg-slate-800/50"
              }`}
            >
              <Edit3 size={14} />
              Option A: Type Directly
            </button>

            <button
              onClick={() => setCreationMode("upload")}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-all ${
                creationMode === "upload"
                  ? "bg-[var(--gold)] text-slate-950 shadow-md"
                  : "text-slate-400 hover:text-slate-200 hover:bg-slate-800/50"
              }`}
            >
              <Upload size={14} />
              Option B: Upload Document (.docx / .pdf / .txt)
            </button>

            <button
              onClick={() => setCreationMode("paste")}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-all ${
                creationMode === "paste"
                  ? "bg-[var(--gold)] text-slate-950 shadow-md"
                  : "text-slate-400 hover:text-slate-200 hover:bg-slate-800/50"
              }`}
            >
              <Clipboard size={14} />
              Option C: Paste Text
            </button>

            <button
              onClick={() => {
                setCreationMode("history");
                fetchSavedDocs();
              }}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-all ${
                creationMode === "history"
                  ? "bg-[var(--gold)] text-slate-950 shadow-md"
                  : "text-slate-400 hover:text-slate-200 hover:bg-slate-800/50"
              }`}
            >
              <History size={14} />
              Document History ({savedDocs.length})
            </button>
          </div>

          {/* Responsive Mobile Screen Switcher */}
          <div className="flex lg:hidden items-center bg-slate-900 border border-slate-700/60 p-1 rounded-lg">
            <button
              onClick={() => setActiveScreenTab("edit")}
              className={`px-3 py-1 rounded text-xs font-medium ${
                activeScreenTab === "edit" ? "bg-slate-800 text-white" : "text-slate-400"
              }`}
            >
              Editor
            </button>
            <button
              onClick={() => setActiveScreenTab("preview")}
              className={`px-3 py-1 rounded text-xs font-medium ${
                activeScreenTab === "preview" ? "bg-[var(--gold)] text-slate-950 font-semibold" : "text-slate-400"
              }`}
            >
              Live Preview ({totalPages}p)
            </button>
          </div>
        </div>
      </div>

      {/* Main Workspace Layout (Left: Editor / Modes, Right: Live A4 Preview) */}
      <div className="flex flex-col lg:flex-row gap-8 items-start">
        {/* LEFT PANEL */}
        <div
          className={`w-full lg:w-[480px] xl:w-[540px] flex-shrink-0 space-y-6 ${
            activeScreenTab === "preview" ? "hidden lg:block" : "block"
          }`}
        >
          {/* OPTION A: TYPE DIRECTLY */}
          {creationMode === "type" && (
            <div className="space-y-6">
              {/* Preset Selector Card */}
              <div className="bg-[#0F172A] border border-[#1E293B] p-5 rounded-2xl space-y-3">
                <div className="flex items-center justify-between">
                  <label className="text-xs font-bold text-[var(--gold)] uppercase tracking-wider flex items-center gap-1.5">
                    <Sparkles size={14} />
                    Document Type Preset
                  </label>
                  <span className="text-[11px] text-slate-400">9 Presets Available</span>
                </div>
                <div className="relative">
                  <select
                    value={selectedPreset}
                    onChange={(e) => handlePresetSelect(e.target.value)}
                    className="w-full bg-[#1E293B]/70 border border-[#334155] rounded-xl px-3.5 py-2.5 text-xs text-white focus:outline-none focus:border-[var(--gold)] appearance-none pr-9 cursor-pointer"
                  >
                    {Object.entries(DOCUMENT_PRESETS).map(([key, item]) => (
                      <option key={key} value={key} className="bg-[#0F172A] text-white">
                        {item.label}
                      </option>
                    ))}
                  </select>
                  <ChevronDown
                    size={16}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none"
                  />
                </div>
              </div>

              {/* Document Metadata Form */}
              <div className="bg-[#0F172A] border border-[#1E293B] p-5 rounded-2xl space-y-4">
                <h3 className="text-xs font-bold text-slate-200 uppercase tracking-wider flex items-center gap-1.5">
                  <FileText size={14} className="text-[var(--gold)]" />
                  Metadata & Reference
                </h3>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  <div>
                    <label className="block text-[11px] font-medium text-slate-400 mb-1">Reference Number</label>
                    <input
                      type="text"
                      name="refNo"
                      value={formData.refNo}
                      onChange={handleChange}
                      placeholder="e.g. PKIT/PROP/2026/0412"
                      className="w-full bg-[#1E293B]/70 border border-[#334155] rounded-lg px-3 py-2 text-xs text-white focus:outline-none focus:border-[var(--gold)] font-mono"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-medium text-slate-400 mb-1">Document Date</label>
                    <input
                      type="date"
                      name="date"
                      value={formData.date}
                      onChange={handleChange}
                      className="w-full bg-[#1E293B]/70 border border-[#334155] rounded-lg px-3 py-2 text-xs text-white focus:outline-none focus:border-[var(--gold)]"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[11px] font-medium text-slate-400 mb-1">Document Title (Internal)</label>
                  <input
                    type="text"
                    value={docTitle}
                    onChange={(e) => setDocTitle(e.target.value)}
                    placeholder="e.g. Strategic IT Consulting Proposal"
                    className="w-full bg-[#1E293B]/70 border border-[#334155] rounded-lg px-3 py-2 text-xs text-white focus:outline-none focus:border-[var(--gold)]"
                  />
                </div>
              </div>

              {/* Recipient Information Form */}
              <div className="bg-[#0F172A] border border-[#1E293B] p-5 rounded-2xl space-y-4">
                <h3 className="text-xs font-bold text-slate-200 uppercase tracking-wider flex items-center gap-1.5">
                  <User size={14} className="text-[var(--gold)]" />
                  Recipient Information
                </h3>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  <div>
                    <label className="block text-[11px] font-medium text-slate-400 mb-1">Recipient Name</label>
                    <input
                      type="text"
                      name="recipientName"
                      value={formData.recipientName}
                      onChange={handleChange}
                      placeholder="e.g. Mohammed Al Mansoori"
                      className="w-full bg-[#1E293B]/70 border border-[#334155] rounded-lg px-3 py-2 text-xs text-white focus:outline-none focus:border-[var(--gold)]"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-medium text-slate-400 mb-1">Designation / Title</label>
                    <input
                      type="text"
                      name="recipientTitle"
                      value={formData.recipientTitle}
                      onChange={handleChange}
                      placeholder="e.g. Chief Technology Officer"
                      className="w-full bg-[#1E293B]/70 border border-[#334155] rounded-lg px-3 py-2 text-xs text-white focus:outline-none focus:border-[var(--gold)]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  <div>
                    <label className="block text-[11px] font-medium text-slate-400 mb-1">Company / Organization</label>
                    <input
                      type="text"
                      name="recipientCompany"
                      value={formData.recipientCompany}
                      onChange={handleChange}
                      placeholder="e.g. Emirates Strategic Enterprises LLC"
                      className="w-full bg-[#1E293B]/70 border border-[#334155] rounded-lg px-3 py-2 text-xs text-white focus:outline-none focus:border-[var(--gold)]"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-medium text-slate-400 mb-1">Official Address</label>
                    <input
                      type="text"
                      name="recipientAddress"
                      value={formData.recipientAddress}
                      onChange={handleChange}
                      placeholder="e.g. Downtown Commercial District, Dubai, UAE"
                      className="w-full bg-[#1E293B]/70 border border-[#334155] rounded-lg px-3 py-2 text-xs text-white focus:outline-none focus:border-[var(--gold)]"
                    />
                  </div>
                </div>
              </div>

              {/* Subject & Salutation */}
              <div className="bg-[#0F172A] border border-[#1E293B] p-5 rounded-2xl space-y-4">
                <div>
                  <label className="block text-[11px] font-medium text-slate-400 mb-1">Subject Line</label>
                  <input
                    type="text"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    placeholder="e.g. STRATEGIC ENTERPRISE IT CONSULTING PROPOSAL"
                    className="w-full bg-[#1E293B]/70 border border-[#334155] rounded-lg px-3 py-2 text-xs text-white focus:outline-none focus:border-[var(--gold)] font-medium"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-medium text-slate-400 mb-1">Salutation</label>
                  <input
                    type="text"
                    name="salutation"
                    value={formData.salutation}
                    onChange={handleChange}
                    placeholder="e.g. Dear Mr. Al Mansoori,"
                    className="w-full bg-[#1E293B]/70 border border-[#334155] rounded-lg px-3 py-2 text-xs text-white focus:outline-none focus:border-[var(--gold)]"
                  />
                </div>
              </div>

              {/* Body Content Editor with Quick Toolbar */}
              <div className="bg-[#0F172A] border border-[#1E293B] p-5 rounded-2xl space-y-3">
                <div className="flex items-center justify-between">
                  <label className="text-xs font-bold text-slate-200 uppercase tracking-wider flex items-center gap-1.5">
                    <Edit3 size={14} className="text-[var(--gold)]" />
                    Letter Body Content
                  </label>
                  <span className="text-[10px] text-slate-400">Separate paragraphs with a blank line</span>
                </div>

                {/* Formatting Toolbar */}
                <div className="flex flex-wrap items-center gap-1.5 p-1.5 bg-slate-900 border border-slate-800 rounded-lg">
                  <button
                    type="button"
                    onClick={() => applyTextFormat("bold")}
                    className="px-2 py-1 text-xs font-bold text-slate-300 hover:text-white hover:bg-slate-800 rounded transition"
                    title="Bold"
                  >
                    B
                  </button>
                  <button
                    type="button"
                    onClick={() => applyTextFormat("italic")}
                    className="px-2 py-1 text-xs italic text-slate-300 hover:text-white hover:bg-slate-800 rounded transition"
                    title="Italic"
                  >
                    I
                  </button>
                  <button
                    type="button"
                    onClick={() => applyTextFormat("underline")}
                    className="px-2 py-1 text-xs underline text-slate-300 hover:text-white hover:bg-slate-800 rounded transition"
                    title="Underline"
                  >
                    U
                  </button>
                  <div className="h-4 w-px bg-slate-700 mx-1" />
                  <button
                    type="button"
                    onClick={() => applyTextFormat("bullet")}
                    className="px-2 py-1 text-xs text-slate-300 hover:text-white hover:bg-slate-800 rounded transition"
                    title="Bullet List"
                  >
                    • List
                  </button>
                  <button
                    type="button"
                    onClick={() => applyTextFormat("number")}
                    className="px-2 py-1 text-xs text-slate-300 hover:text-white hover:bg-slate-800 rounded transition"
                    title="Numbered List"
                  >
                    1. List
                  </button>
                </div>

                <textarea
                  id="letterhead-body-input"
                  name="body"
                  rows={10}
                  value={formData.body}
                  onChange={handleChange}
                  placeholder="Type or paste the letter body content here..."
                  className="w-full bg-[#1E293B]/70 border border-[#334155] rounded-xl p-3.5 text-xs text-slate-100 focus:outline-none focus:border-[var(--gold)] leading-relaxed font-sans"
                />

                <div>
                  <label className="block text-[11px] font-medium text-slate-400 mb-1">
                    Reference Notes / Enclosures (Optional)
                  </label>
                  <input
                    type="text"
                    name="referenceNotes"
                    value={formData.referenceNotes || ""}
                    onChange={handleChange}
                    placeholder="e.g. Enclosure: Scope of Work Document (SOW-2026-v2.1)"
                    className="w-full bg-[#1E293B]/70 border border-[#334155] rounded-lg px-3 py-2 text-xs text-white focus:outline-none focus:border-[var(--gold)]"
                  />
                </div>
              </div>

              {/* Sign-off & Authorized Signatory */}
              <div className="bg-[#0F172A] border border-[#1E293B] p-5 rounded-2xl space-y-4">
                <h3 className="text-xs font-bold text-slate-200 uppercase tracking-wider flex items-center gap-1.5">
                  <ShieldCheck size={14} className="text-[var(--gold)]" />
                  Sign-off & Authorized Signatory
                </h3>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  <div>
                    <label className="block text-[11px] font-medium text-slate-400 mb-1">Closing Valediction</label>
                    <input
                      type="text"
                      name="closing"
                      value={formData.closing}
                      onChange={handleChange}
                      placeholder="e.g. Sincerely,"
                      className="w-full bg-[#1E293B]/70 border border-[#334155] rounded-lg px-3 py-2 text-xs text-white focus:outline-none focus:border-[var(--gold)]"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-medium text-slate-400 mb-1">Signatory Name</label>
                    <input
                      type="text"
                      name="signatoryName"
                      value={formData.signatoryName}
                      onChange={handleChange}
                      placeholder="e.g. M. Prasanna Kumar"
                      className="w-full bg-[#1E293B]/70 border border-[#334155] rounded-lg px-3 py-2 text-xs text-white focus:outline-none focus:border-[var(--gold)]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  <div>
                    <label className="block text-[11px] font-medium text-slate-400 mb-1">Signatory Designation</label>
                    <input
                      type="text"
                      name="signatoryTitle"
                      value={formData.signatoryTitle}
                      onChange={handleChange}
                      placeholder="e.g. Founder & Managing Director"
                      className="w-full bg-[#1E293B]/70 border border-[#334155] rounded-lg px-3 py-2 text-xs text-white focus:outline-none focus:border-[var(--gold)]"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-medium text-slate-400 mb-1">Signatory Organization</label>
                    <input
                      type="text"
                      name="signatoryCompany"
                      value={formData.signatoryCompany}
                      onChange={handleChange}
                      placeholder="e.g. PK IT Consultants"
                      className="w-full bg-[#1E293B]/70 border border-[#334155] rounded-lg px-3 py-2 text-xs text-white focus:outline-none focus:border-[var(--gold)]"
                    />
                  </div>
                </div>

                <label className="flex items-center gap-2.5 pt-2 text-xs text-slate-300 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={formData.includeSignature}
                    onChange={(e) => setFormData((prev) => ({ ...prev, includeSignature: e.target.checked }))}
                    className="w-4 h-4 rounded text-[var(--gold)] focus:ring-[var(--gold)] bg-slate-900 border-slate-700"
                  />
                  <span>Include Official Digital Signature Graphic</span>
                </label>
              </div>
            </div>
          )}

          {/* OPTION B: UPLOAD A DOCUMENT */}
          {creationMode === "upload" && (
            <div className="bg-[#0F172A] border border-[#1E293B] p-6 rounded-2xl space-y-5">
              <div>
                <h3 className="text-base font-bold text-white flex items-center gap-2">
                  <Upload size={18} className="text-[var(--gold)]" />
                  Option B: Upload Existing Document
                </h3>
                <p className="text-xs text-slate-400 mt-1">
                  Upload a Word document (.docx), PDF (.pdf), or text file (.txt). We will extract the letter content and
                  place it directly onto the official PK IT Consultants letterhead template.
                </p>
              </div>

              {/* Drag and Drop Zone */}
              <div
                onClick={() => fileInputRef.current?.click()}
                onDragOver={(e) => e.preventDefault()}
                onDrop={(e) => {
                  e.preventDefault();
                  if (e.dataTransfer.files && e.dataTransfer.files[0]) {
                    handleFileUpload(e.dataTransfer.files[0]);
                  }
                }}
                className="border-2 border-dashed border-slate-700 hover:border-[var(--gold)] bg-slate-900/60 hover:bg-slate-900 p-8 rounded-2xl text-center cursor-pointer transition-all space-y-3"
              >
                <input
                  type="file"
                  ref={fileInputRef}
                  onChange={(e) => {
                    if (e.target.files && e.target.files[0]) {
                      handleFileUpload(e.target.files[0]);
                    }
                  }}
                  accept=".docx,.pdf,.txt,.md"
                  className="hidden"
                />
                <div className="w-12 h-12 rounded-full bg-[var(--gold)]/10 text-[var(--gold)] flex items-center justify-center mx-auto">
                  <Upload size={22} />
                </div>
                <div>
                  <p className="text-sm font-semibold text-slate-200">
                    {uploadLoading ? "Extracting document content..." : "Click to browse or drop file here"}
                  </p>
                  <p className="text-xs text-slate-400 mt-1">
                    Supports Microsoft Word (.docx), PDF (.pdf), and Plain Text (.txt) up to 10MB
                  </p>
                </div>
              </div>

              {/* Notice regarding scanned PDFs */}
              <div className="p-4 bg-blue-950/30 border border-blue-900/40 rounded-xl text-xs text-blue-300/90 flex items-start gap-2.5">
                <AlertCircle size={16} className="flex-shrink-0 mt-0.5 text-blue-400" />
                <div className="space-y-1">
                  <p className="font-semibold text-blue-200">OCR & Scanned PDF Notice</p>
                  <p>
                    For PDF documents, text must be selectable. Scanned documents or image-only PDFs without an OCR layer
                    cannot be extracted directly — in that case, please copy and paste the text using Option C.
                  </p>
                </div>
              </div>

              {uploadError && (
                <div className="p-4 bg-rose-950/40 border border-rose-800/40 rounded-xl text-xs text-rose-300 flex items-start gap-2">
                  <AlertCircle size={16} className="flex-shrink-0 mt-0.5 text-rose-400" />
                  <span>{uploadError}</span>
                </div>
              )}
            </div>
          )}

          {/* OPTION C: PASTE TEXT */}
          {creationMode === "paste" && (
            <div className="bg-[#0F172A] border border-[#1E293B] p-6 rounded-2xl space-y-5">
              <div>
                <h3 className="text-base font-bold text-white flex items-center gap-2">
                  <Clipboard size={18} className="text-[var(--gold)]" />
                  Option C: Paste Letter Content
                </h3>
                <p className="text-xs text-slate-400 mt-1">
                  Already have your letter drafted elsewhere? Paste your text below, and it will be inserted into the
                  official letterhead with paragraph formatting.
                </p>
              </div>

              <textarea
                rows={12}
                value={pasteText}
                onChange={(e) => setPasteText(e.target.value)}
                placeholder="Paste your letter text here..."
                className="w-full bg-[#1E293B]/70 border border-[#334155] rounded-xl p-4 text-xs text-slate-100 focus:outline-none focus:border-[var(--gold)] leading-relaxed font-sans"
              />

              <div className="flex justify-end gap-3">
                <Button
                  variant="secondary"
                  size="sm"
                  onClick={() => setPasteText("")}
                  className="bg-slate-800 text-slate-300 text-xs"
                >
                  Clear
                </Button>
                <Button
                  variant="primary"
                  size="sm"
                  onClick={handleInsertPastedText}
                  disabled={!pasteText.trim()}
                  className="bg-gradient-to-r from-[var(--gold)] to-[var(--gold-dark)] text-slate-950 font-semibold text-xs"
                >
                  Insert into Letterhead
                </Button>
              </div>
            </div>
          )}

          {/* DOCUMENT HISTORY TAB (POSTGRESQL-BACKED) */}
          {creationMode === "history" && (
            <div className="bg-[#0F172A] border border-[#1E293B] p-6 rounded-2xl space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-base font-bold text-white flex items-center gap-2">
                    <History size={18} className="text-[var(--gold)]" />
                    Document History
                  </h3>
                  <p className="text-xs text-slate-400 mt-0.5">
                    Saved in secure PostgreSQL database. Persists permanently across deployments.
                  </p>
                </div>
                <Button
                  variant="secondary"
                  size="sm"
                  onClick={fetchSavedDocs}
                  className="h-8 text-xs bg-slate-800 text-slate-300"
                >
                  <RefreshCw size={12} />
                  Refresh
                </Button>
              </div>

              {/* Search input */}
              <div className="relative">
                <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                <input
                  type="text"
                  placeholder="Search by title, recipient, or ref no..."
                  value={historySearch}
                  onChange={(e) => setHistorySearch(e.target.value)}
                  className="w-full bg-[#1E293B]/70 border border-[#334155] rounded-xl pl-9 pr-3 py-2 text-xs text-white focus:outline-none focus:border-[var(--gold)]"
                />
              </div>

              {filteredDocs.length === 0 ? (
                <div className="text-center py-8 text-slate-500 text-xs">
                  No documents found. Saved letters will appear here.
                </div>
              ) : (
                <div className="space-y-2.5 max-h-[500px] overflow-y-auto pr-1">
                  {filteredDocs.map((doc) => (
                    <div
                      key={doc.id}
                      onClick={() => handleLoadDoc(doc)}
                      className="p-3.5 bg-slate-900/70 hover:bg-slate-800/80 border border-slate-800 hover:border-slate-700 rounded-xl cursor-pointer transition flex items-center justify-between gap-3 group"
                    >
                      <div className="min-w-0">
                        <div className="flex items-center gap-2">
                          <h4 className="text-xs font-semibold text-white truncate group-hover:text-[var(--gold)]">
                            {doc.title}
                          </h4>
                          <span className="text-[10px] px-2 py-0.5 rounded-full bg-slate-800 text-slate-300 border border-slate-700">
                            {doc.documentType}
                          </span>
                        </div>
                        <p className="text-[11px] text-slate-400 mt-0.5 truncate">
                          To: {doc.recipientName} {doc.recipientCompany ? `• ${doc.recipientCompany}` : ""}
                        </p>
                        <p className="text-[10px] text-slate-500 font-mono mt-0.5">
                          {doc.refNo} • {new Date(doc.createdAt).toLocaleDateString()}
                        </p>
                      </div>

                      <div className="flex items-center gap-1.5 flex-shrink-0">
                        <button
                          onClick={(e) => handleDeleteDoc(doc.id, e)}
                          className="p-1.5 text-slate-400 hover:text-rose-400 hover:bg-rose-500/10 rounded-lg transition"
                          title="Delete record"
                        >
                          <Trash2 size={13} />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>

        {/* RIGHT PANEL: LIVE LETTERHEAD PREVIEW (MULTI-PAGE CAPABLE) */}
        <div
          className={`flex-1 flex flex-col items-center min-w-0 ${
            activeScreenTab === "edit" ? "hidden lg:flex" : "flex"
          }`}
        >
          {/* Preview Zoom Controls */}
          <div className="no-print w-full flex items-center justify-between mb-3 px-2">
            <div className="flex items-center gap-2 text-xs text-slate-400">
              <Eye size={14} className="text-[var(--gold)]" />
              <span>
                Live A4 Letterhead Preview (True Scale) •{" "}
                <strong className="text-[var(--gold)] font-medium">
                  {totalPages} {totalPages === 1 ? "Page" : "Pages"}
                </strong>
              </span>
            </div>

            <div className="flex items-center gap-1.5 bg-[#0F172A] border border-[#1E293B] p-1 rounded-lg">
              <button
                onClick={() => setPreviewScale((s) => Math.max(0.5, s - 0.1))}
                className="p-1 text-slate-400 hover:text-white rounded"
                title="Zoom Out"
              >
                <ZoomOut size={13} />
              </button>
              <span className="text-[11px] font-mono text-slate-300 px-1">{Math.round(previewScale * 100)}%</span>
              <button
                onClick={() => setPreviewScale((s) => Math.min(1.2, s + 0.1))}
                className="p-1 text-slate-400 hover:text-white rounded"
                title="Zoom In"
              >
                <ZoomIn size={13} />
              </button>
              <button
                onClick={() => setPreviewScale(0.85)}
                className="px-1.5 py-0.5 text-[10px] text-slate-400 hover:text-white rounded border border-slate-700/60"
              >
                Reset
              </button>
            </div>
          </div>

          {/* Scale Wrapper for Preview */}
          <div
            className="w-full flex flex-col items-center overflow-x-auto pb-12"
            style={{ transform: `scale(${previewScale})`, transformOrigin: "top center" }}
          >
            {/* RENDER ALL PAGINATED SHEETS */}
            {paginatedPages.map((pageParas, pageIdx) => {
              const isFirstPage = pageIdx === 0;
              const isLastPage = pageIdx === totalPages - 1;

              return (
                <div key={pageIdx} className="letterhead-sheet select-text">
                  <main className="letterhead-main">
                    {/* PAGE 1: RECIPIENT & SUBJECT */}
                    {isFirstPage ? (
                      <>
                        {/* Meta Row: Recipient & Reference */}
                        <div className="letterhead-meta-row">
                          <div className="letterhead-recipient-box">
                            <div className="letterhead-recipient-label">To / Attention</div>
                            <div className="letterhead-recipient-name">
                              {formData.recipientName || "Respected Recipient"}
                            </div>
                            {formData.recipientTitle && (
                              <div className="letterhead-recipient-detail">{formData.recipientTitle}</div>
                            )}
                            {formData.recipientCompany && (
                              <div className="letterhead-recipient-detail font-medium text-slate-900">
                                {formData.recipientCompany}
                              </div>
                            )}
                            {formData.recipientAddress && (
                              <div className="letterhead-recipient-detail">{formData.recipientAddress}</div>
                            )}
                          </div>

                          <div className="letterhead-doc-meta">
                            <div className="letterhead-meta-item">
                              <strong>Ref No:</strong>
                              <span>{formData.refNo || "N/A"}</span>
                            </div>
                            <div className="letterhead-meta-item">
                              <strong>Date:</strong>
                              <span>{formatDisplayDate(formData.date)}</span>
                            </div>
                          </div>
                        </div>

                        {/* Subject Line */}
                        {formData.subject && (
                          <div className="letterhead-subject-box">
                            <div className="letterhead-subject-text">{formData.subject}</div>
                          </div>
                        )}

                        {/* Salutation */}
                        {formData.salutation && (
                          <p className="font-semibold text-slate-900 mb-3">{formData.salutation}</p>
                        )}
                      </>
                    ) : (
                      /* PAGES 2+: CONTINUATION HEADER */
                      <div className="letterhead-continuation-header">
                        <span className="letterhead-continuation-brand">PK IT CONSULTANTS</span>
                        <span className="letterhead-continuation-meta">
                          Ref: {formData.refNo || "N/A"} • Date: {formatDisplayDate(formData.date)} • Continued (Page{" "}
                          {pageIdx + 1})
                        </span>
                      </div>
                    )}

                    {/* BODY PARAGRAPHS FOR THIS PAGE */}
                    <div className="letterhead-body">
                      {pageParas.map((para, i) => {
                        const trimmed = para.trim();
                        if (!trimmed) return null;

                        if (trimmed.startsWith("•") || trimmed.includes("\n•")) {
                          const lines = trimmed.split("\n");
                          return (
                            <div key={i} className="mb-3.5">
                              {lines.map((line, idx) => {
                                if (line.trim().startsWith("•") || line.trim().startsWith("-")) {
                                  return (
                                    <li key={idx} className="ml-5 list-disc text-slate-800">
                                      {line.replace(/^[•\-*]\s*/, "")}
                                    </li>
                                  );
                                }
                                return (
                                  <p key={idx} className="mb-2">
                                    {line}
                                  </p>
                                );
                              })}
                            </div>
                          );
                        }
                        return <p key={i}>{trimmed}</p>;
                      })}
                    </div>

                    {/* LAST PAGE: REFERENCE NOTES & CLOSING SIGNATORY */}
                    {isLastPage && (
                      <>
                        {formData.referenceNotes && (
                          <div className="letterhead-notes-box">
                            <div className="letterhead-notes-label">Reference Notes / Enclosures</div>
                            <div>{formData.referenceNotes}</div>
                          </div>
                        )}

                        <div className="letterhead-closing-area">
                          <div className="letterhead-signatory">
                            <div className="letterhead-closing-text">{formData.closing || "Sincerely,"}</div>

                            {formData.includeSignature && (
                              <>
                                {/* eslint-disable-next-line @next/next/no-img-element */}
                                <img
                                  src="/signature.png"
                                  alt="Authorized Signatory"
                                  className="letterhead-signature-img"
                                />
                              </>
                            )}
                            <div className="letterhead-signatory-name">{formData.signatoryName}</div>
                            <div className="letterhead-signatory-title">{formData.signatoryTitle}</div>
                            <div className="letterhead-signatory-org">{formData.signatoryCompany}</div>
                          </div>
                        </div>
                      </>
                    )}
                  </main>

                  {/* Page Numbering in Bottom Right */}
                  <div className="letterhead-page-num">
                    Page {pageIdx + 1} of {totalPages}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </>
  );
}
