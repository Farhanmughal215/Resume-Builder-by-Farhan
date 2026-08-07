import { ListEditor } from "../ListEditor";

export function ProjectsEditor({ projects, onChange }) {
  return (
    <ListEditor
      items={projects}
      onChange={onChange}
      addLabel="Add project"
      makeNewItem={() => ({ name: "", desc: "" })}
      renderItem={(item, i, update) => (
        <div className="row-2col">
          <input
            className="field-input field-input--strong"
            placeholder="Project name"
            value={item.name}
            onChange={(e) => update({ name: e.target.value })}
          />
          <input
            className="field-input"
            placeholder="One-line description"
            value={item.desc}
            onChange={(e) => update({ desc: e.target.value })}
          />
        </div>
      )}
    />
  );
}
