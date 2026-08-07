import { TEMPLATES } from "../templates";

function ModernBandThumb() {
  return (
    <span className="tpl-thumb">
      <span className="tpl-thumb-band" />
      <span className="tpl-thumb-body">
        <span className="tpl-thumb-line" />
        <span className="tpl-thumb-line" />
        <span className="tpl-thumb-line tpl-thumb-line--short" />
      </span>
    </span>
  );
}

function SidebarThumb() {
  return (
    <span className="tpl-thumb tpl-thumb--split">
      <span className="tpl-thumb-side" />
      <span className="tpl-thumb-main">
        <span className="tpl-thumb-line" />
        <span className="tpl-thumb-line" />
        <span className="tpl-thumb-line tpl-thumb-line--short" />
      </span>
    </span>
  );
}

function MinimalThumb() {
  return (
    <span className="tpl-thumb tpl-thumb--minimal">
      <span className="tpl-thumb-name" />
      <span className="tpl-thumb-rule" />
      <span className="tpl-thumb-body">
        <span className="tpl-thumb-line" />
        <span className="tpl-thumb-line" />
        <span className="tpl-thumb-line tpl-thumb-line--short" />
      </span>
    </span>
  );
}

function CardGridThumb() {
  return (
    <span className="tpl-thumb tpl-thumb--grid">
      <span className="tpl-thumb-tile tpl-thumb-tile--wide" />
      <span className="tpl-thumb-tile" />
      <span className="tpl-thumb-tile" />
      <span className="tpl-thumb-tile" />
      <span className="tpl-thumb-tile" />
    </span>
  );
}

const THUMBS = {
  "modern-band": ModernBandThumb,
  sidebar: SidebarThumb,
  minimal: MinimalThumb,
  "card-grid": CardGridThumb,
};

export function TemplateEditor({ templateId, onChange }) {
  return (
    <div className="template-editor">
      {TEMPLATES.map((t) => {
        const Thumb = THUMBS[t.id];
        const active = templateId === t.id;
        return (
          <button
            key={t.id}
            type="button"
            className={"template-card" + (active ? " template-card--active" : "")}
            onClick={() => onChange(t.id)}
          >
            {Thumb && <Thumb />}
            <span className="template-card-body">
              <span className="template-card-name">
                {t.name}
                {active && <span className="template-card-check">✓</span>}
              </span>
              <span className="template-card-blurb">{t.blurb}</span>
            </span>
          </button>
        );
      })}
    </div>
  );
}
