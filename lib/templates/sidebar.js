// "Sidebar Profile" template: dark full-height left sidebar (contact, skills,
// education, capabilities) + light main column (summary, experience, projects).
//
// The colored sidebar band is painted via the page's own background (a hard-stop
// gradient on html/body), NOT a div with a height -- a div's background only
// covers its own box, and print pagination doesn't reliably stretch a box's
// background across page fragments the way the page canvas itself does. See
// resume project memory: an earlier hand-built attempt at a sidebar layout hit
// exactly this problem. Keeping the split at the canvas level makes the color
// band correct on every page automatically, including a mostly-empty last page.

const { esc, richText, titleHtml } = require("../html-utils");

const SIDEBAR_W = "2.7in";

const SECTION_TITLES = {
  summary: "Summary",
  experience: "Professional Experience",
  projects: "Notable Projects",
  learning: "Advanced Learning & Focus",
};

function sbList(items) {
  return items.map((i) => `<div class="sb-item">${esc(i)}</div>`).join("\n        ");
}

function renderSidebarSkills(skills) {
  return skills
    .map(
      (s) => `<div class="sb-skill">
        <span class="sb-skill-cat">${esc(s.category)}</span>
        <span class="sb-skill-val">${esc(s.items)}</span>
      </div>`
    )
    .join("\n      ");
}

function renderSidebarTags(items) {
  return items.map((i) => `<span class="sb-tag">${esc(i)}</span>`).join("\n        ");
}

function renderExperience(experience) {
  return experience
    .map((role) => {
      const tag = role.tag ? `<span class="role-tag">${esc(role.tag)}</span>` : "";
      const bullets = role.bullets.map((b) => `<li>${richText(b)}</li>`).join("\n        ");
      return `<div class="role">
      <div class="role-top">
        <span class="role-title">${esc(role.title)} <span class="role-org">&mdash; ${esc(
        role.org
      )}</span>${tag}</span>
        <span class="role-date">${esc(role.dates)}</span>
      </div>
      <ul class="bullets">
        ${bullets}
      </ul>
    </div>`;
    })
    .join("\n\n    ");
}

function renderProjects(projects) {
  return projects
    .map(
      (p) =>
        `<div class="proj"><span class="proj-name">${esc(p.name)}</span><span class="proj-desc">${esc(
          p.desc
        )}</span></div>`
    )
    .join("\n      ");
}

function renderMainSection(key, data) {
  if (!data.sectionVisibility[key]) return "";
  switch (key) {
    case "summary":
      return `<section>
    <div class="head-lock">
    <h2>${SECTION_TITLES.summary}</h2>
    <p class="summary">${richText(data.summary)}</p>
    </div>
  </section>`;
    case "experience": {
      const roles = data.experience;
      if (roles.length === 0) return "";
      const firstRoleHtml = renderExperience([roles[0]]);
      const restHtml = roles.length > 1 ? renderExperience(roles.slice(1)) : "";
      return `<section>
    <div class="head-lock">
    <h2>${SECTION_TITLES.experience}</h2>

    ${firstRoleHtml}
    </div>

    ${restHtml}
  </section>`;
    }
    case "projects":
      return `<section>
    <div class="head-lock">
    <h2>${SECTION_TITLES.projects}</h2>
    <div class="projects-grid">
      ${renderProjects(data.projects)}
    </div>
    </div>
  </section>`;
    case "learning":
      return `<section>
    <div class="head-lock">
    <h2>${SECTION_TITLES.learning}</h2>
    <div class="learn-chips">
      ${data.learningChips.map((c) => `<span class="learn-chip">${esc(c)}</span>`).join("\n      ")}
    </div>
    </div>
  </section>`;
    default:
      return "";
  }
}

