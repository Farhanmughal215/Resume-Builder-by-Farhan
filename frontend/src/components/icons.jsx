// Minimal inline icon set -- no external icon library dependency.
const base = { width: 15, height: 15, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" };

export const IconTrash = () => (
  <svg {...base}><path d="M3 6h18" /><path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" /><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6" /><path d="M10 11v6" /><path d="M14 11v6" /></svg>
);
export const IconUp = () => (
  <svg {...base}><path d="M18 15l-6-6-6 6" /></svg>
);
export const IconDown = () => (
  <svg {...base}><path d="M6 9l6 6 6-6" /></svg>
);
export const IconPlus = () => (
  <svg {...base}><path d="M12 5v14" /><path d="M5 12h14" /></svg>
);
export const IconEye = () => (
  <svg {...base}><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8Z" /><circle cx="12" cy="12" r="3" /></svg>
);
export const IconEyeOff = () => (
  <svg {...base}><path d="M17.94 17.94A10.94 10.94 0 0 1 12 20c-7 0-11-8-11-8a20.3 20.3 0 0 1 5.06-5.94M9.9 4.24A10.94 10.94 0 0 1 12 4c7 0 11 8 11 8a20.29 20.29 0 0 1-3.22 4.4" /><path d="M14.12 14.12a3 3 0 1 1-4.24-4.24" /><path d="M1 1l22 22" /></svg>
);
export const IconDownload = () => (
  <svg {...base}><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" /><path d="M7 10l5 5 5-5" /><path d="M12 15V3" /></svg>
);
export const IconChevron = () => (
  <svg {...base}><path d="M9 18l6-6-6-6" /></svg>
);
export const IconLayout = () => (
  <svg {...base}><rect x="3" y="3" width="18" height="18" rx="2" /><path d="M9 3v18" /></svg>
);
export const IconSpinner = () => (
  <svg width="15" height="15" viewBox="0 0 24 24" className="spin"><circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" strokeWidth="3" strokeDasharray="42 100" strokeLinecap="round" /></svg>
);
