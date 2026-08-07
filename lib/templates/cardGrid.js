// "Compact Card Grid" template: a dense, tech/dashboard-style layout -- every unit
// (header, stats, skills, each job, each project, education) is its own bordered,
// rounded tile with a colored top accent strip, instead of a timeline or flowing text.
// No dark bands, no full-bleed bookends -- everything stays inside contained cards,
// so this template sidesteps the "band vs. content column" alignment problems the
// other layouts had to solve (see resume project memory) by construction.

const { esc, richText, titleHtml, joinWithDot } = require("../html-utils");

const SECTION_TITLES = {
  summary: "Summary",
  skills: "Technical Skills",
  experience: "Professional Experience",
  education: "Education & Certifications",
  projects: "Notable Projects",
  learning: "Advanced Learning & Focus",
};

function renderExperience(experience) {
  return experience
    .map((role) => {
      const tag = role.tag ? `<span class="role-tag">${esc(role.tag)}</span>` : "";
      const bullets = role.bullets.map((b) => `<li>${richText(b)}</li>`).join("\n        ");
      return `<div class="card role-card">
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

function renderSkills(skills) {
  return skills
    .map(
      (s) => `<div class="card skill-card">
        <span class="cat">${esc(s.category)}</span>
        <span class="val">${esc(s.items)}</span>
      </div>`
    )
    .join("\n      ");
}

function renderProjects(projects) {
  return projects
    .map(
      (p) =>
        `<div class="card proj-card"><span class="proj-name">${esc(
          p.name
        )}</span><span class="proj-desc">${esc(p.desc)}</span></div>`
    )
    .join("\n      ");
}

function renderSection(key, data) {
  if (!data.sectionVisibility[key]) return "";
  switch (key) {
    case "summary":
      return `<section>
    <div class="head-lock">
    <h2>${SECTION_TITLES.summary}</h2>
    <div class="card">
      <p class="summary">${richText(data.summary)}</p>
    </div>
    </div>
  </section>`;
    case "skills":
      return `<section>
    <div class="head-lock">
    <h2>${SECTION_TITLES.skills}</h2>
    <div class="grid-2">
      ${renderSkills(data.skills)}
    </div>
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
    case "education":
      return `<section>
    <div class="head-lock">
    <h2>${SECTION_TITLES.education}</h2>
    <div class="card">
      <div class="edu-item">
        <span class="edu-school">${esc(data.education.school)}</span>
        <span class="edu-date">${esc(data.education.date)}</span>
      </div>
      <div class="edu-detail">${esc(data.education.detail)}</div>
    </div>
    </div>

    <div class="grid-2" style="margin-top:10px;">
      <div class="card">
        <span class="mini-label">Certifications</span>
        <div class="mini-list">${joinWithDot(data.certifications)}</div>
      </div>
      <div class="card">
        <span class="mini-label">Languages</span>
        <div class="mini-list">${joinWithDot(data.languages)}</div>
      </div>
    </div>
  </section>`;
    case "projects":
      return `<section>
    <div class="head-lock">
    <h2>${SECTION_TITLES.projects}</h2>
    <div class="grid-2">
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
  const ctaBg = data.theme?.ctaBg || ink;
  const pageBg = data.theme?.pageBg || "#FDFCFA";
  const text = data.theme?.text || "#33393E";
  const textMuted = data.theme?.textMuted || "#5B6670";
  const border = data.theme?.border || "#E7E2D5";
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
    line-height: 1.32;
    background: ${pageBg};
  }
  .content { padding: 0.5in 0.6in 0.4in; }

  .card {
    border: 1px solid ${border};
    border-top: 3px solid ${accent};
    border-radius: 8px;
    background: ${pageBg};
    padding: 12px 14px;
    break-inside: avoid;
  }

  .header-card { position: relative; padding-right: ${photo ? "0.95in" : "14px"}; margin-bottom: 12px; }
  .headshot {
    position: absolute;
    top: 12px; right: 14px;
    width: 58px; height: 58px;
    border-radius: 50%;
    object-fit: cover;
    border: 1px solid ${accent};
  }
  .name {
    font-family: 'Bahnschrift SemiBold', 'Bahnschrift', Arial, sans-serif;
    font-size: ${pt(23, nameScale)};
    font-weight: 700;
    letter-spacing: 0.3px;
    color: ${ink};
    margin: 0;
  }
  .title {
    font-family: 'Bahnschrift', Arial, sans-serif;
    font-size: ${pt(11.2, titleScale)};
    font-weight: 600;
    color: ${accent};
    margin: 4px 0 9px;
    letter-spacing: 0.2px;
  }
  .title .amp { color: ${ink}; font-style: italic; font-weight: 400; }
  .title .dot { color: ${border}; font-weight: 400; margin: 0 2px; }
  .contact { font-size: ${pt(8.8, metaScale)}; color: ${textMuted}; margin: 0 0 9px; }
  .contact .nowrap { white-space: nowrap; }
  .contact span.sep { color: ${border}; margin: 0 8px; }

  .capability-tags { display: flex; flex-wrap: wrap; gap: 6px; }
  .capability-tags span {
    font-size: ${pt(7.6, metaScale)};
    font-weight: 700;
    letter-spacing: 0.3px;
    text-transform: uppercase;
    color: ${accent};
    background: ${accentLight}1F;
    border: 1px solid ${accentLight}55;
    border-radius: 20px;
    padding: 3px 9px;
  }

  .stats-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 8px; margin-bottom: 16px; }
  .stat-card { text-align: center; padding: 10px 6px; }
  .stat-card .num { display: block; font-family: 'Bahnschrift SemiBold', Arial, sans-serif; font-size: ${pt(17, headingScale)}; font-weight: 700; color: ${accent}; line-height: 1.1; }
  .stat-card .lbl { display: block; font-size: ${pt(7.5, metaScale)}; color: ${textMuted}; text-transform: uppercase; letter-spacing: 0.4px; margin-top: 3px; }

  h2 {
    display: flex;
    align-items: center;
    gap: 8px;
    font-family: 'Bahnschrift SemiBold', 'Bahnschrift', Arial, sans-serif;
    font-size: ${pt(11.4, headingScale)};
    color: ${ink};
    text-transform: uppercase;
    letter-spacing: 1.1px;
    font-weight: 700;
    margin: 0 0 9px;
    break-after: avoid;
  }
  h2::before {
    content: "";
    width: 8px; height: 8px;
    border-radius: 2px;
    background: ${accent};
    flex: none;
  }
  section { margin-bottom: 15px; }
  section:last-child { margin-bottom: 0; }
  .head-lock { break-inside: avoid-page; }

  .summary { margin: 0; text-align: justify; color: ${text}; }

  .grid-2 { display: grid; grid-template-columns: 1fr 1fr; gap: 9px; }

  .skill-card .cat {
    font-weight: 700; color: ${accent}; font-size: ${pt(9, metaScale)};
    text-transform: uppercase; letter-spacing: 0.3px;
    display: block; margin-bottom: 3px;
  }
  .skill-card .val { color: ${text}; font-size: ${pt(9.3, bodyScale)}; line-height: 1.32; }

  .role-card { margin-bottom: 10px; }
  .role-card:last-child { margin-bottom: 0; }
  .role-top { display: flex; justify-content: space-between; align-items: baseline; flex-wrap: wrap; column-gap: 12px; }
  .role-title { font-weight: 700; font-size: ${pt(10.5, itemTitleScale)}; color: ${ink}; flex: 1 1 auto; }
  .role-org { font-weight: 600; color: ${accent}; }
  .role-date {
    font-size: ${pt(8.6, metaScale)}; color: ${textMuted}; white-space: nowrap; font-weight: 700;
    text-transform: uppercase; letter-spacing: 0.3px; flex-shrink: 0; margin-left: auto;
  }
  .role-tag {
    display: inline-block;
    font-size: ${pt(6.9, metaScale)};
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
  ul.bullets li { margin-bottom: 3px; font-size: ${pt(9.5, bodyScale)}; }
  ul.bullets li:last-child { margin-bottom: 0; }
  ul.bullets li::marker { color: ${accent}; }
  ul.bullets li a { color: ${accent}; font-weight: 600; text-decoration: underline; }

  .edu-item { display: flex; justify-content: space-between; align-items: baseline; }
  .edu-school { font-weight: 700; color: ${ink}; font-size: ${pt(9.8, itemTitleScale)}; }
  .edu-detail { color: ${text}; font-size: ${pt(9.3, bodyScale)}; margin-top: 3px; }
  .edu-date { font-size: ${pt(8.6, metaScale)}; color: ${textMuted}; font-weight: 700; white-space: nowrap; }

  .mini-label { display: block; font-weight: 700; color: ${accent}; text-transform: uppercase; font-size: ${pt(8.4, metaScale)}; letter-spacing: 0.5px; margin-bottom: 5px; }
  .mini-list { font-size: ${pt(9, bodyScale)}; color: ${text}; line-height: 1.4; }

  .proj-card { display: flex; flex-direction: column; gap: 2px; }
  .proj-name { font-weight: 700; color: ${ink}; font-size: ${pt(9.7, itemTitleScale)}; }
  .proj-desc { color: ${textMuted}; font-size: ${pt(8.8, metaScale)}; }

  .learn-chips { display: flex; flex-wrap: wrap; gap: 7px; }
  .learn-chip {
    font-size: ${pt(8.2, metaScale)};
    font-weight: 600;
    color: ${accent};
    background: ${accentLight}22;
    border: 1px solid ${accentLight}55;
    border-radius: 20px;
    padding: 4px 11px;
  }

  .cta-card {
    margin: 4px 0.6in 0;
    background: ${ctaBg};
    border-radius: 10px;
    padding: 0.2in 0.3in;
    text-align: center;
    break-inside: avoid-page;
    break-before: avoid-page;
  }
  .cta-card .cta-line {
    font-family: 'Bahnschrift SemiBold', 'Bahnschrift', Arial, sans-serif;
    font-size: ${pt(9, metaScale)};
    font-weight: 700;
    color: #FFFFFF;
    margin: 0 0 4px;
    line-height: 1.35;
  }
  .cta-card .cta-sub {
    font-size: ${pt(8.3, metaScale)};
    font-style: italic;
    color: ${accentLight};
    letter-spacing: 0.2px;
    line-height: 1.35;
  }
</style>
</head>
<body>

  <div class="content">

  <div class="card header-card">
    ${photo ? `<img class="headshot" src="${esc(photo)}" alt="${esc(data.header.name)}">` : ""}
    <p class="name">${esc(data.header.name)}</p>
    <p class="title">${titleHtml(data.header.title)}</p>
    <p class="contact">
      ${data.header.contact.map((c) => `<span class="nowrap">${esc(c)}</span>`).join('<span class="sep">&bull;</span>')}
    </p>
    <div class="capability-tags">
      ${capabilityTags.map((c) => `<span>${esc(c)}</span>`).join("\n      ")}
    </div>
  </div>

  <div class="stats-grid">
    ${data.stats
      .map((s) => `<div class="card stat-card"><span class="num">${esc(s.num)}</span><span class="lbl">${esc(s.label)}</span></div>`)
      .join("\n    ")}
  </div>

  ${sections}

  </div>

  <div class="cta-card">
    <p class="cta-line">${richText(data.cta.line)}</p>
    <p class="cta-sub">${richText(data.cta.sub)}</p>
  </div>

</body>
</html>
`;
}

module.exports = { render, id: "card-grid", name: "Compact Card Grid" };
