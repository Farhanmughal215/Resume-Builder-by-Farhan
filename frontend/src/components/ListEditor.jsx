import { IconTrash, IconUp, IconDown, IconPlus } from "./icons";

// Generic add/remove/reorder list editor. `renderItem(item, index, update)` renders
// the editable content for one item; `update(patch)` merges a partial update into it.
export function ListEditor({ items, onChange, renderItem, makeNewItem, addLabel = "Add item" }) {
  function updateAt(index, patch) {
    const next = items.slice();
    next[index] = typeof patch === "function" ? patch(next[index]) : { ...next[index], ...patch };
    onChange(next);
  }
  function removeAt(index) {
    const next = items.slice();
    next.splice(index, 1);
    onChange(next);
  }
  function moveAt(index, dir) {
    const target = index + dir;
    if (target < 0 || target >= items.length) return;
    const next = items.slice();
    [next[index], next[target]] = [next[target], next[index]];
    onChange(next);
  }
  function add() {
    onChange([...items, makeNewItem()]);
  }

  return (
    <div className="list-editor">
      {items.map((item, i) => (
        <div className="list-editor-row" key={i}>
          <div className="list-editor-row-content">{renderItem(item, i, (patch) => updateAt(i, patch))}</div>
          <div className="list-editor-row-controls">
            <button
              type="button"
              className="icon-btn"
              title="Move up"
              disabled={i === 0}
              onClick={() => moveAt(i, -1)}
            >
              <IconUp />
            </button>
            <button
              type="button"
              className="icon-btn"
              title="Move down"
              disabled={i === items.length - 1}
              onClick={() => moveAt(i, 1)}
            >
              <IconDown />
            </button>
            <button
              type="button"
              className="icon-btn icon-btn--danger"
              title="Remove"
              onClick={() => removeAt(i)}
            >
              <IconTrash />
            </button>
          </div>
        </div>
      ))}
      <button type="button" className="add-btn" onClick={add}>
        <IconPlus /> {addLabel}
      </button>
    </div>
  );
}

// Simpler variant for lists of plain strings (chips, languages, certifications, etc).
export function StringListEditor({ items, onChange, addLabel = "Add", placeholder }) {
  return (
    <ListEditor
      items={items}
      onChange={onChange}
      addLabel={addLabel}
      makeNewItem={() => ""}
      renderItem={(item, i, update) => (
        <input
          className="field-input"
          type="text"
          value={item}
          placeholder={placeholder}
          onChange={(e) => update(() => e.target.value)}
        />
      )}
    />
  );
}
