const fs = require("fs");

function read(path) {
  return fs.readFileSync(path, "utf8");
}

function assertIncludes(text, needle, label) {
  if (!text.includes(needle)) {
    throw new Error(`${label}: missing "${needle}"`);
  }
}

const html = read("index.html");
const css = read("styles.css");
const js = read("app.js");
const readme = read("README.md");
const artifact = `${html}\n${js}`;

[
  "Legal Operations Control Room",
  "Legal request intake queue",
  "Matter/task tracker",
  "Contract renewals",
  "Franchise/regulatory calendar",
  "IP/trademark deadline tracker",
  "Litigation/legal hold tracker",
  "Outside counsel spend tracker",
  "Repeat request patterns",
  "What this demonstrates",
  "The Good Feet Store",
  "Dr.'s Own",
  "ING Source",
  "Stretch*d",
  "Compression Health",
].forEach((text) => assertIncludes(artifact, text, "dashboard artifact"));

[
  "filterWorkstream",
  "filterUrgency",
  "showClosed",
  "detailPanel",
].forEach((text) => assertIncludes(html, text, "index.html controls"));

[
  "const items",
  "renderItems",
  "renderMetrics",
  "renderDetail",
  "workstream",
  "urgency",
  "Outside counsel",
].forEach((text) => assertIncludes(js, text, "app.js behavior"));

[
  "@media",
  "grid-template-columns",
  "status",
  "priority",
].forEach((text) => assertIncludes(css, text, "styles.css responsiveness"));

[
  "GitHub Pages",
  "Legal Operations Paralegal",
  "intake",
  "deadline",
  "outside counsel",
].forEach((text) => assertIncludes(readme, text, "README.md"));

console.log("Static portfolio checks passed.");
