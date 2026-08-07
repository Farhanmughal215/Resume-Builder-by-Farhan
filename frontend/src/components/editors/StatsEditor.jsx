import { ListEditor } from "../ListEditor";

export function StatsEditor({ stats, onChange }) {
  return (
    <ListEditor
      items={stats}
      onChange={onChange}
      addLabel="Add stat"
      makeNewItem={() => ({ num: "", label: "" })}
      renderItem={(item, i, update) => (
        <div className="row-2col">
          <input
            className="field-input"
            placeholder="8+"
            value={item.num}
            onChange={(e) => update({ num: e.target.value })}
          />
          <input
            className="field-input"
            placeholder="Years Experience"
            value={item.label}
            onChange={(e) => update({ label: e.target.value })}
          />
        </div>
      )}
    />
  );
}
