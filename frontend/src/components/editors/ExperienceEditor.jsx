import { ListEditor } from "../ListEditor";

function BulletsEditor({ bullets, onChange }) {
  return (
    <ListEditor
      items={bullets}
      onChange={onChange}
      addLabel="Add bullet"
      makeNewItem={() => ""}
      renderItem={(item, i, update) => (
        <textarea
          className="field-textarea field-textarea--tight"
          rows={2}
          value={item}
          placeholder="Action -> what you built/did -> result. Use [link text](https://url) for links."
          onChange={(e) => update(() => e.target.value)}
        />
      )}
    />
  );
}

export function ExperienceEditor({ experience, onChange }) {
  return (
    <ListEditor
      items={experience}
      onChange={onChange}
      addLabel="Add role"
      makeNewItem={() => ({ title: "", org: "", tag: "", dates: "", bullets: [""] })}
      renderItem={(role, i, update) => (
        <div className="editor-stack role-editor">
          <div className="row-2col">
            <input
              className="field-input field-input--strong"
              placeholder="Job title"
              value={role.title}
              onChange={(e) => update({ title: e.target.value })}
            />
            <input
              className="field-input"
              placeholder="Organization"
              value={role.org}
              onChange={(e) => update({ org: e.target.value })}
            />
          </div>
          <div className="row-2col">
            <input
              className="field-input"
              placeholder="Dates, e.g. Jan 2020 – Present"
              value={role.dates}
              onChange={(e) => update({ dates: e.target.value })}
            />
            <select
              className="field-input"
              value={role.tag || ""}
              onChange={(e) => update({ tag: e.target.value })}
            >
              <option value="">No tag (primary role)</option>
              <option value="Freelance">Freelance</option>
              <option value="Contract">Contract</option>
              <option value="Part-Time">Part-Time</option>
            </select>
          </div>
          <div className="field">
            <span className="field-label">Bullets</span>
            <BulletsEditor bullets={role.bullets} onChange={(v) => update({ bullets: v })} />
          </div>
        </div>
      )}
    />
  );
}
