// Layout templates. Every template renders the exact same data model
// (server-side in lib/templates/) -- switching just changes structure, never content.
export const TEMPLATES = [
  {
    id: "modern-band",
    name: "Modern Band",
    blurb: "Dark header band, single column, timeline-style experience.",
  },
  {
    id: "sidebar",
    name: "Sidebar Profile",
    blurb: "Two-column layout with a dark profile sidebar for contact, skills & education.",
  },
  {
    id: "minimal",
    name: "Minimalist ATS-Clean",
    blurb: "No color bands or badges -- a quiet, conservative single-column layout.",
  },
  {
    id: "card-grid",
    name: "Compact Card Grid",
    blurb: "Dense, tech-dashboard feel -- every section is its own bordered tile.",
  },
];