function render(data) {
  const accent = data.theme?.accent || "#146C6A";
  const accentLight = data.theme?.accentLight || "#6ED2C9";
  const ink = data.theme?.ink || "#17222B";
  const heroBg = data.theme?.heroBg || ink;
  const ctaBg = data.theme?.ctaBg || ink;
  const pageBg = data.theme?.pageBg || "#FDFCFA";
  const text = data.theme?.text || "#33393E";
  const textMuted = data.theme?.textMuted || "#5B6670";
  const border = data.theme?.border || "#E7E2D5";
  const chipBg = data.theme?.chipBg || "#1E2C36";
  const chipBorder = data.theme?.chipBorder || "#2E4650";
  const photo = data.header?.photo;

  const typo = data.typography || {};
  const bodyScale = typo.bodyScale ?? 1;
  const nameScale = typo.nameScale ?? 1;
  const titleScale = typo.titleScale ?? 1;
  const headingScale = typo.headingScale ?? 1;
  const itemTitleScale = typo.itemTitleScale ?? 1;
  const metaScale = typo.metaScale ?? 1;
  const pt = (base, scale) => `${(base * scale).toFixed(2)}pt`;

  const mainOrder = data.sectionOrder.filter((k) => k !== "skills" && k !== "education");
  const mainSections = mainOrder
    .map((key) => renderMainSection(key, data))
    .filter(Boolean)
    .join("\n\n  ");

  const showSkills = data.sectionVisibility.skills;
  const showEducation = data.sectionVisibility.education;
  const capabilityTags = [...data.header.chipsSecondary, ...data.header.chipsAdditional];

  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<title>${esc(data.header.name)} - Resume</title>
<style>
  * { box-sizing: border-box; }
  html, body {
    margin: 0; padding: 0;
    font-family: 'Calibri', 'Segoe UI', Arial, Helvetica, sans-serif;
    color: ${text};
    font-size: ${pt(10.3, bodyScale)};
    line-height: 1.3;
    background: linear-gradient(to right, ${heroBg} 0, ${heroBg} ${SIDEBAR_W}, ${pageBg} ${SIDEBAR_W}, ${pageBg} 100%);
  }

  .page-grid { display: grid; grid-template-columns: ${SIDEBAR_W} 1fr; align-items: start; }

  /* ---- Sidebar ---- */
  .sidebar { padding: 0.4in 0.3in 0.4in; color: #B7C0C6; }
  .headshot {
    display: block;
    width: 88px; height: 88px;
    margin: 0 auto 14px;
    border-radius: 50%;
    object-fit: cover;
    border: 1px solid ${accentLight};
  }
  .sb-name {
    font-family: 'Bahnschrift SemiBold', 'Bahnschrift', Arial, sans-serif;
    font-size: ${pt(19, nameScale)};
    font-weight: 700;
    letter-spacing: 0.4px;
    color: #FFFFFF;
    text-align: center;
    margin: 0 0 6px;
  }
  .sb-title {
    font-family: 'Bahnschrift', Arial, sans-serif;
    font-size: ${pt(10.2, titleScale)};
    font-weight: 600;
    color: ${accentLight};
    text-align: center;
    letter-spacing: 0.2px;
    margin: 0 0 18px;
  }
  .sb-section { margin-bottom: 18px; }
  .sb-section:last-child { margin-bottom: 0; }
  .sb-label {
    display: block;
    font-size: ${pt(8.4, metaScale)};
    font-weight: 700;
    letter-spacing: 1.1px;
    text-transform: uppercase;
    color: ${accentLight};
    margin-bottom: 8px;
    padding-bottom: 6px;
    border-bottom: 1px solid ${accentLight}33;
  }
  .sb-item { font-size: ${pt(8.8, metaScale)}; line-height: 1.45; margin-bottom: 5px; word-break: break-word; }
  .sb-item:last-child { margin-bottom: 0; }

  .sb-stats { display: grid; grid-template-columns: 1fr 1fr; gap: 10px 8px; }
  .sb-stat { text-align: left; }
  .sb-stat .num { display: block; font-family: 'Bahnschrift SemiBold', Arial, sans-serif; font-size: ${pt(14.5, headingScale)}; font-weight: 700; color: #FFFFFF; line-height: 1.1; }
  .sb-stat .lbl { display: block; font-size: ${pt(6.8, metaScale)}; text-transform: uppercase; letter-spacing: 0.4px; color: ${accentLight}; margin-top: 2px; }

  .sb-skill { margin-bottom: 8px; }
  .sb-skill:last-child { margin-bottom: 0; }
  .sb-skill-cat { display: block; font-size: ${pt(8.4, metaScale)}; font-weight: 700; color: ${accentLight}; text-transform: uppercase; letter-spacing: 0.3px; margin-bottom: 2px; }
  .sb-skill-val { display: block; font-size: ${pt(8.2, bodyScale)}; line-height: 1.4; }

  .sb-edu-school { font-size: ${pt(9, itemTitleScale)}; font-weight: 700; color: #FFFFFF; line-height: 1.35; }
  .sb-edu-date { font-size: ${pt(7.8, metaScale)}; color: ${accentLight}; text-transform: uppercase; letter-spacing: 0.3px; margin: 3px 0 4px; }
  .sb-edu-detail { font-size: ${pt(8.4, bodyScale)}; margin-bottom: 10px; }

  .sb-tags { display: flex; flex-wrap: wrap; gap: 5px; }
  .sb-tag {
    font-size: ${pt(7.3, metaScale)};
    font-weight: 700;
    letter-spacing: 0.3px;
    text-transform: uppercase;
    color: ${accentLight};
    background: ${chipBg};
    border: 1px solid ${chipBorder};
    border-radius: 12px;
    padding: 3px 8px;
  }

  /* ---- Main column ---- */
  .main-col { padding: 0.5in 0.55in 0.35in 0.5in; }
  h2 {
    font-family: 'Bahnschrift SemiBold', 'Bahnschrift', Arial, sans-serif;
    font-size: ${pt(12.4, headingScale)};
    color: ${ink};
    text-transform: uppercase;
    letter-spacing: 1.2px;
    font-weight: 700;
    margin: 0 0 10px;
    break-after: avoid;
  }
  h2::after {
    content: "";
    display: block;
    width: 34px;
    height: 3px;
    background: ${accent};
    margin-top: 6px;
    border-radius: 2px;
  }
  section { margin-bottom: 18px; }
  section:last-child { margin-bottom: 0; }
  .head-lock { break-inside: avoid-page; }

  .summary { margin: 0; text-align: justify; color: ${text}; font-size: ${pt(10, bodyScale)}; }

  .role {
    padding-left: 15px;
    border-left: 2.8px solid ${accentLight}55;
    margin-bottom: 15px;
    break-inside: avoid;
    position: relative;
  }
  .role::before {
    content: "";
    position: absolute;
    left: -6px; top: 4px;
    width: 9px; height: 9px;
    border-radius: 50%;
    background: ${accent};
  }
  .role:last-child { margin-bottom: 0; }
  .role-top { display: flex; justify-content: space-between; align-items: baseline; flex-wrap: wrap; column-gap: 12px; }
  .role-title { font-weight: 700; font-size: ${pt(10.6, itemTitleScale)}; color: ${ink}; flex: 1 1 auto; }
  .role-org { font-weight: 600; color: ${accent}; }
  .role-date {
    font-size: ${pt(8.7, metaScale)}; color: ${textMuted}; white-space: nowrap; font-weight: 700;
    text-transform: uppercase; letter-spacing: 0.3px; flex-shrink: 0; margin-left: auto;
  }
  .role-tag {
    display: inline-block;
    font-size: ${pt(7, metaScale)};
    font-weight: 700;
    text-transform: uppercase;
    letter-spacing: 0.3px;
    color: ${accent};
    background: ${accentLight}22;
    border: 1px solid ${accentLight}55;
    border-radius: 3px;
    padding: 1px 6px;
    margin-left: 5px;
    vertical-align: middle;
  }
  ul.bullets { margin: 6px 0 0; padding-left: 16px; }
  ul.bullets li { margin-bottom: 4px; font-size: ${pt(9.7, bodyScale)}; }
  ul.bullets li:last-child { margin-bottom: 0; }
  ul.bullets li::marker { color: ${accent}; }
  ul.bullets li a { color: ${accent}; font-weight: 600; text-decoration: underline; }

  .projects-grid { display: grid; grid-template-columns: 1fr; row-gap: 11px; }
  .proj {
    border-left: 2.8px solid ${accentLight}55;
    padding-left: 12px;
    break-inside: avoid;
  }
  .proj-name { display: block; font-weight: 700; color: ${ink}; font-size: ${pt(10, itemTitleScale)}; }
  .proj-desc { display: block; color: ${textMuted}; font-size: ${pt(9, metaScale)}; margin-top: 2px; }

  .learn-chips { display: flex; flex-wrap: wrap; gap: 7px; }
  .learn-chip {
    font-size: ${pt(8.3, metaScale)};
    font-weight: 600;
    color: ${accent};
    background: ${accentLight}22;
    border: 1px solid ${accentLight}55;
    border-radius: 20px;
    padding: 4px 11px;
  }

  /* Full-bleed dark band (matches the sidebar bookend), but the text itself is
     inset to line up under the main column above it, not centered on the whole
     page -- centering on the full width reads as misaligned once the sidebar
     makes the page asymmetric. */
  .cta-band {
    background: ${ctaBg};
    padding: 0.22in 0.55in 0.24in calc(${SIDEBAR_W} + 0.5in);
    text-align: center;
    break-inside: avoid-page;
    break-before: avoid-page;
  }
  .cta-band .cta-line {
    font-family: 'Bahnschrift SemiBold', 'Bahnschrift', Arial, sans-serif;
    font-size: ${pt(9.2, metaScale)};
    font-weight: 700;
    color: #FFFFFF;
    margin: 0 0 5px;
    line-height: 1.35;
  }
  .cta-band .cta-sub {
    font-size: ${pt(8.4, metaScale)};
    font-style: italic;
    color: ${accentLight};
    letter-spacing: 0.2px;
    line-height: 1.35;
  }
</style>
</head>
<body>

  <div class="page-grid">
    <aside class="sidebar">
      ${photo ? `<img class="headshot" src="${esc(photo)}" alt="${esc(data.header.name)}">` : ""}
      <p class="sb-name">${esc(data.header.name)}</p>
      <p class="sb-title">${titleHtml(data.header.title)}</p>

      <div class="sb-section">
        <span class="sb-label">Contact</span>
        ${sbList(data.header.contact)}
      </div>

      <div class="sb-section">
        <span class="sb-label">At a Glance</span>
        <div class="sb-stats">
          ${data.stats
            .map((s) => `<div class="sb-stat"><span class="num">${esc(s.num)}</span><span class="lbl">${esc(s.label)}</span></div>`)
            .join("\n          ")}
        </div>
      </div>

      ${
        showSkills
          ? `<div class="sb-section">
        <span class="sb-label">Technical Skills</span>
        ${renderSidebarSkills(data.skills)}
      </div>`
          : ""
      }

      ${
        showEducation
          ? `<div class="sb-section">
        <span class="sb-label">Education</span>
        <div class="sb-edu-school">${esc(data.education.school)}</div>
        <div class="sb-edu-date">${esc(data.education.date)}</div>
        <div class="sb-edu-detail">${esc(data.education.detail)}</div>
      </div>

      <div class="sb-section">
        <span class="sb-label">Certifications</span>
        ${sbList(data.certifications)}
      </div>

      <div class="sb-section">
        <span class="sb-label">Languages</span>
        ${sbList(data.languages)}
      </div>`
          : ""
      }

      <div class="sb-section">
        <span class="sb-label">Also Skilled In</span>
        <div class="sb-tags">
          ${renderSidebarTags(capabilityTags)}
        </div>
      </div>
    </aside>

    <main class="main-col">
      ${mainSections}
    </main>
  </div>

  <div class="cta-band">
    <p class="cta-line">${richText(data.cta.line)}</p>
    <p class="cta-sub">${richText(data.cta.sub)}</p>
  </div>

</body>
</html>
`;
}

module.exports = { render, id: "sidebar", name: "Sidebar Profile" };
