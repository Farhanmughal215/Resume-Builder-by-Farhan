import { useRef, useState } from "react";
import { IconTrash } from "./icons";

const TARGET_PX = 400; // downscale target -- displayed at ~66px on the resume, this is plenty

function resizeToDataUrl(file) {
  return new Promise((resolve, reject) => {
    const img = new Image();
    const reader = new FileReader();
    reader.onerror = reject;
    reader.onload = () => {
      img.onerror = reject;
      img.onload = () => {
        const side = Math.min(img.width, img.height);
        const sx = (img.width - side) / 2;
        const sy = (img.height - side) / 2;
        const canvas = document.createElement("canvas");
        canvas.width = TARGET_PX;
        canvas.height = TARGET_PX;
        const ctx = canvas.getContext("2d");
        ctx.drawImage(img, sx, sy, side, side, 0, 0, TARGET_PX, TARGET_PX);
        resolve(canvas.toDataURL("image/jpeg", 0.87));
      };
      img.src = reader.result;
    };
    reader.readAsDataURL(file);
  });
}

export function PhotoUpload({ photo, onChange }) {
  const inputRef = useRef(null);
  const [busy, setBusy] = useState(false);

  async function handleFile(e) {
    const file = e.target.files?.[0];
    if (!file) return;
    setBusy(true);
    try {
      const dataUrl = await resizeToDataUrl(file);
      onChange(dataUrl);
    } finally {
      setBusy(false);
      e.target.value = "";
    }
  }

  return (
    <div className="field">
      <span className="field-label">Profile photo (shown circular, top-right of the hero)</span>
      <div className="photo-upload">
        {photo ? (
          <img src={photo} alt="Profile" className="photo-upload-preview" />
        ) : (
          <div className="photo-upload-placeholder">No photo</div>
        )}
        <div className="photo-upload-actions">
          <button
            type="button"
            className="btn btn--ghost btn--sm"
            onClick={() => inputRef.current?.click()}
            disabled={busy}
          >
            {busy ? "Processing…" : photo ? "Replace" : "Upload photo"}
          </button>
          {photo && (
            <button
              type="button"
              className="icon-btn icon-btn--danger"
              title="Remove photo"
              onClick={() => onChange(null)}
            >
              <IconTrash />
            </button>
          )}
        </div>
        <input
          ref={inputRef}
          type="file"
          accept="image/*"
          style={{ display: "none" }}
          onChange={handleFile}
        />
      </div>
    </div>
  );
}
