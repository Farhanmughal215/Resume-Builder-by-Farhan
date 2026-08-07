import { useEffect, useRef, useState, useCallback } from "react";
import { api } from "./api";
import { TopBar } from "./components/TopBar";
import { PreviewPane } from "./components/PreviewPane";
import { SectionCard } from "./components/SectionCard";
import { TextArea } from "./components/Field";
import { HeaderEditor } from "./components/editors/HeaderEditor";
import { StatsEditor } from "./components/editors/StatsEditor";
import { SkillsEditor } from "./components/editors/SkillsEditor";
import { ExperienceEditor } from "./components/editors/ExperienceEditor";
import { EducationEditor } from "./components/editors/EducationEditor";
import { ProjectsEditor } from "./components/editors/ProjectsEditor";
import { FooterEditor } from "./components/editors/FooterEditor";
import { StringListEditor } from "./components/ListEditor";
import "./App.css";

const SECTION_LABELS = {
  summary: "Summary",
  skills: "Technical Skills",
  experience: "Professional Experience",
  education: "Education & Certifications",
  projects: "Notable Projects",
  learning: "Advanced Learning & Focus",
};

// Theme/typography are cached here per version so an accidental refresh mid-tweak
// doesn't lose them, even before the user hits the main Save button.
const PREFS_KEY = (id) => `resume-builder:prefs:${id}`;

function readCachedPrefs(id) {
  try {
    const raw = localStorage.getItem(PREFS_KEY(id));
    return raw ? JSON.parse(raw) : null;
  } catch (e) {
    return null;
  }
}

