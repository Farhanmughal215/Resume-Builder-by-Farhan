import { TextArea } from "../Field";

const ALIGN_OPTIONS = [
  { value: "left", label: "Left" },
  { value: "center", label: "Center" },
  { value: "right", label: "Right" },
];

export function FooterEditor({ footer, onChange }) {
  const set = (patch) => onChange({ ...footer, ...patch });
  return (
    <div className="editor-stack">
      <TextArea
        label="Footer text"
        value={footer.text}
        onChange={(v) => set({ text: v })}
        rows={2}
        placeholder="Shown small at the bottom of every page"
      />
      <div className="field">
        <span className="field-label">Alignment</span>
        <div className="align-toggle">
          {ALIGN_OPTIONS.map((opt) => (
            <button
              key={opt.value}
              type="button"
              className={"align-toggle-btn" + ((footer.align || "center") === opt.value ? " align-toggle-btn--active" : "")}
              onClick={() => set({ align: opt.value })}
            >
              {opt.label}
            </button>
          ))}
        </div>
      </div>
      <label className="checkbox-row">
        <input
          type="checkbox"
          checked={footer.showPageNumbers}
          onChange={(e) => set({ showPageNumbers: e.target.checked })}
        />
        <span>Show page numbers (e.g. "1 / 3")</span>
      </label>
    </div>
  );
}
