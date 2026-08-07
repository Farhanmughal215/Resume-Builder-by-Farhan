// "Minimalist ATS-Clean" template: no colored bands, no pill badges -- the quiet,
// conservative counterpart to Modern Band / Sidebar Profile. One restrained signature
// touch (a serif name + a single thin accent rule under the header) instead of bold
// color blocks, so it still reads as a deliberate choice rather than a bare default.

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

function renderSkills(skills) {
  return skills
    .map(
      (s) => `<div class="skill-row"><span class="skill-cat">${esc(s.category)}:</span> <span class="skill-val">${esc(
        s.items
      )}</span></div>`
    )
    .join("\n      ");
}

function renderProjects(projects) {
  return projects
    .map(
      (p) =>
        `<div class="proj"><span class="proj-name">${esc(p.name)}</span> <span class="proj-desc">&mdash; ${esc(
          p.desc
        )}</span></div>`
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
    <p class="summary">${richText(data.summary)}</p>
    </div>
  </section>`;
    case "skills":
      return `<section>
    <div class="head-lock">
    <h2>${SECTION_TITLES.skills}</h2>
    <div class="skills-list">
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
    <div class="edu-item">
      <span class="edu-school">${esc(data.education.school)}</span>
      <span class="edu-date">${esc(data.education.date)}</span>
    </div>
    <div class="edu-detail" style="margin-top:3px;">${esc(data.education.detail)}</div>
    </div>

    <div class="footer-two-col">
      <div class="body-text">
        <span class="label">Certifications:</span>
        ${joinWithDot(data.certifications)}
      </div>
      <div class="body-text">
        <span class="label">Languages:</span>
        ${joinWithDot(data.languages)}
      </div>
    </div>
  </section>`;
    case "projects":
      return `<section>
    <div class="head-lock">
    <h2>${SECTION_TITLES.projects}</h2>
    <div class="projects-list">
      ${renderProjects(data.projects)}
    </div>
    </div>
  </section>`;
    case "learning":
      return `<section>
    <div class="head-lock">
    <h2>${SECTION_TITLES.learning}</h2>
    <p class="learn-line">${joinWithDot(data.learningChips)}</p>
    </div>
  </section>`;
    default:
      return "";
  }
}

function render(data) {
  const accent = data.theme?.accent || "#146C6A";
  const ink = data.theme?.ink || "#17222B";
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

  const capabilityLine = joinWithDot([...data.header.chipsSecondary, ...data.header.chipsAdditional]);
  const statLine = data.stats.map((s) => `${esc(s.num)} ${esc(s.label)}`).join(" &middot; ");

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
    line-height: 1.35;
    background: ${pageBg};
  }
  .content { padding: 0.55in 0.7in 0.4in; }

  .header-block { position: relative; padding-right: ${photo ? "1in" : "0"}; }
  .headshot {
    position: absolute;
    top: 2px; right: 0;
    width: 62px; height: 62px;
    border-radius: 50%;
    object-fit: cover;
    border: 1px solid ${accent};
  }
  .name {
    font-family: 'Georgia', 'Cambria', 'Times New Roman', serif;
    font-size: ${pt(27, nameScale)};
    font-weight: 700;
    letter-spacing: 0.2px;
    color: ${ink};
    margin: 0;
  }
  .title {
    font-family: 'Calibri', Arial, sans-serif;
    font-size: ${pt(11, titleScale)};
    font-weight: 600;
    color: ${accent};
    margin: 5px 0 10px;
    letter-spacing: 0.4px;
  }
  .title .amp { color: ${textMuted}; font-style: italic; font-weight: 400; }
  .title .dot { color: ${border}; font-weight: 400; margin: 0 2px; }
  .contact { font-size: ${pt(8.9, metaScale)}; color: ${textMuted}; margin: 0 0 8px; }
  .contact .nowrap { white-space: nowrap; }
  .contact span.sep { color: ${border}; margin: 0 8px; }
  .capability-line { font-size: ${pt(8.5, metaScale)}; color: ${textMuted}; letter-spacing: 0.2px; margin: 0; }

  .header-rule { height: 1.6px; background: ${accent}; margin: 16px 0 0; border-radius: 1px; }

  .stats-line {
    text-align: center;
    font-size: ${pt(8.8, metaScale)};
    font-weight: 600;
    letter-spacing: 0.3px;
    color: ${textMuted};
    text-transform: uppercase;
    border-top: 1px solid ${border};
    border-bottom: 1px solid ${border};
    padding: 10px 0;
    margin: 16px 0 20px;
  }

  h2 {
    font-family: 'Calibri', Arial, sans-serif;
    font-size: ${pt(11.6, headingScale)};
    color: ${ink};
    text-transform: uppercase;
    letter-spacing: 1.6px;
    font-weight: 600;
    margin: 0 0 10px;
    padding-bottom: 5px;
    border-bottom: 1px solid ${border};
    break-after: avoid;
  }
  section { margin-bottom: 16px; }
  section:last-child { margin-bottom: 0; }
  .head-lock { break-inside: avoid-page; }

  .summary { margin: 0; text-align: justify; color: ${text}; }

  .skills-list { display: flex; flex-direction: column; gap: 5px; }
  .skill-row { font-size: ${pt(9.6, bodyScale)}; line-height: 1.4; }
  .skill-cat { font-weight: 700; color: ${ink}; }
  .skill-val { color: ${text}; }

  .role {
    margin-bottom: 14px;
    break-inside: avoid;
  }
  .role:last-child { margin-bottom: 0; }
  .role-top { display: flex; justify-content: space-between; align-items: baseline; flex-wrap: wrap; column-gap: 14px; }
  .role-title { font-weight: 700; font-size: ${pt(10.7, itemTitleScale)}; color: ${ink}; flex: 1 1 auto; }
  .role-org { font-weight: 400; font-style: italic; color: ${textMuted}; }
  .role-date {
    font-size: ${pt(8.9, metaScale)}; color: ${textMuted}; white-space: nowrap; font-weight: 600;
    letter-spacing: 0.3px; flex-shrink: 0; margin-left: auto;
  }
  .role-tag {
    display: inline-block;
    font-size: ${pt(7.2, metaScale)};
    font-weight: 600;
    letter-spacing: 0.3px;
    color: ${textMuted};
    border: 1px solid ${border};
    border-radius: 3px;
    padding: 1px 6px;
    margin-left: 5px;
    vertical-align: middle;
  }
  ul.bullets { margin: 5px 0 0; padding-left: 16px; }
  ul.bullets li { margin-bottom: 3px; font-size: ${pt(9.7, bodyScale)}; }
  ul.bullets li:last-child { margin-bottom: 0; }
  ul.bullets li::marker { color: ${textMuted}; }
  ul.bullets li a { color: ${ink}; font-weight: 600; text-decoration: underline; }

  .edu-item { display: flex; justify-content: space-between; align-items: baseline; }
  .edu-school { font-weight: 700; color: ${ink}; }
  .edu-detail { color: ${text}; font-size: ${pt(9.8, bodyScale)}; }
  .edu-date { font-size: ${pt(8.9, metaScale)}; color: ${textMuted}; font-weight: 600; white-space: nowrap; }

  .footer-two-col { display: grid; grid-template-columns: 1fr 1fr; column-gap: 30px; margin-top: 14px; }
  .footer-two-col .label { font-weight: 700; color: ${ink}; font-size: ${pt(9, metaScale)}; display: block; margin-bottom: 4px; }
  .footer-two-col .body-text { font-size: ${pt(9.7, bodyScale)}; color: ${text}; }

  .projects-list { display: flex; flex-direction: column; gap: 6px; }
  .proj { font-size: ${pt(9.8, bodyScale)}; line-height: 1.4; }
  .proj-name { font-weight: 700; color: ${ink}; }
  .proj-desc { color: ${textMuted}; }

  .learn-line { margin: 0; font-size: ${pt(9.2, bodyScale)}; color: ${text}; }
</style>
</head>
<body>

  <div class="content">

  <div class="header-block">
    ${photo ? `<img class="headshot" src="${esc(photo)}" alt="${esc(data.header.name)}">` : ""}
    <p class="name">${esc(data.header.name)}</p>
    <p class="title">${titleHtml(data.header.title)}</p>
    <p class="contact">
      ${data.header.contact.map((c) => `<span class="nowrap">${esc(c)}</span>`).join('<span class="sep">&bull;</span>')}
    </p>
    <p class="capability-line">${capabilityLine}</p>
  </div>

  <div class="header-rule"></div>

  <div class="stats-line">${statLine}</div>

  ${sections}

  </div>

</body>
</html>
`;
}

module.exports = { render, id: "minimal", name: "Minimalist ATS-Clean" };
