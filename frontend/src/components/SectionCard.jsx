import { useState } from "react";
import { IconChevron, IconEye, IconEyeOff } from "./icons";

export function SectionCard({ title, defaultOpen = true, visible, onToggleVisible, children, badge }) {
  const [open, setOpen] = useState(defaultOpen);
  return (
    <section className={"sec-card" + (visible === false ? " sec-card--hidden" : "")}>
      <header className="sec-card-head" onClick={() => setOpen((o) => !o)}>
        <span className={"sec-card-chevron" + (open ? " sec-card-chevron--open" : "")}>
          <IconChevron />
        </span>
        <h3 className="sec-card-title">{title}</h3>
        {badge != null && <span className="sec-card-badge">{badge}</span>}
        <div className="sec-card-spacer" />
        {onToggleVisible && (
          <button
            type="button"
            className="visibility-toggle"
            title={visible ? "Hide this section from the resume" : "Show this section on the resume"}
            onClick={(e) => {
              e.stopPropagation();
              onToggleVisible(!visible);
            }}
          >
            {visible ? <IconEye /> : <IconEyeOff />}
            {visible ? "Shown" : "Hidden"}
          </button>
        )}
      </header>
      {open && <div className="sec-card-body">{children}</div>}
    </section>
  );
}