export default function App() {
  const [versions, setVersions] = useState([]);
  const [currentId, setCurrentId] = useState(null);
  const [data, setData] = useState(null);
  const [savedData, setSavedData] = useState(null);
  const [previewHtml, setPreviewHtml] = useState("");
  const [previewLoading, setPreviewLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [generating, setGenerating] = useState(false);
  const [error, setError] = useState("");

  const previewTimer = useRef(null);

  // initial load
  useEffect(() => {
    api.listVersions().then((vs) => {
      setVersions(vs);
      const first = vs[0]?.id || "default";
      loadVersion(first);
    });
  }, []);

  function loadVersion(id) {
    api.getResume(id).then((d) => {
      setCurrentId(id);
      setSavedData(d);
      const cached = readCachedPrefs(id);
      setData(
        cached
          ? {
              ...d,
              theme: cached.theme || d.theme,
              typography: cached.typography || d.typography,
              templateId: cached.templateId || d.templateId,
            }
          : d
      );
    });
  }

  // keep theme/typography/layout tweaks safe across a refresh, independent of explicit Save
  useEffect(() => {
    if (!data || !currentId) return;
    try {
      localStorage.setItem(
        PREFS_KEY(currentId),
        JSON.stringify({ theme: data.theme, typography: data.typography, templateId: data.templateId })
      );
    } catch (e) {
      /* storage unavailable - the explicit Save button still persists everything */
    }
  }, [data?.theme, data?.typography, data?.templateId, currentId]);

  // debounced live preview
  useEffect(() => {
    if (!data) return;
    setPreviewLoading(true);
    if (previewTimer.current) clearTimeout(previewTimer.current);
    previewTimer.current = setTimeout(() => {
      api
        .preview(data)
        .then((res) => setPreviewHtml(res.html))
        .catch((e) => setError(e.message))
        .finally(() => setPreviewLoading(false));
    }, 350);
    return () => clearTimeout(previewTimer.current);
  }, [data]);

  const dirty = data && savedData && JSON.stringify(data) !== JSON.stringify(savedData);

  const update = useCallback((patch) => {
    setData((d) => ({ ...d, ...(typeof patch === "function" ? patch(d) : patch) }));
  }, []);

  function handleSave() {
    setSaving(true);
    api
      .saveResume(currentId, data)
      .then(() => {
        setSavedData(data);
        setVersions((vs) => vs.map((v) => (v.id === currentId ? { ...v, versionName: data.versionName } : v)));
      })
      .catch((e) => setError(e.message))
      .finally(() => setSaving(false));
  }

  function handleSaveAs(name) {
    const newData = { ...data, versionName: name };
    api
      .createResume(newData)
      .then((res) => {
        setVersions((vs) => [...vs, { id: res.id, versionName: name }]);
        setCurrentId(res.id);
        setData(newData);
        setSavedData(newData);
      })
      .catch((e) => setError(e.message));
  }

  function handleDelete(id) {
    api.deleteResume(id).then(() => {
      const remaining = versions.filter((v) => v.id !== id);
      setVersions(remaining);
      loadVersion(remaining[0].id);
    });
  }

  function handleSwitchVersion(id) {
    if (dirty && !confirm("You have unsaved changes. Switch versions anyway and lose them?")) return;
    loadVersion(id);
  }

  function handleGeneratePdf() {
    setGenerating(true);
    fetch(api.generatePdfUrl(), {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    })
      .then(async (res) => {
        if (!res.ok) throw new Error("PDF generation failed");
        const blob = await res.blob();
        const url = URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = `${(data.header.name || "resume").replace(/\s+/g, "_")}_Resume.pdf`;
        a.click();
        URL.revokeObjectURL(url);
      })
      .catch((e) => setError(e.message))
      .finally(() => setGenerating(false));
  }

  if (!data) {
    return <div className="app-loading">Loading resume builder…</div>;
  }

  return (
    <div className="app">
      <TopBar
        versions={versions}
        currentId={currentId}
        onSwitchVersion={handleSwitchVersion}
        dirty={dirty}
        saving={saving}
        onSave={handleSave}
        onSaveAs={handleSaveAs}
        onDelete={handleDelete}
        theme={data.theme}
        onThemeChange={(theme) => update({ theme })}
        typography={data.typography}
        onTypographyChange={(typography) => update({ typography })}
        templateId={data.templateId}
        onTemplateChange={(templateId) => update({ templateId })}
        onGeneratePdf={handleGeneratePdf}
        generating={generating}
      />

      {error && (
        <div className="error-banner" onClick={() => setError("")}>
          {error} (click to dismiss)
        </div>
      )}

      <div className="app-body">
        <div className="editor-scroll">
          <SectionCard title="Header" defaultOpen={true}>
            <HeaderEditor header={data.header} onChange={(header) => update({ header })} />
          </SectionCard>

          <SectionCard title="Stats strip" defaultOpen={false}>
            <StatsEditor stats={data.stats} onChange={(stats) => update({ stats })} />
          </SectionCard>

          {data.sectionOrder.map((key) => (
            <SectionCard
              key={key}
              title={SECTION_LABELS[key]}
              defaultOpen={false}
              visible={data.sectionVisibility[key]}
              onToggleVisible={(v) =>
                update({ sectionVisibility: { ...data.sectionVisibility, [key]: v } })
              }
            >
              {key === "summary" && (
                <TextArea
                  value={data.summary}
                  onChange={(v) => update({ summary: v })}
                  rows={6}
                  placeholder="Use [link text](https://url) for inline links."
                />
              )}
              {key === "skills" && (
                <SkillsEditor skills={data.skills} onChange={(skills) => update({ skills })} />
              )}
              {key === "experience" && (
                <ExperienceEditor
                  experience={data.experience}
                  onChange={(experience) => update({ experience })}
                />
              )}
              {key === "education" && (
                <EducationEditor
                  education={data.education}
                  certifications={data.certifications}
                  languages={data.languages}
                  onChangeEducation={(education) => update({ education })}
                  onChangeCertifications={(certifications) => update({ certifications })}
                  onChangeLanguages={(languages) => update({ languages })}
                />
              )}
              {key === "projects" && (
                <ProjectsEditor projects={data.projects} onChange={(projects) => update({ projects })} />
              )}
              {key === "learning" && (
                <StringListEditor
                  items={data.learningChips}
                  onChange={(learningChips) => update({ learningChips })}
                  addLabel="Add chip"
                />
              )}
            </SectionCard>
          ))}

          <SectionCard title="Closing statement (CTA)" defaultOpen={false}>
            <div className="editor-stack">
              <TextArea
                label="Headline"
                value={data.cta.line}
                onChange={(v) => update({ cta: { ...data.cta, line: v } })}
                rows={2}
              />
              <TextArea
                label="Subline"
                value={data.cta.sub}
                onChange={(v) => update({ cta: { ...data.cta, sub: v } })}
                rows={2}
              />
            </div>
          </SectionCard>

          <SectionCard title="Page footer" defaultOpen={false}>
            <FooterEditor footer={data.footer} onChange={(footer) => update({ footer })} />
          </SectionCard>
        </div>

        <PreviewPane html={previewHtml} loading={previewLoading} footer={data.footer} />
      </div>
    </div>
  );
}
