const express = require("express");
const fs = require("fs");
const path = require("path");
const { renderResume } = require("./lib/templates");
const { renderPdfBuffer } = require("./lib/render-pdf");

const DATA_DIR = path.join(__dirname, "data");
const PORT = 3001;

const app = express();
app.use(express.json({ limit: "5mb" }));

function slugify(name) {
  return (
    String(name)
      .toLowerCase()
      .trim()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/(^-|-$)/g, "") || "resume"
  );
}

function dataPath(id) {
  const safe = slugify(id);
  return path.join(DATA_DIR, `${safe}.json`);
}

function readVersion(id) {
  const p = dataPath(id);
  if (!fs.existsSync(p)) return null;
  return JSON.parse(fs.readFileSync(p, "utf8"));
}

// ---- API ----

app.get("/api/versions", (req, res) => {
  const files = fs.readdirSync(DATA_DIR).filter((f) => f.endsWith(".json"));
  const versions = files.map((f) => {
    const id = f.replace(/\.json$/, "");
    let versionName = id;
    try {
      const data = JSON.parse(fs.readFileSync(path.join(DATA_DIR, f), "utf8"));
      versionName = data.versionName || id;
    } catch (e) {
      /* skip unreadable file */
    }
    return { id, versionName };
  });
  res.json(versions);
});

app.get("/api/resume/:id", (req, res) => {
  const data = readVersion(req.params.id);
  if (!data) return res.status(404).json({ error: "not found" });
  res.json(data);
});

app.post("/api/resume/:id", (req, res) => {
  const id = slugify(req.params.id);
  fs.writeFileSync(dataPath(id), JSON.stringify(req.body, null, 2), "utf8");
  res.json({ ok: true, id });
});

app.post("/api/resume", (req, res) => {
  // create a new version from a versionName in the body
  const versionName = req.body.versionName || "Untitled";
  const id = slugify(versionName);
  if (fs.existsSync(dataPath(id))) {
    return res.status(409).json({ error: "a version with this name already exists" });
  }
  fs.writeFileSync(dataPath(id), JSON.stringify(req.body, null, 2), "utf8");
  res.json({ ok: true, id });
});

app.delete("/api/resume/:id", (req, res) => {
  const p = dataPath(req.params.id);
  if (!fs.existsSync(p)) return res.status(404).json({ error: "not found" });
  const remaining = fs.readdirSync(DATA_DIR).filter((f) => f.endsWith(".json"));
  if (remaining.length <= 1) {
    return res.status(400).json({ error: "cannot delete the last remaining version" });
  }
  fs.unlinkSync(p);
  res.json({ ok: true });
});

app.post("/api/preview", (req, res) => {
  try {
    const html = renderResume(req.body);
    res.json({ html });
  } catch (e) {
    res.status(400).json({ error: e.message });
  }
});

app.post("/api/generate-pdf", async (req, res) => {
  try {
    const data = req.body;
    const html = renderResume(data);
    const pdfBuffer = await renderPdfBuffer(html, {
      footerText: data.footer?.text ?? `${data.header.name} · ${data.header.title}`,
      showPageNumbers: data.footer?.showPageNumbers ?? true,
      footerAlign: data.footer?.align ?? "center",
    });
    const filename = `${slugify(data.header.name || "resume")}-resume.pdf`;
    res.setHeader("Content-Type", "application/pdf");
    res.setHeader("Content-Disposition", `attachment; filename="${filename}"`);
    res.send(pdfBuffer);
  } catch (e) {
    console.error(e);
    res.status(500).json({ error: e.message });
  }
});

app.listen(PORT, () => {
  console.log(`Resume builder API running at http://localhost:${PORT}`);
});
