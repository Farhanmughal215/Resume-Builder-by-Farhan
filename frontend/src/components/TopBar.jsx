import { useState } from "react";
import { ThemeEditor } from "./ThemeEditor";
import { TypographyEditor } from "./TypographyEditor";
import { TemplateEditor } from "./TemplateEditor";
import { IconDownload, IconSpinner, IconChevron, IconTrash, IconPlus, IconLayout } from "./icons";
import appIcon from "../assets/resume-builder-icon-128.png";

export function TopBar({
  versions,
  currentId,
  onSwitchVersion,
  dirty,
  saving,
  onSave,
  onSaveAs,
  onDelete,
  theme,
  onThemeChange,
  typography,
  onTypographyChange,
  templateId,
  onTemplateChange,
  onGeneratePdf,
  generating,
}) {
  const [showColor, setShowColor] = useState(false);
  const [showTypo, setShowTypo] = useState(false);
  const [showLayout, setShowLayout] = useState(false);
  const [showSaveAs, setShowSaveAs] = useState(false);
  const [newName, setNewName] = useState("");

  return (
    <header className="topbar">
      <div className="topbar-brand">
        <img className="topbar-logo" src={appIcon} alt="" />
        <span className="topbar-title">Resume Builder</span>
        <a
          className="topbar-credit"
          href="https://www.linkedin.com/in/farhanzafartech/"
          target="_blank"
          rel="noopener noreferrer"
        >
          developed by: Farhan Z.
        </a>
      </div>

      <div className="topbar-versions">
        <select
          className="version-select"
          value={currentId}
          onChange={(e) => onSwitchVersion(e.target.value)}
        >
          {versions.map((v) => (
            <option key={v.id} value={v.id}>
              {v.versionName}
            </option>
          ))}
        </select>
        {dirty && <span className="dirty-dot" title="Unsaved changes" />}
      </div>

      <div className="topbar-actions">
        <button className="btn btn--ghost" onClick={onSave} disabled={saving || !dirty}>
          {saving ? <IconSpinner /> : null} Save
        </button>

        <div className="popover-wrap">
          <button className="btn btn--ghost" onClick={() => setShowSaveAs((s) => !s)}>
            <IconPlus /> Save As
          </button>
          {showSaveAs && (
            <div className="popover">
              <input
                className="field-input"
                placeholder="New version name"
                value={newName}
                autoFocus
                onChange={(e) => setNewName(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" && newName.trim()) {
                    onSaveAs(newName.trim());
                    setNewName("");
                    setShowSaveAs(false);
                  }
                }}
              />
              <button
                className="btn btn--primary btn--sm"
                onClick={() => {
                  if (!newName.trim()) return;
                  onSaveAs(newName.trim());
                  setNewName("");
                  setShowSaveAs(false);
                }}
              >
                Create
              </button>
            </div>
          )}
        </div>

        <button
          className="btn btn--ghost"
          onClick={() => {
            if (versions.length <= 1) return;
            if (confirm(`Delete version "${versions.find((v) => v.id === currentId)?.versionName}"? This can't be undone.`)) {
              onDelete(currentId);
            }
          }}
          disabled={versions.length <= 1}
          title={versions.length <= 1 ? "Can't delete the only version" : "Delete this version"}
        >
          <IconTrash />
        </button>

        <div className="popover-wrap">
          <button className="btn btn--ghost" onClick={() => setShowLayout((s) => !s)}>
            <IconLayout />
            Layout <IconChevron />
          </button>
          {showLayout && (
            <div className="popover popover--theme">
              <TemplateEditor templateId={templateId} onChange={onTemplateChange} />
            </div>
          )}
        </div>

        <div className="popover-wrap">
          <button className="btn btn--ghost" onClick={() => setShowColor((s) => !s)}>
            <span className="color-dot" style={{ background: theme.accent }} />
            Theme <IconChevron />
          </button>
          {showColor && (
            <div className="popover popover--theme">
              <ThemeEditor theme={theme} onChange={onThemeChange} />
            </div>
          )}
        </div>

        <div className="popover-wrap">
          <button className="btn btn--ghost" onClick={() => setShowTypo((s) => !s)}>
            <span className="typo-dot">Aa</span>
            Typography <IconChevron />
          </button>
          {showTypo && (
            <div className="popover popover--theme">
              <TypographyEditor typography={typography} onChange={onTypographyChange} />
            </div>
          )}
        </div>

        <button className="btn btn--primary" onClick={onGeneratePdf} disabled={generating}>
          {generating ? <IconSpinner /> : <IconDownload />}
          {generating ? "Generating…" : "Generate PDF"}
        </button>
      </div>
    </header>
  );
}
