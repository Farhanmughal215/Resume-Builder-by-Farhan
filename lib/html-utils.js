// Shared string/markup helpers used by every resume template.

function esc(str) {
  return String(str ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

// Converts "text with [link text](https://url) inline" into escaped HTML with a real <a>.
// Also escapes plain text, so callers should NOT pre-escape bullet strings.
function richText(str) {
  const s = String(str ?? "");
  const linkPattern = /\[([^\]]+)\]\(([^)]+)\)/g;
  let result = "";
  let lastIndex = 0;
  let match;
  while ((match = linkPattern.exec(s)) !== null) {
    result += esc(s.slice(lastIndex, match.index));
    const linkText = esc(match[1]);
    const url = esc(match[2]);
    result += `<a href="${url}">${linkText}</a>`;
    lastIndex = match.index + match[0].length;
  }
  result += esc(s.slice(lastIndex));
  return result;
}

// Styles "&" and "·" specially within a plain title string, escaping everything else.
function titleHtml(str) {
  const s = String(str ?? "");
  return s
    .split(/(&|·)/g)
    .map((part) => {
      if (part === "&") return `<span class="amp">&amp;</span>`;
      if (part === "·") return `<span class="dot">&middot;</span>`;
      return esc(part);
    })
    .join("");
}

function joinWithSep(items, sepClass = "sep") {
  return items
    .map((item) => `<span class="nowrap">${esc(item)}</span>`)
    .join(`<span class="${sepClass}">&bull;</span>`);
}

// Plain " · " join (matches how certifications/languages were hand-authored --
// literal spaced middots, not a styled .sep span, since no CSS margin exists for that context).
function joinWithDot(items) {
  return items.map((item) => esc(item)).join(" &middot; ");
}

// Styled .sep join, for contexts that DO have a matching CSS rule (expertise-secondary).
function joinWithStyledDot(items, sepClass = "sep") {
  return items
    .map((item) => esc(item))
    .join(`<span class="${sepClass}">&middot;</span>`);
}

module.exports = { esc, richText, titleHtml, joinWithSep, joinWithDot, joinWithStyledDot };
