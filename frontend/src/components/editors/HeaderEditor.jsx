import { TextField } from "../Field";
import { StringListEditor } from "../ListEditor";
import { PhotoUpload } from "../PhotoUpload";

export function HeaderEditor({ header, onChange }) {
  const set = (patch) => onChange({ ...header, ...patch });
  return (
    <div className="editor-stack">
      <TextField label="Name" value={header.name} onChange={(v) => set({ name: v })} />
      <PhotoUpload photo={header.photo} onChange={(photo) => set({ photo })} />
      <TextField
        label="Headline"
        value={header.title}
        onChange={(v) => set({ title: v })}
        placeholder="Use & and · for the styled separators"
      />
      <div className="field">
        <span className="field-label">Contact line</span>
        <StringListEditor
          items={header.contact}
          onChange={(v) => set({ contact: v })}
          addLabel="Add contact item"
        />
      </div>
      <div className="field">
        <span className="field-label">Primary chips (highlighted pills)</span>
        <StringListEditor
          items={header.chipsSecondary}
          onChange={(v) => set({ chipsSecondary: v })}
          addLabel="Add chip"
        />
      </div>
      <div className="field">
        <span className="field-label">Additional capabilities (muted line)</span>
        <StringListEditor
          items={header.chipsAdditional}
          onChange={(v) => set({ chipsAdditional: v })}
          addLabel="Add capability"
        />
      </div>
    </div>
  );
}
