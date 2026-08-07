function FooterMock({ footer }) {
  const align = footer.align || "center";
  const pageNum = footer.showPageNumbers ? <span className="preview-footer-mock-pages">1 / 3</span> : null;
  const text = <span>{footer.text}</span>;

  if (align === "left") {
    return (
      <div className="preview-footer-mock preview-footer-mock--between">
        {text}
        {pageNum}
      </div>
    );
  }
  if (align === "right") {
    return (
      <div className="preview-footer-mock preview-footer-mock--end">
        {pageNum}
        {text}
      </div>
    );
  }
  return (
    <div className="preview-footer-mock preview-footer-mock--center">
      {text}
      {pageNum && <span className="preview-footer-mock-pages preview-footer-mock-pages--abs">1 / 3</span>}
    </div>
  );
}

export function PreviewPane({ html, loading, footer }) {
  return (
    <div className="preview-pane">
      <div className="preview-paper-wrap">
        <div className="preview-paper">
          {html ? (
            <iframe title="Resume preview" className="preview-iframe" srcDoc={html} />
          ) : (
            <div className="preview-empty">Loading preview…</div>
          )}
        </div>
        {footer && <FooterMock footer={footer} />}
        <p className="preview-footer-note">
          This is how the page footer will look in the exported PDF (repeats on every page).
        </p>
      </div>
      {loading && <div className="preview-updating">Updating…</div>}
    </div>
  );
}
