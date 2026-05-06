# Workflow Automation Studio

Static GitHub Pages portfolio demo for Ben Ginsberg's AI Legal Analyst application.

Positioning line: "From ambiguous operations request to governed, tested automation prototype."

The demo uses fictional neutral workflow data only. It includes no Goodwin branding, no client names, no confidential data, no production access, and does not provide legal advice.

## What the Demo Shows

Workflow Automation Studio presents a practical internal operations dashboard. A fictional senior stakeholder starts with an ambiguous request for workflow automation. The dashboard shows how Ben would clarify the request, map the current state, score automation opportunities, compare solution paths, track prototype delivery, document governance and data-handling controls, coordinate testing, and turn the result into reusable automation patterns.

The required modules are represented directly in the page:

- Ambiguous request intake: messy stakeholder request, clarified problem statement, affected teams, systems, and open questions.
- Workflow map: current-state steps, handoffs, manual effort, pain points, data sources, and decision points.
- Automation opportunity scoring: ranked candidates scored by impact, effort, risk, data sensitivity, maintainability, and reuse potential.
- Solution path comparison: Manual checklist / SOP, Low-code workflow, Script or API integration, and AI-assisted drafting, classification, or summarization, with a recommended path.
- Prototype delivery tracker: owner, status, deadline, test group, acceptance criteria, and next step.
- Governance and data-handling review: data sensitivity, human review gate, auditability, approval path, and escalation route.
- Testing and feedback loop: structured testing notes, observed usage, issues found, and iteration decisions.
- Reusable automation pattern library: intake forms, approval routing, status digests, document checklists, and feedback forms.

## Role Mapping

The page is designed for law firm operations, enterprise applications, legal technology, knowledge, security, risk, and partner-facing innovation hiring teams evaluating Ben for an AI Legal Analyst role.

- Stakeholder engagement: starts from a messy senior stakeholder request and turns it into a clarified problem statement.
- Requirements translation: captures affected teams, systems, open questions, decision points, and acceptance criteria.
- Automation judgment: compares manual checklist / SOP, low-code workflow, script or API integration, and AI-assisted approaches instead of defaulting to AI.
- Governance-aware execution: documents data sensitivity, human review gates, auditability, approval path, escalation route, no confidential data, no production access, and no legal advice.
- Prototype coordination: tracks owner, status, deadline, test group, acceptance criteria, and next step.
- Testing discipline: records structured testing notes, observed usage, issues found, and iteration decisions.
- Reuse mindset: converts one workflow into reusable templates and patterns that Knowledge, Technology, Security, and Risk partners can review.

## Interactions

The dashboard is plain HTML, CSS, and vanilla JavaScript. It supports filtering by stage, priority, risk level, and solution type. Selecting a row opens a detail panel with next step, risk/governance note, stakeholder or owner, escalation path, and recommended technical approach.

The metrics summarize open opportunities, estimated manual hours saved, prototypes in testing, governance reviews pending, and reusable patterns created.

## Local Preview

Open `index.html` directly in a browser, or serve the directory with any static server:

```bash
python3 -m http.server 8000
```

Then visit `http://localhost:8000`.

## Verification

Run the static acceptance check:

```bash
node verify-static.js
```

The verifier checks for the required modules, interaction hooks, role mapping language, safety guardrails, responsive CSS signals, and removal of legacy Legal Operations Control Room branding.

## GitHub Pages

This repository is GitHub Pages ready. The entry point is `index.html`, and all assets are local files in the same directory:

- `index.html`
- `styles.css`
- `app.js`
- `verify-static.js`
- `README.md`
