// "Modern Band" template: dark full-width header band, single column body,
// timeline-style experience. The original resume design -- kept as the default.

const { esc, richText, titleHtml, joinWithSep, joinWithDot, joinWithStyledDot } = require("../html-utils");

function renderChips(items, cls = "chip") {
  return items.map((c) => `<span class="${cls}">${esc(c)}</span>`).join("\n      ");
}

function renderStats(stats) {
  return stats
    .map(
      (s) =>
        `<div class="stat"><span class="num">${esc(s.num)}</span><span class="lbl">${esc(
          s.label
        )}</span></div>`
    )
    .join("\n    ");
}

function renderSkills(skills) {
  const rows = skills
    .map(
      (s) =>
        `<div class="skill-card">
        <span class="cat">${esc(s.category)}</span>
        <span class="val">${esc(s.items)}</span>
      </div>`
    )
    .join("\n      ");
  return `<div class="skills-cards">\n      ${rows}\n    </div>`;
}

function renderExperience(experience) {
  return experience
    .map((role, i) => {
      const tag = role.tag
        ? `<span class="role-tag">${esc(role.tag)}</span>`
        : "";
      const bullets = role.bullets
        .map((b) => `<li>${richText(b)}</li>`)
        .join("\n        ");
      const inner = `<div class="role">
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
      // wrap the first role together with the section heading via .head-lock at call site
      return inner;
    })
    .join("\n\n    ");
}

function renderProjects(projects) {
  return projects
    .map(
      (p) =>
        `<div class="proj"><span class="proj-name">${esc(
          p.name
        )}</span><span class="proj-desc">${esc(p.desc)}</span></div>`
    )
    .join("\n      ");
}

const SECTION_TITLES = {
  summary: "Summary",
  skills: "Technical Skills",
  experience: "Professional Experience",
  education: "Education &amp; Certifications",
  projects: "Notable Projects",
  learning: "Advanced Learning &amp; Focus",
};

function renderSection(key, data) {
  if (!data.sectionVisibility[key]) return "";
  switch (key) {
    case "summary":
      return `<section>
    <div class="head-lock">
    <h2>${SECTION_TITLES.summary}</h2>
    <p class="summary">${richText(data.summary)}</p>
    </div>
  </section>`;
    case "skills": {
      const first2 = data.skills.slice(0, 2);
      const rest = data.skills.slice(2);
      return `<section>
    <div class="head-lock">
    <h2>${SECTION_TITLES.skills}</h2>
    ${renderSkills(first2)}
    </div>
    ${rest.length ? `<div class="skills-cards" style="margin-top:10px;">\n      ${rest
        .map(
          (s) =>
            `<div class="skill-card">
        <span class="cat">${esc(s.category)}</span>
        <span class="val">${esc(s.items)}</span>
      </div>`
        )
        .join("\n      ")}\n    </div>` : ""}
  </section>`;
    }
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
    case "education":
      return `<section>
    <div class="head-lock">
    <h2>${SECTION_TITLES.education}</h2>
    <div class="edu-item">
      <span class="edu-school">${esc(data.education.school)}</span>
      <span class="edu-date">${esc(data.education.date)}</span>
    </div>
    <div class="edu-detail" style="margin-top:3px;">${esc(data.education.detail)}</div>
    </div>

    <div class="footer-two-col">
      <div class="body-text">
        <span class="label">Certifications</span>
        ${joinWithDot(data.certifications)}
      </div>
      <div class="body-text">
        <span class="label">Languages</span>
        ${joinWithDot(data.languages)}
      </div>
    </div>
  </section>`;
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
      ${renderChips(data.learningChips, "learn-chip")}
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

  const sections = data.sectionOrder
    .map((key) => renderSection(key, data))
    .filter(Boolean)
    .join("\n\n  ");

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
    background: ${pageBg};
  }
  .content { padding: 0 0.65in; }

  .band {
    background: ${heroBg};
    margin: 0 0 18px;
    padding: 0.3in 0.65in 0.22in;
    position: relative;
  }
  .headshot {
    position: absolute;
    top: 0.3in;
    right: 0.3in;
    width: 66px;
    height: 66px;
    border-radius: 50%;
    object-fit: cover;
    border: 1px solid ${accentLight};
  }
  .name {
    font-family: 'Bahnschrift SemiBold', 'Bahnschrift', Arial, sans-serif;
    font-size: ${pt(26, nameScale)};
    font-weight: 700;
    letter-spacing: 0.6px;
    color: #FFFFFF;
    margin: 0;
  }
  .title {
    font-family: 'Bahnschrift', Arial, sans-serif;
    font-size: ${pt(12.8, titleScale)};
    font-weight: 600;
    color: ${accentLight};
    margin: 5px 0 12px;
    letter-spacing: 0.3px;
  }
  .title .amp { color: #FFFFFF; font-style: italic; font-weight: 400; }
  .title .dot { color: #4A5A63; font-weight: 400; margin: 0 2px; }
  .contact { font-size: ${pt(9.2, metaScale)}; color: #B7C0C6; margin: 0 0 16px; }
  .contact .nowrap { white-space: nowrap; }
  .contact span.sep { color: #445059; margin: 0 9px; }

  .expertise { display: flex; flex-wrap: wrap; gap: 8px; }
  .chip {
    border: 1px solid ${chipBorder};
    background: ${chipBg};
    color: ${accentLight};
    font-size: ${pt(8.3, metaScale)};
    font-weight: 700;
    letter-spacing: 0.4px;
    text-transform: uppercase;
    padding: 5px 12px;
    border-radius: 20px;
  }
  .expertise-secondary {
    margin-top: 9px;
    font-size: ${pt(8.3, metaScale)};
    color: #7C8A93;
    letter-spacing: 0.2px;
  }
  .expertise-secondary .sep { color: #3C4A54; margin: 0 7px; }

  .stats {
    display: flex;
    border-top: 1px solid ${border};
    border-bottom: 1px solid ${border};
    padding: 14px 0;
    margin-bottom: 20px;
  }
  .stat { flex: 1; text-align: center; border-left: 1px solid ${border}; }
  .stat:first-child { border-left: none; }
  .stat .num { font-family: 'Bahnschrift SemiBold', Arial, sans-serif; font-size: ${pt(18, headingScale)}; font-weight: 700; color: ${accent}; display: block; line-height: 1.15; }
  .stat .lbl { font-size: ${pt(8.3, metaScale)}; color: ${textMuted}; text-transform: uppercase; letter-spacing: 0.5px; }

  h2 {
    font-family: 'Bahnschrift SemiBold', 'Bahnschrift', Arial, sans-serif;
    font-size: ${pt(12.6, headingScale)};
    color: ${ink};
    text-transform: uppercase;
    letter-spacing: 1.3px;
    font-weight: 700;
    margin: 0 0 10px;
    break-after: avoid;
  }
  h2::after {
    content: "";
    display: block;
    width: 38px;
    height: 3px;
    background: ${accent};
    margin-top: 6px;
    border-radius: 2px;
  }
  section { margin-bottom: 17px; }
  section:last-child { margin-bottom: 0; }
  .head-lock { break-inside: avoid-page; }

  .summary { margin: 0; text-align: justify; color: ${text}; }

  .skills-cards { display: grid; grid-template-columns: 1fr 1fr; gap: 8px 16px; }
  .skill-card {
    border: 1px solid ${border};
    border-left: 3px solid ${accent};
    border-radius: 3px;
    padding: 7px 11px;
    break-inside: avoid;
  }
  .skill-card .cat {
    font-weight: 700; color: ${accent}; font-size: ${pt(9.5, metaScale)};
    text-transform: uppercase; letter-spacing: 0.4px;
    display: block; margin-bottom: 3px;
  }
  .skill-card .val { color: ${text}; font-size: ${pt(9.6, bodyScale)}; line-height: 1.3; }

  .role {
    padding-left: 16px;
    border-left: 2.8px solid ${accentLight}55;
    margin-bottom: 16px;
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
  .role-top { display: flex; justify-content: space-between; align-items: baseline; flex-wrap: wrap; column-gap: 14px; }
  .role-title { font-weight: 700; font-size: ${pt(11, itemTitleScale)}; color: ${ink}; flex: 1 1 auto; }
  .role-org { font-weight: 600; color: ${accent}; }
  .role-date {
    font-size: ${pt(9, metaScale)}; color: ${textMuted}; white-space: nowrap; font-weight: 700;
    text-transform: uppercase; letter-spacing: 0.4px; flex-shrink: 0; margin-left: auto;
  }
  .role-tag {
    display: inline-block;
    font-size: ${pt(7.2, metaScale)};
    font-weight: 700;
    text-transform: uppercase;
    letter-spacing: 0.4px;
    color: ${accent};
    background: ${accentLight}22;
    border: 1px solid ${accentLight}55;
    border-radius: 3px;
    padding: 1px 6px;
    margin-left: 5px;
    vertical-align: middle;
  }
  ul.bullets { margin: 6px 0 0; padding-left: 17px; }
  ul.bullets li { margin-bottom: 4px; }
  ul.bullets li:last-child { margin-bottom: 0; }
  ul.bullets li::marker { color: ${accent}; }
  ul.bullets li a { color: ${accent}; font-weight: 600; text-decoration: underline; }

  .edu-item { display: flex; justify-content: space-between; align-items: baseline; }
  .edu-school { font-weight: 700; color: ${ink}; }
  .edu-detail { color: ${text}; font-size: ${pt(10, bodyScale)}; }
  .edu-date { font-size: ${pt(9, metaScale)}; color: ${textMuted}; font-weight: 700; white-space: nowrap; text-transform: uppercase; letter-spacing: 0.4px; }

  .footer-two-col { display: grid; grid-template-columns: 1fr 1fr; column-gap: 30px; margin-top: 16px; }
  .footer-two-col .label { font-weight: 700; color: ${accent}; text-transform: uppercase; font-size: ${pt(9, metaScale)}; letter-spacing: 0.6px; display: block; margin-bottom: 5px; }
  .footer-two-col .body-text { font-size: ${pt(9.9, bodyScale)}; color: ${text}; }

  .projects-grid { display: grid; grid-template-columns: 1fr 1fr; row-gap: 11px; column-gap: 22px; }
  .proj {
    border-left: 2.8px solid ${accentLight}55;
    padding-left: 12px;
    break-inside: avoid;
  }
  .proj-name { display: block; font-weight: 700; color: ${ink}; font-size: ${pt(10.3, itemTitleScale)}; }
  .proj-desc { display: block; color: ${textMuted}; font-size: ${pt(9.4, metaScale)}; margin-top: 2px; }

  .learn-chips { display: flex; flex-wrap: wrap; gap: 7px; }
  .learn-chip {
    font-size: ${pt(8.6, metaScale)};
    font-weight: 600;
    color: ${accent};
    background: ${accentLight}22;
    border: 1px solid ${accentLight}55;
    border-radius: 20px;
    padding: 4px 11px;
  }

  .cta-band {
    background: ${ctaBg};
    margin: 50px 0 0;
    padding: 0.15in 0.65in;
    text-align: center;
    break-inside: avoid-page;
    break-before: avoid-page;
  }
  .cta-band .cta-line {
    font-family: 'Bahnschrift SemiBold', 'Bahnschrift', Arial, sans-serif;
    font-size: ${pt(9, metaScale)};
    font-weight: 700;
    color: #FFFFFF;
    margin: 0 0 3px;
    white-space: nowrap;
  }
  .cta-band .cta-sub {
    font-size: ${pt(8.4, metaScale)};
    font-style: italic;
    color: ${accentLight};
    letter-spacing: 0.2px;
    white-space: nowrap;
  }
</style>
</head>
<body>

  <div class="band">
    ${photo ? `<img class="headshot" src="${esc(photo)}" alt="${esc(data.header.name)}">` : ""}
    <p class="name">${esc(data.header.name)}</p>
    <p class="title">${titleHtml(data.header.title)}</p>
    <p class="contact">
      ${joinWithSep(data.header.contact)}
    </p>
    <div class="expertise">
      ${renderChips(data.header.chipsSecondary)}
    </div>
    <p class="expertise-secondary">${joinWithStyledDot(data.header.chipsAdditional)}</p>
  </div>

  <div class="content">

  <div class="stats">
    ${renderStats(data.stats)}
  </div>

  ${sections}

  </div>

  <div class="cta-band">
    <p class="cta-line">${richText(data.cta.line)}</p>
    <p class="cta-sub">${richText(data.cta.sub)}</p>
  </div>

</body>
</html>
`;
}

module.exports = { render, id: "modern-band", name: "Modern Band" };
