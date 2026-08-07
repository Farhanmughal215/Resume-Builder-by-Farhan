const modernBand = require("./modernBand");
const sidebar = require("./sidebar");
const minimal = require("./minimal");
const cardGrid = require("./cardGrid");

const TEMPLATES = {
  [modernBand.id]: modernBand,
  [sidebar.id]: sidebar,
  [minimal.id]: minimal,
  [cardGrid.id]: cardGrid,
};

const DEFAULT_TEMPLATE_ID = modernBand.id;

function renderResume(data) {
  const template = TEMPLATES[data.templateId] || TEMPLATES[DEFAULT_TEMPLATE_ID];
  return template.render(data);
}

module.exports = { renderResume, TEMPLATES, DEFAULT_TEMPLATE_ID };
