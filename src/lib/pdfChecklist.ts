import type { ServiceChecklistConfig } from "./checklistData";

/**
 * Sanitize text for PDF Type1 Helvetica (WinAnsi / ASCII safe)
 */
function sanitizePdfText(input: string): string {
  return input
    .replace(/₹/g, "Rs. ")
    .replace(/[–—]/g, "-")
    .replace(/[“”]/g, '"')
    .replace(/[‘’]/g, "'")
    .replace(/•/g, "*")
    .replace(/✓/g, "X")
    .replace(/[^\x20-\x7E]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function escapePdfLiteral(str: string): string {
  return sanitizePdfText(str)
    .replace(/\\/g, "\\\\")
    .replace(/\(/g, "\\(")
    .replace(/\)/g, "\\)");
}

function wrapText(text: string, maxChars: number): string[] {
  const clean = sanitizePdfText(text);
  if (!clean) return [];
  const words = clean.split(" ");
  const lines: string[] = [];
  let current = "";

  for (const word of words) {
    if (!current) {
      current = word;
    } else if (current.length + 1 + word.length <= maxChars) {
      current += ` ${word}`;
    } else {
      lines.push(current);
      current = word;
    }
  }
  if (current) lines.push(current);
  return lines;
}

/**
 * Generates a clean multi-page PDF 1.4 Blob with zero external dependencies.
 */
export function generateChecklistPdfBlob(
  checklist: ServiceChecklistConfig,
  checkedIds: Record<string, boolean>,
  filterMode: "all" | "mandatory" | "conditional" = "all"
): Blob {
  // A4 dimensions in points (595.28 x 841.89)
  const PAGE_W = 595;
  const PAGE_H = 842;
  const MARGIN_X = 44;
  const CONTENT_W = PAGE_W - MARGIN_X * 2;
  const BOTTOM_LIMIT = 58;

  const totalCount = checklist.documents.length;
  const completedCount = checklist.documents.filter((d) => checkedIds[d.id]).length;
  const pct = totalCount > 0 ? Math.round((completedCount / totalCount) * 100) : 0;

  const visibleDocs = checklist.documents.filter((d) =>
    filterMode === "all" ? true : d.requirement === filterMode
  );

  // Build page command streams
  const pagesOps: string[][] = [[]];
  let pageIndex = 0;
  let y = PAGE_H - 42;

  const pushOp = (op: string) => {
    pagesOps[pageIndex].push(op);
  };

  const drawText = (
    text: string,
    x: number,
    yPos: number,
    size: number,
    font: "F1" | "F2" = "F1",
    rgb: [number, number, number] = [0.09, 0.14, 0.09]
  ) => {
    pushOp(
      `BT /${font} ${size} Tf ${rgb[0].toFixed(3)} ${rgb[1].toFixed(3)} ${rgb[2].toFixed(3)} rg 1 0 0 1 ${x.toFixed(
        2
      )} ${yPos.toFixed(2)} Tm (${escapePdfLiteral(text)}) Tj ET`
    );
  };

  const drawRect = (
    x: number,
    yPos: number,
    w: number,
    h: number,
    fillRgb?: [number, number, number],
    strokeRgb?: [number, number, number]
  ) => {
    let op = "";
    if (fillRgb) {
      op += `${fillRgb[0].toFixed(3)} ${fillRgb[1].toFixed(3)} ${fillRgb[2].toFixed(3)} rg `;
    }
    if (strokeRgb) {
      op += `${strokeRgb[0].toFixed(3)} ${strokeRgb[1].toFixed(3)} ${strokeRgb[2].toFixed(3)} RG 0.8 w `;
    }
    op += `${x.toFixed(2)} ${yPos.toFixed(2)} ${w.toFixed(2)} ${h.toFixed(2)} re `;
    if (fillRgb && strokeRgb) op += "B";
    else if (fillRgb) op += "f";
    else op += "S";
    pushOp(op);
  };

  const ensureSpace = (neededHeight: number) => {
    if (y - neededHeight < BOTTOM_LIMIT) {
      pageIndex += 1;
      pagesOps.push([]);
      y = PAGE_H - 46;
      drawText(
        `ESM Helpline Polur - ${checklist.shortTitle} Document Checklist (continued)`,
        MARGIN_X,
        y,
        9,
        "F2",
        [0.45, 0.35, 0.12]
      );
      y -= 10;
      drawRect(MARGIN_X, y, CONTENT_W, 1, [0.85, 0.82, 0.75]);
      y -= 18;
    }
  };

  // --- HEADER BANNER ON PAGE 1 ---
  drawRect(MARGIN_X, PAGE_H - 92, CONTENT_W, 56, [0.086, 0.157, 0.086]);
  drawRect(MARGIN_X, PAGE_H - 95, CONTENT_W, 3, [0.761, 0.557, 0.149]);
  drawText("ESM HELPLINE POLUR | DOCUMENT CHECKLIST", MARGIN_X + 16, PAGE_H - 60, 14, "F2", [1, 1, 1]);
  drawText(
    "We Support Our Veterans  -  Your Welfare, Our Mission",
    MARGIN_X + 16,
    PAGE_H - 78,
    9.5,
    "F1",
    [0.92, 0.85, 0.65]
  );

  y = PAGE_H - 116;

  // Service Title & Metadata
  for (const line of wrapText(checklist.title, 68)) {
    drawText(line, MARGIN_X, y, 13.5, "F2", [0.086, 0.157, 0.086]);
    y -= 17;
  }

  for (const line of wrapText(`Official Authority: ${checklist.officialAuthority}`, 92)) {
    drawText(line, MARGIN_X, y, 9.5, "F1", [0.3, 0.33, 0.28]);
    y -= 13;
  }
  drawText(
    `Official Portal: ${checklist.officialPortalUrl}   |   Updated: ${checklist.lastUpdatedDate}`,
    MARGIN_X,
    y,
    9,
    "F1",
    [0.3, 0.33, 0.28]
  );
  y -= 18;

  // Completion Summary Pill Box
  drawRect(MARGIN_X, y - 18, CONTENT_W, 24, [0.96, 0.95, 0.91], [0.82, 0.78, 0.68]);
  drawText(
    `Checklist Progress: ${completedCount} of ${totalCount} documents marked available (${pct}%)   |   Filter: ${filterMode.toUpperCase()}`,
    MARGIN_X + 10,
    y - 10,
    9.5,
    "F2",
    [0.12, 0.22, 0.12]
  );
  y -= 32;

  // Mandatory Disclaimer Box
  const disclaimerLines = wrapText(
    "DISCLAIMER: Document requirements may vary based on individual circumstances, service branch, and the applicable official authority (SPARSH / PCDA(P) / Record Office / ECHS / KSB / State RSB). This is a preparation checklist only.",
    92
  );
  const discH = disclaimerLines.length * 12 + 12;
  drawRect(MARGIN_X, y - discH + 10, CONTENT_W, discH, [0.996, 0.969, 0.886], [0.85, 0.65, 0.25]);
  for (const line of disclaimerLines) {
    drawText(line, MARGIN_X + 10, y - 2, 8.5, "F1", [0.45, 0.28, 0.05]);
    y -= 12;
  }
  y -= 16;

  // --- DOCUMENT ITEMS ---
  visibleDocs.forEach((doc, idx) => {
    const isChecked = !!checkedIds[doc.id];
    const reqTag = doc.requirement === "mandatory" ? "[MANDATORY]" : "[CONDITIONAL]";
    const checkBox = isChecked ? "[X]" : "[ ]";
    const titleLines = wrapText(`${checkBox} ${idx + 1}. ${doc.name}  ${reqTag}`, 76);
    const descLines = wrapText(`Description: ${doc.description}`, 90);
    const instLines = wrapText(`Instructions: ${doc.instructions}`, 90);
    const srcLines = wrapText(`Official Source: ${doc.sourceLabel} (${doc.sourceUrl})`, 92);

    const blockHeight =
      titleLines.length * 13 +
      descLines.length * 11.5 +
      instLines.length * 11.5 +
      srcLines.length * 11 +
      20;

    ensureSpace(blockHeight);

    // Subtle divider line above item
    drawRect(MARGIN_X, y + 8, CONTENT_W, 0.6, [0.88, 0.86, 0.81]);

    for (const line of titleLines) {
      drawText(
        line,
        MARGIN_X,
        y - 4,
        10.5,
        "F2",
        isChecked ? [0.07, 0.42, 0.22] : [0.09, 0.15, 0.09]
      );
      y -= 13;
    }
    y -= 2;

    for (const line of descLines) {
      drawText(line, MARGIN_X + 16, y - 4, 9, "F1", [0.22, 0.25, 0.21]);
      y -= 11.5;
    }

    for (const line of instLines) {
      drawText(line, MARGIN_X + 16, y - 4, 9, "F1", [0.35, 0.26, 0.08]);
      y -= 11.5;
    }

    for (const line of srcLines) {
      drawText(line, MARGIN_X + 16, y - 4, 8.2, "F1", [0.4, 0.43, 0.39]);
      y -= 11;
    }

    y -= 12;
  });

  // Add page footers
  const totalPages = pagesOps.length;
  pagesOps.forEach((ops, idx) => {
    const footer = `ESM Helpline Polur (esm-helpline-portal.vercel.app)  |  Official guidance only - No document upload required  |  Page ${
      idx + 1
    } of ${totalPages}`;
    ops.push(
      `BT /F1 8 Tf 0.450 0.450 0.420 rg 1 0 0 1 ${MARGIN_X} 28 Tm (${escapePdfLiteral(
        footer
      )}) Tj ET`
    );
  });

  // Assemble PDF Objects
  // 1: Catalog, 2: Pages, 3: Helvetica (F1), 4: Helvetica-Bold (F2)
  // Then for each page i: (5 + i*2) = Page object, (6 + i*2) = Content stream
  const objects: string[] = [];
  const pageObjIds: number[] = [];

  for (let i = 0; i < totalPages; i++) {
    pageObjIds.push(5 + i * 2);
  }

  objects.push(`1 0 obj\n<< /Type /Catalog /Pages 2 0 R >>\nendobj\n`);
  objects.push(
    `2 0 obj\n<< /Type /Pages /Kids [${pageObjIds.map((id) => `${id} 0 R`).join(" ")}] /Count ${totalPages} >>\nendobj\n`
  );
  objects.push(
    `3 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>\nendobj\n`
  );
  objects.push(
    `4 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold /Encoding /WinAnsiEncoding >>\nendobj\n`
  );

  for (let i = 0; i < totalPages; i++) {
    const pageId = 5 + i * 2;
    const contentId = 6 + i * 2;
    const streamData = pagesOps[i].join("\n");
    objects.push(
      `${pageId} 0 obj\n<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${PAGE_W} ${PAGE_H}] /Resources << /Font << /F1 3 0 R /F2 4 0 R >> >> /Contents ${contentId} 0 R >>\nendobj\n`
    );
    objects.push(
      `${contentId} 0 obj\n<< /Length ${streamData.length} >>\nstream\n${streamData}\nendstream\nendobj\n`
    );
  }

  let pdf = "%PDF-1.4\n";
  const offsets: number[] = [0]; // object 0 unused

  for (const obj of objects) {
    offsets.push(pdf.length);
    pdf += obj;
  }

  const xrefStart = pdf.length;
  pdf += `xref\n0 ${objects.length + 1}\n`;
  pdf += "0000000000 65535 f \n";
  for (let i = 1; i <= objects.length; i++) {
    pdf += `${String(offsets[i]).padStart(10, "0")} 00000 n \n`;
  }

  pdf += `trailer\n<< /Size ${objects.length + 1} /Root 1 0 R >>\nstartxref\n${xrefStart}\n%%EOF\n`;

  const bytes = new Uint8Array(pdf.length);
  for (let i = 0; i < pdf.length; i++) {
    bytes[i] = pdf.charCodeAt(i) & 0xff;
  }

  return new Blob([bytes], { type: "application/pdf" });
}
