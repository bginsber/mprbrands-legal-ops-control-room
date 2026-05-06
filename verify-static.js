const fs = require("fs");

function read(path) {
  return fs.readFileSync(path, "utf8");
}

function assertIncludes(text, needle, label) {
  if (!text.includes(needle)) {
    throw new Error(`${label}: missing "${needle}"`);
  }
}

function assertNotIncludes(text, needle, label) {
  if (text.includes(needle)) {
    throw new Error(`${label}: should not include "${needle}"`);
  }
}

const html = read("index.html");
const css = read("styles.css");
const js = read("app.js");
const readme = read("README.md");
const artifact = `${html}\n${css}\n${js}\n${readme}`;
const pageArtifact = `${html}\n${js}`;

[
  "Workflow Automation Studio",
  "From ambiguous operations request to governed, tested automation prototype.",
  "Ambiguous request intake",
  "Workflow map",
  "Automation opportunity scoring",
  "Solution path comparison",
  "Prototype delivery tracker",
  "Governance and data-handling review",
  "Testing and feedback loop",
  "Reusable automation pattern library",
].forEach((text) => assertIncludes(artifact, text, "required modules"));

[
  "Messy stakeholder request",
  "Clarified problem statement",
  "affectedTeams",
  "systems",
  "openQuestions",
  "current-state",
  "handoffs",
  "manual effort",
  "pain points",
  "data sources",
  "decision points",
  "impact",
  "effort",
  "risk",
  "data sensitivity",
  "maintainability",
  "reuse potential",
  "Manual checklist / SOP",
  "Low-code workflow",
  "Script or API integration",
  "AI-assisted drafting, classification, or summarization",
  "recommended path",
  "acceptance criteria",
  "human review gate",
  "auditability",
  "approval path",
  "escalation route",
  "structured testing notes",
  "observed usage",
  "issues found",
  "iteration decisions",
].forEach((text) => assertIncludes(artifact, text, "requirement evidence"));

[
  "filterStage",
  "filterPriority",
  "filterRisk",
  "filterSolution",
  "detailPanel",
].forEach((text) => assertIncludes(html, text, "interactive controls"));

[
  "open opportunities",
  "manual hours saved",
  "prototypes in testing",
  "governance reviews pending",
  "reusable patterns created",
  "renderDetail",
  "recommendedTechnicalApproach",
  "governanceNote",
  "escalationPath",
].forEach((text) => assertIncludes(artifact, text, "metrics and detail panel"));

[
  "Technology",
  "Knowledge",
  "Security",
  "Risk",
  "fictional neutral workflow data",
  "does not provide legal advice",
  "no confidential data",
  "no production access",
  "AI Legal Analyst",
  "GitHub Pages",
].forEach((text) => assertIncludes(artifact, text, "role and safety positioning"));

[
  "@media",
  "grid-template-columns",
  "position: sticky",
  "minmax",
].forEach((text) => assertIncludes(css, text, "responsive CSS"));

[
  "Goodwin",
  "The Good Feet Store",
  "Dr.'s Own",
  "ING Source",
  "Stretch*d",
  "Compression Health",
  "Legal Operations Control Room",
  "Legal Operations Paralegal",
].forEach((text) => assertNotIncludes(pageArtifact, text, "forbidden page content"));

console.log("Workflow Automation Studio static checks passed.");
