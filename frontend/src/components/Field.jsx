export function TextField({ label, value, onChange, placeholder, mono }) {
  return (
    <label className="field">
      {label && <span className="field-label">{label}</span>}
      <input
        className={"field-input" + (mono ? " field-input--mono" : "")}
        type="text"
        value={value}
        placeholder={placeholder}
        onChange={(e) => onChange(e.target.value)}
      />
    </label>
  );
}

export function TextArea({ label, value, onChange, rows = 4, placeholder }) {
  return (
    <label className="field">
      {label && <span className="field-label">{label}</span>}
      <textarea
        className="field-textarea"
        rows={rows}
        value={value}
        placeholder={placeholder}
        onChange={(e) => onChange(e.target.value)}
      />
    </label>
  );
}
