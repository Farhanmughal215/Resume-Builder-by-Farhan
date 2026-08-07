const BASE = "/api";

async function json(res) {
  if (!res.ok) {
    const body = await res.json().catch(() => ({}));
    throw new Error(body.error || `Request failed (${res.status})`);
  }
  return res.json();
}

export const api = {
  listVersions: () => fetch(`${BASE}/versions`).then(json),
  getResume: (id) => fetch(`${BASE}/resume/${encodeURIComponent(id)}`).then(json),
  saveResume: (id, data) =>
    fetch(`${BASE}/resume/${encodeURIComponent(id)}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    }).then(json),
  createResume: (data) =>
    fetch(`${BASE}/resume`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    }).then(json),
  deleteResume: (id) =>
    fetch(`${BASE}/resume/${encodeURIComponent(id)}`, { method: "DELETE" }).then(json),
  preview: (data) =>
    fetch(`${BASE}/preview`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    }).then(json),
  generatePdfUrl: () => `${BASE}/generate-pdf`,
};
