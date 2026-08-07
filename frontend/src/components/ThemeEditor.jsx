import { useState } from "react";
import { LIGHT_THEMES, DARK_THEMES } from "../themes";

const MANUAL_GROUPS = [
  {
    label: "Bands",
    fields: [
      { key: "heroBg", label: "Hero (header) background", fallback: "#17222B" },
      { key: "ctaBg", label: "Closing statement (CTA) background", fallback: "#17222B" },
    ],
  },
  {
    label: "Page",
    fields: [
      { key: "pageBg", label: "Page background", fallback: "#FDFCFA" },
      { key: "text", label: "Body text", fallback: "#33393E" },
      { key: "textMuted", label: "Meta text (dates, labels)", fallback: "#5B6670" },
      { key: "border", label: "Hairlines & card borders", fallback: "#E7E2D5" },
    ],
  },
  {
    label: "Accents",
    fields: [
      { key: "ink", label: "Headings & item titles", fallback: "#17222B" },
      { key: "accent", label: "Accent (underlines, stats, links)", fallback: "#146C6A" },
      { key: "accentLight", label: "Accent light (band chips, tags)", fallback: "#6ED2C9" },
    ],
  },
  {
    label: "Badges (on the dark bands)",
    fields: [
      { key: "chipBg", label: "Badge background", fallback: "#1E2C36" },
      { key: "chipBorder", label: "Badge border", fallback: "#2E4650" },
    ],
  },
];

export function ThemeEditor({ theme, onChange }) {
  const [tab, setTab] = useState("presets");
  const [mode, setMode] = useState("light");
  const presets = mode === "light" ? LIGHT_THEMES : DARK_THEMES;

  return (
    <div className="theme-editor">
      <div className="theme-tabs">
        <button
          type="button"
          className={"theme-tab" + (tab === "presets" ? " theme-tab--active" : "")}
          onClick={() => setTab("presets")}
        >
          Presets
        </button>
        <button
          type="button"
          className={"theme-tab" + (tab === "manual" ? " theme-tab--active" : "")}
          onClick={() => setTab("manual")}
        >
          Manual
        </button>
      </div>

      {tab === "presets" && (
        <>
          <div className="mode-toggle">
            <button
              type="button"
              className={"mode-toggle-btn" + (mode === "light" ? " mode-toggle-btn--active" : "")}
              onClick={() => setMode("light")}
            >
              ☀ Light
            </button>
            <button
              type="button"
              className={"mode-toggle-btn" + (mode === "dark" ? " mode-toggle-btn--active" : "")}
              onClick={() => setMode("dark")}
            >
              ● Dark
            </button>
          </div>
          <div className="theme-preset-grid">
            {presets.map((p) => (
              <button
                key={p.name}
                type="button"
                className="theme-preset-card"
                onClick={() => onChange({ ...theme, ...p.theme })}
                title={p.name}
              >
                <span className="theme-preset-swatch" style={{ background: p.theme.pageBg }}>
                  <span className="theme-preset-swatch-band" style={{ background: p.theme.heroBg }} />
                  <span className="theme-preset-accent-dot" style={{ background: p.theme.accent }} />
                </span>
                <span className="theme-preset-name">{p.name}</span>
              </button>
            ))}
          </div>
        </>
      )}

      {tab === "manual" && (
        <div className="theme-manual-groups">
          {MANUAL_GROUPS.map((group) => (
            <div key={group.label} className="theme-manual-group">
              <span className="theme-manual-group-label">{group.label}</span>
              <div className="theme-manual-list">
                {group.fields.map((f) => (
                  <label key={f.key} className="theme-manual-row">
                    <span>{f.label}</span>
                    <input
                      type="color"
                      value={theme[f.key] || f.fallback}
                      onChange={(e) => onChange({ ...theme, [f.key]: e.target.value })}
                    />
                  </label>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
