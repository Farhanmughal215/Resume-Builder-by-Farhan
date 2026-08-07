const puppeteer = require("puppeteer-core");
const { PDFDocument } = require("pdf-lib");

const CHROME_PATH = "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe";

function escHtml(s) {
  return String(s ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

const PAGE_NUM_HTML =
  '<span class="pageNumber"></span> / <span class="totalPages"></span>';

function footerInner(text, showPageNumbers, align) {
  const textSpan = `<span>${escHtml(text)}</span>`;
  const pageSpan = showPageNumbers ? `<span>${PAGE_NUM_HTML}</span>` : "";

  if (align === "left") {
    return `<div style="display:flex; justify-content:space-between; align-items:center;">${textSpan}${pageSpan}</div>`;
  }
  if (align === "right") {
    return `<div style="display:flex; justify-content:flex-end; align-items:center; gap:12px;">${pageSpan}${textSpan}</div>`;
  }
  // center (default)
  return `<div style="position:relative; text-align:center;">${textSpan}${
    pageSpan ? `<span style="position:absolute; right:0; top:0;">${PAGE_NUM_HTML}</span>` : ""
  }</div>`;
}

const FOOTER_TEMPLATE = (text, showPageNumbers, align) => `
  <div style="font-family:Calibri,Arial,sans-serif; font-size:8.2px; line-height:1; letter-spacing:0.3px; width:100%; color:#9AA3AA; padding:0; margin:0 0.65in;">
    ${footerInner(text, showPageNumbers, align)}
  </div>`;

async function pdfForMargin(page, marginTop, footerTemplate) {
  return page.pdf({
    format: "Letter",
    printBackground: true,
    displayHeaderFooter: true,
    headerTemplate: "<span></span>",
    footerTemplate,
    margin: { top: marginTop, bottom: "0.26in", left: "0in", right: "0in" },
  });
}

// Renders resume HTML to a PDF buffer. Uses the two-render-and-merge trick:
// page 1 rendered with 0 top margin (header band flush to the page edge),
// pages 2+ rendered with a small top margin (breathing room on continuation pages),
// then stitched together. See resume project memory for why this is necessary --
// Puppeteer/Chrome's print margin applies to every page in one render, and normal
// page content cannot bleed into the reserved margin box no matter what CSS is used.
async function renderPdfBuffer(html, { footerText = "", showPageNumbers = true, footerAlign = "center" } = {}) {
  const browser = await puppeteer.launch({
    executablePath: CHROME_PATH,
    headless: "new",
  });
  try {
    const page = await browser.newPage();
    await page.setContent(html, { waitUntil: "networkidle0" });
    const footerTemplate = FOOTER_TEMPLATE(footerText, showPageNumbers, footerAlign);

    const bufferFlush = await pdfForMargin(page, "0in", footerTemplate);
    const bufferPadded = await pdfForMargin(page, "20px", footerTemplate);

    const docFlush = await PDFDocument.load(bufferFlush);
    const docPadded = await PDFDocument.load(bufferPadded);

    // Safety net: if the two renders disagree on page count, the 20px delta shifted
    // content across a page boundary somewhere -- merging them would duplicate or drop
    // content. Fall back to the padded version alone (safe, just loses the flush header
    // on page 1) rather than producing a corrupted merge.
    if (docFlush.getPageCount() !== docPadded.getPageCount()) {
      return Buffer.from(await docPadded.save());
    }

    const out = await PDFDocument.create();
    const [firstPage] = await out.copyPages(docFlush, [0]);
    out.addPage(firstPage);

    const restCount = docPadded.getPageCount() - 1;
    if (restCount > 0) {
      const restIndices = Array.from({ length: restCount }, (_, i) => i + 1);
      const restPages = await out.copyPages(docPadded, restIndices);
      restPages.forEach((p) => out.addPage(p));
    }

    return Buffer.from(await out.save());
  } finally {
    await browser.close();
  }
}

module.exports = { renderPdfBuffer };
