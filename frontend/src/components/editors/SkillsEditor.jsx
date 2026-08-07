import { ListEditor } from "../ListEditor";

export function SkillsEditor({ skills, onChange }) {
  return (
    <ListEditor
      items={skills}
      onChange={onChange}
      addLabel="Add skill category"
      makeNewItem={() => ({ category: "", items: "" })}
      renderItem={(item, i, update) => (
        <div className="editor-stack">
          <input
            className="field-input field-input--strong"
            placeholder="Category name"
            value={item.category}
            onChange={(e) => update({ category: e.target.value })}
          />
          <input
            className="field-input"
            placeholder="Comma-separated skills"
            value={item.items}
            onChange={(e) => update({ items: e.target.value })}
          />
        </div>
      )}
    />
  );
}
