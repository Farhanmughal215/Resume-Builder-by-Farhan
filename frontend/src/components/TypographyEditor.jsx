const TYPO_PRESETS = [
  { key: "compact", label: "Compact", scale: 0.92 },
  { key: "standard", label: "Standard", scale: 1 },
  { key: "comfortable", label: "Comfortable", scale: 1.06 },
  { key: "large", label: "Large", scale: 1.14 },
];

const SLIDERS = [
  { key: "nameScale", label: "Name" },
  { key: "titleScale", label: "Professional title" },
  { key: "headingScale", label: "Section headings" },
  { key: "itemTitleScale", label: "Experience & project titles" },
  { key: "bodyScale", label: "Body text" },
  { key: "metaScale", label: "Small / meta text" },
];

// Kept tight so nowrap elements (CTA lines, dates) can't overflow the printable width.
const MIN = 0.85;
const MAX = 1.25;
const STEP = 0.01;

export function TypographyEditor({ typography, onChange }) {
  const set = (patch) => onChange({ ...typography, ...patch, preset: "custom" });

  function applyPreset(p) {
    onChange({
      preset: p.key,
      bodyScale: p.scale,
      nameScale: p.scale,
      titleScale: p.scale,
      headingScale: p.scale,
      itemTitleScale: p.scale,
      metaScale: p.scale,
    });
  }

  return (
    <div className="typo-editor">
      <div className="typo-presets">
        {TYPO_PRESETS.map((p) => (
          <button
            key={p.key}
            type="button"
            className={"typo-preset-btn" + (typography.preset === p.key ? " typo-preset-btn--active" : "")}
            onClick={() => applyPreset(p)}
          >
            {p.label}
          </button>
        ))}
      </div>

      <div className="typo-sliders">
        {SLIDERS.map((s) => (
          <div key={s.key} className="typo-slider-row">
            <div className="typo-slider-head">
              <span>{s.label}</span>
              <span className="typo-slider-value">{Math.round((typography[s.key] ?? 1) * 100)}%</span>
            </div>
            <input
              type="range"
              min={MIN}
              max={MAX}
              step={STEP}
              value={typography[s.key] ?? 1}
              onChange={(e) => set({ [s.key]: Number(e.target.value) })}
            />
          </div>
        ))}
      </div>
    </div>
  );
}
