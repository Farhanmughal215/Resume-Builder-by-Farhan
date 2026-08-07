import { TextField } from "../Field";
import { StringListEditor } from "../ListEditor";

export function EducationEditor({ education, certifications, languages, onChangeEducation, onChangeCertifications, onChangeLanguages }) {
  const set = (patch) => onChangeEducation({ ...education, ...patch });
  return (
    <div className="editor-stack">
      <TextField label="School / Degree" value={education.school} onChange={(v) => set({ school: v })} />
      <div className="row-2col">
        <TextField label="Dates" value={education.date} onChange={(v) => set({ date: v })} />
        <TextField label="Detail (e.g. GPA)" value={education.detail} onChange={(v) => set({ detail: v })} />
      </div>
      <div className="field">
        <span className="field-label">Certifications</span>
        <StringListEditor items={certifications} onChange={onChangeCertifications} addLabel="Add certification" />
      </div>
      <div className="field">
        <span className="field-label">Languages</span>
        <StringListEditor items={languages} onChange={onChangeLanguages} addLabel="Add language" />
      </div>
    </div>
  );
}
