import { NextResponse } from "next/server";
import { verifyAdmin } from "@/lib/auth";
import {
  Document,
  Packer,
  Paragraph,
  TextRun,
  AlignmentType,
  PageNumber,
  Header,
  Footer,
  Table,
  TableRow,
  TableCell,
  WidthType,
  BorderStyle,
} from "docx";

export async function POST(req: Request) {
  const isAdmin = await verifyAdmin();
  if (!isAdmin) {
    return NextResponse.json({ success: false, error: "Unauthorized access" }, { status: 401 });
  }

  try {
    const data = await req.json();

    const {
      refNo = "",
      date = new Date().toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" }),
      recipientName = "",
      recipientTitle = "",
      recipientCompany = "",
      recipientAddress = "",
      subject = "",
      salutation = "Dear Sir / Madam,",
      body = "",
      closing = "Sincerely,",
      signatoryName = "M. Prasanna Kumar",
      signatoryTitle = "Founder & Managing Director",
      signatoryCompany = "PK IT Consultants",
      includeSignature = true,
      referenceNotes = "",
    } = data;

    // Body paragraphs handling (handles line breaks and bullet items)
    const bodyParagraphs: Paragraph[] = [];

    const rawParagraphs = body.split("\n\n").map((p: string) => p.trim()).filter(Boolean);

    for (const para of rawParagraphs) {
      if (para.startsWith("•") || para.includes("\n•")) {
        const lines = para.split("\n").map((l: string) => l.trim()).filter(Boolean);
        for (const line of lines) {
          if (line.startsWith("•") || line.startsWith("-") || line.startsWith("*")) {
            bodyParagraphs.push(
              new Paragraph({
                bullet: { level: 0 },
                spacing: { after: 120, line: 276 },
                children: [
                  new TextRun({
                    text: line.replace(/^[•\-*]\s*/, ""),
                    size: 21,
                    font: "Arial",
                    color: "1E293B",
                  }),
                ],
              })
            );
          } else {
            bodyParagraphs.push(
              new Paragraph({
                spacing: { after: 140, line: 276 },
                children: [
                  new TextRun({
                    text: line,
                    size: 21,
                    font: "Arial",
                    color: "1E293B",
                  }),
                ],
              })
            );
          }
        }
      } else {
        bodyParagraphs.push(
          new Paragraph({
            spacing: { after: 180, line: 276 },
            children: [
              new TextRun({
                text: para,
                size: 21,
                font: "Arial",
                color: "1E293B",
              }),
            ],
          })
        );
      }
    }

    // Optional Enclosure / Reference Notes
    if (referenceNotes) {
      bodyParagraphs.push(
        new Paragraph({
          spacing: { before: 240, after: 120 },
          children: [
            new TextRun({
              text: "Reference Notes / Enclosures:",
              bold: true,
              size: 19,
              font: "Arial",
              color: "0A2540",
            }),
          ],
        }),
        new Paragraph({
          spacing: { after: 180 },
          children: [
            new TextRun({
              text: referenceNotes,
              size: 19,
              font: "Arial",
              color: "475569",
              italics: true,
            }),
          ],
        })
      );
    }

    // Borderless styling for metadata table
    const noBorder = {
      style: BorderStyle.NONE,
      size: 0,
      color: "FFFFFF",
    };
    const tableBorders = {
      top: noBorder,
      bottom: noBorder,
      left: noBorder,
      right: noBorder,
      insideHorizontal: noBorder,
      insideVertical: noBorder,
    };

    const doc = new Document({
      sections: [
        {
          properties: {
            page: {
              size: { width: 11906, height: 16838 }, // A4 standard
              margin: { top: 1800, right: 1440, bottom: 1800, left: 1440 },
            },
          },
          headers: {
            default: new Header({
              children: [
                new Table({
                  width: { size: 100, type: WidthType.PERCENTAGE },
                  borders: tableBorders,
                  rows: [
                    new TableRow({
                      children: [
                        new TableCell({
                          width: { size: 65, type: WidthType.PERCENTAGE },
                          children: [
                            new Paragraph({
                              children: [
                                new TextRun({
                                  text: "{PK} ",
                                  bold: true,
                                  color: "C89B3C",
                                  size: 26,
                                  font: "Arial",
                                }),
                                new TextRun({
                                  text: "PK IT ",
                                  bold: true,
                                  color: "0A2540",
                                  size: 24,
                                  font: "Arial",
                                }),
                                new TextRun({
                                  text: "CONSULTANTS",
                                  bold: true,
                                  color: "C89B3C",
                                  size: 24,
                                  font: "Arial",
                                }),
                              ],
                            }),
                            new Paragraph({
                              spacing: { before: 40 },
                              children: [
                                new TextRun({
                                  text: "CONNECTING BUSINESS WITH TECHNOLOGY",
                                  color: "475569",
                                  size: 14,
                                  font: "Arial",
                                }),
                              ],
                            }),
                          ],
                        }),
                        new TableCell({
                          width: { size: 35, type: WidthType.PERCENTAGE },
                          children: [
                            new Paragraph({
                              alignment: AlignmentType.RIGHT,
                              children: [
                                new TextRun({
                                  text: "www.pkitconsultants.com",
                                  color: "0A2540",
                                  bold: true,
                                  size: 17,
                                  font: "Arial",
                                }),
                              ],
                            }),
                            new Paragraph({
                              alignment: AlignmentType.RIGHT,
                              spacing: { before: 40 },
                              children: [
                                new TextRun({
                                  text: "Dubai, United Arab Emirates",
                                  color: "C89B3C",
                                  size: 15,
                                  font: "Arial",
                                }),
                              ],
                            }),
                          ],
                        }),
                      ],
                    }),
                  ],
                }),
                new Paragraph({
                  spacing: { before: 100, after: 200 },
                  children: [
                    new TextRun({
                      text: "―".repeat(60),
                      color: "C89B3C",
                      size: 12,
                    }),
                  ],
                }),
              ],
            }),
          },
          footers: {
            default: new Footer({
              children: [
                new Paragraph({
                  spacing: { before: 100, after: 100 },
                  children: [
                    new TextRun({
                      text: "―".repeat(60),
                      color: "E2E8F0",
                      size: 12,
                    }),
                  ],
                }),
                new Table({
                  width: { size: 100, type: WidthType.PERCENTAGE },
                  borders: tableBorders,
                  rows: [
                    new TableRow({
                      children: [
                        new TableCell({
                          width: { size: 75, type: WidthType.PERCENTAGE },
                          children: [
                            new Paragraph({
                              children: [
                                new TextRun({
                                  text: "+971 50 116 4565   |   info@pkitconsultants.com   |   Dubai, UAE",
                                  color: "475569",
                                  size: 16,
                                  font: "Arial",
                                }),
                              ],
                            }),
                          ],
                        }),
                        new TableCell({
                          width: { size: 25, type: WidthType.PERCENTAGE },
                          children: [
                            new Paragraph({
                              alignment: AlignmentType.RIGHT,
                              children: [
                                new TextRun({ text: "Page ", size: 16, font: "Arial" }),
                                new TextRun({ children: [PageNumber.CURRENT], size: 16, font: "Arial" }),
                                new TextRun({ text: " of ", size: 16, font: "Arial" }),
                                new TextRun({ children: [PageNumber.TOTAL_PAGES], size: 16, font: "Arial" }),
                              ],
                            }),
                          ],
                        }),
                      ],
                    }),
                  ],
                }),
              ],
            }),
          },
          children: [
            // Meta Row (Ref No & Date)
            new Table({
              width: { size: 100, type: WidthType.PERCENTAGE },
              borders: tableBorders,
              rows: [
                new TableRow({
                  children: [
                    new TableCell({
                      width: { size: 60, type: WidthType.PERCENTAGE },
                      children: [
                        new Paragraph({
                          children: [
                            new TextRun({ text: "Ref No: ", bold: true, color: "0A2540", size: 20, font: "Arial" }),
                            new TextRun({ text: refNo || "N/A", color: "1E293B", size: 20, font: "Arial" }),
                          ],
                        }),
                      ],
                    }),
                    new TableCell({
                      width: { size: 40, type: WidthType.PERCENTAGE },
                      children: [
                        new Paragraph({
                          alignment: AlignmentType.RIGHT,
                          children: [
                            new TextRun({ text: "Date: ", bold: true, color: "0A2540", size: 20, font: "Arial" }),
                            new TextRun({ text: date, color: "1E293B", size: 20, font: "Arial" }),
                          ],
                        }),
                      ],
                    }),
                  ],
                }),
              ],
            }),

            new Paragraph({ text: "", spacing: { after: 120 } }),

            // Recipient Section
            new Paragraph({
              spacing: { after: 40 },
              children: [
                new TextRun({ text: "To:", bold: true, color: "0A2540", size: 21, font: "Arial" }),
              ],
            }),
            new Paragraph({
              spacing: { after: 20 },
              children: [
                new TextRun({ text: recipientName || "Respected Recipient", bold: true, size: 21, font: "Arial" }),
              ],
            }),
            ...(recipientTitle
              ? [
                  new Paragraph({
                    spacing: { after: 20 },
                    children: [new TextRun({ text: recipientTitle, size: 20, color: "475569", font: "Arial" })],
                  }),
                ]
              : []),
            ...(recipientCompany
              ? [
                  new Paragraph({
                    spacing: { after: 20 },
                    children: [
                      new TextRun({ text: recipientCompany, bold: true, size: 20, color: "0A2540", font: "Arial" }),
                    ],
                  }),
                ]
              : []),
            ...(recipientAddress
              ? [
                  new Paragraph({
                    spacing: { after: 40 },
                    children: [new TextRun({ text: recipientAddress, size: 20, color: "475569", font: "Arial" })],
                  }),
                ]
              : []),

            new Paragraph({ text: "", spacing: { after: 180 } }),

            // Subject Line
            ...(subject
              ? [
                  new Paragraph({
                    spacing: { before: 100, after: 180 },
                    children: [
                      new TextRun({
                        text: `SUBJECT: ${subject.toUpperCase()}`,
                        bold: true,
                        color: "0A2540",
                        size: 22,
                        font: "Arial",
                      }),
                    ],
                  }),
                ]
              : []),

            // Salutation
            new Paragraph({
              spacing: { after: 160 },
              children: [
                new TextRun({
                  text: salutation,
                  bold: true,
                  size: 21,
                  font: "Arial",
                }),
              ],
            }),

            // Body Paragraphs
            ...bodyParagraphs,

            new Paragraph({ text: "", spacing: { after: 180 } }),

            // Closing & Signatory
            new Paragraph({
              spacing: { after: 160 },
              children: [
                new TextRun({
                  text: closing,
                  size: 21,
                  font: "Arial",
                }),
              ],
            }),

            new Paragraph({
              spacing: { after: 40 },
              children: [
                new TextRun({
                  text: signatoryName,
                  bold: true,
                  size: 22,
                  font: "Arial",
                  color: "0A2540",
                }),
              ],
            }),
            new Paragraph({
              spacing: { after: 20 },
              children: [
                new TextRun({
                  text: signatoryTitle,
                  size: 20,
                  font: "Arial",
                  color: "475569",
                }),
              ],
            }),
            new Paragraph({
              children: [
                new TextRun({
                  text: signatoryCompany,
                  bold: true,
                  size: 20,
                  font: "Arial",
                  color: "0A2540",
                }),
              ],
            }),
          ],
        },
      ],
    });

    const buffer = await Packer.toBuffer(doc);
    const safeRef = (refNo || "Letter").replace(/[^a-zA-Z0-9_-]/g, "_");
    const filename = `PKIT-Letterhead-${safeRef}.docx`;

    return new NextResponse(new Uint8Array(buffer), {
      status: 200,
      headers: {
        "Content-Type": "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
        "Content-Disposition": `attachment; filename="${filename}"`,
        "Content-Length": buffer.length.toString(),
      },
    });
  } catch (err: unknown) {
    console.error("DOCX generation error:", err);
    return NextResponse.json(
      { success: false, error: err instanceof Error ? err.message : "Failed to generate Word document" },
      { status: 500 }
    );
  }
}
