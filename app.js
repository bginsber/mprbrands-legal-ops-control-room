const modules = [
  {
    title: "Ambiguous request intake",
    description: "Messy stakeholder request converted into clarified scope, systems, and open questions.",
    items: [
      {
        id: "intake-request",
        stage: "Intake",
        priority: "High",
        riskLevel: "Medium",
        solutionType: "Manual checklist / SOP",
        title: "Messy stakeholder request",
        summary: "A senior operations sponsor asks for 'something AI that watches shared inboxes, answers routine status questions, drafts reminder emails, and stops people from missing approvals.'",
        stakeholder: "Senior operations sponsor",
        owner: "Ben Ginsberg",
        nextStep: "Run a 30-minute clarification session and separate request routing, status reporting, drafting support, and approval reminders into discrete workflow needs.",
        governanceNote: "Discovery uses fictional examples and sanitized field names only; the demo does not provide legal advice or process confidential data.",
        escalationPath: "Escalate any request involving privileged content, client data, retention obligations, or external-facing guidance to attorney, Security, and Risk reviewers.",
        recommendedTechnicalApproach: "Start with a structured intake worksheet and decision log before choosing automation.",
        details: [
          "Clarified problem statement: reduce manual triage and status chasing for recurring internal workflow requests while preserving human review.",
          "affectedTeams: Legal operations, enterprise applications, knowledge management, security review, risk intake, and business requesters.",
          "systems: shared mailbox, document workspace, ticket tracker, low-code workflow queue, knowledge base, and audit log placeholder.",
          "openQuestions: volume, trigger events, source systems, approvers, record retention, sensitivity level, exception handling, and success metrics."
        ]
      },
      {
        id: "intake-questions",
        stage: "Intake",
        priority: "Medium",
        riskLevel: "Low",
        solutionType: "Manual checklist / SOP",
        title: "Clarification checklist",
        summary: "Questions translate the ambiguous request into repeatable requirements that Technology, Knowledge, Security, and Risk can review.",
        stakeholder: "Business operations manager",
        owner: "Ben Ginsberg",
        nextStep: "Confirm request types, approver matrix, required source fields, user groups, and acceptable response timing.",
        governanceNote: "Questions explicitly distinguish operational summaries from legal conclusions.",
        escalationPath: "Route unresolved scope or policy questions to the sponsoring attorney and risk partner.",
        recommendedTechnicalApproach: "Use an intake form template with required fields and conditional routing.",
        details: [
          "Open questions capture who asks, who approves, where the data lives, and what the automation may not do.",
          "The intake artifact becomes reusable evidence for future workflow automation candidates."
        ]
      }
    ]
  },
  {
    title: "Workflow map",
    description: "Current-state steps, handoffs, manual effort, pain points, data sources, and decision points.",
    items: [
      {
        id: "workflow-current",
        stage: "Mapping",
        priority: "High",
        riskLevel: "Medium",
        solutionType: "Low-code workflow",
        title: "Current-state routing map",
        summary: "Request arrives by email, coordinator interprets the ask, searches prior examples, chases missing facts, routes for approval, then posts status manually.",
        stakeholder: "Legal operations coordinator",
        owner: "Ben Ginsberg",
        nextStep: "Validate the workflow map with two requesters and one reviewer before scoring automation candidates.",
        governanceNote: "Map identifies human review gates before any automated summary or draft is shared.",
        escalationPath: "Escalate exceptions to the workflow owner when decision criteria are unclear.",
        recommendedTechnicalApproach: "Model the workflow in a low-code queue with required intake fields and reviewer states.",
        details: [
          "current-state steps: receive request, classify type, collect missing facts, search precedent, route approval, draft response, log status, close loop.",
          "handoffs: requester to coordinator, coordinator to attorney reviewer, reviewer to Technology or Knowledge partner, coordinator back to requester.",
          "manual effort: 6 to 9 hours weekly spent on triage, reminders, status digests, and duplicate question handling.",
          "pain points: incomplete facts, inconsistent labels, hidden approvals, duplicate drafting, and unclear escalation thresholds.",
          "data sources: shared mailbox, matter notes, internal knowledge article, approval spreadsheet, and ticket queue.",
          "decision points: sensitivity, request type, reviewer required, missing facts, exception path, and reusable pattern candidate."
        ]
      }
    ]
  },
  {
    title: "Automation opportunity scoring",
    description: "Candidates ranked by impact, effort, risk, data sensitivity, maintainability, and reuse potential.",
    items: [
      {
        id: "score-status-digest",
        stage: "Scoring",
        priority: "High",
        riskLevel: "Low",
        solutionType: "Script or API integration",
        title: "Status digest automation",
        summary: "Generate a weekly internal digest from approved workflow metadata so stakeholders stop asking for one-off status updates.",
        stakeholder: "Operations sponsor",
        owner: "Ben Ginsberg",
        nextStep: "Prototype a metadata-only digest from mock queue data and review the fields with Knowledge and Security.",
        governanceNote: "Digest excludes legal conclusions and sensitive document contents; auditability requires source record links.",
        escalationPath: "Escalate if stakeholders ask to include confidential narrative detail or privileged analysis.",
        recommendedTechnicalApproach: "Script or API integration that reads approved status fields and posts a reviewable draft digest.",
        score: { impact: 5, effort: 2, risk: 1, "data sensitivity": 2, maintainability: 4, "reuse potential": 5 },
        details: [
          "Rank 1 candidate because impact and reuse potential are high while risk and data sensitivity stay manageable.",
          "Estimated benefit: 5 manual hours saved per week."
        ]
      },
      {
        id: "score-classification",
        stage: "Scoring",
        priority: "Medium",
        riskLevel: "Medium",
        solutionType: "AI-assisted drafting, classification, or summarization",
        title: "Request classification assist",
        summary: "Suggest request type, missing fields, and likely reviewer based on sanitized intake text.",
        stakeholder: "Enterprise applications lead",
        owner: "Ben Ginsberg",
        nextStep: "Test classification on fictional samples and compare against human labels.",
        governanceNote: "AI output remains a suggestion requiring coordinator confirmation.",
        escalationPath: "Escalate misclassification patterns to Technology and Risk before broadening the pilot.",
        recommendedTechnicalApproach: "AI-assisted classification over sanitized fields with a confidence threshold and manual override.",
        score: { impact: 4, effort: 3, risk: 3, "data sensitivity": 3, maintainability: 3, "reuse potential": 4 },
        details: [
          "Rank 2 candidate because it improves triage but needs tighter governance and test evidence.",
          "Best suited after the intake taxonomy is stable."
        ]
      }
    ]
  },
  {
    title: "Solution path comparison",
    description: "Fit-for-purpose options compared for speed, reliability, governance, maintainability, and reuse.",
    items: [
      {
        id: "paths-comparison",
        stage: "Solution design",
        priority: "High",
        riskLevel: "Medium",
        solutionType: "Low-code workflow",
        title: "recommended path: low-code intake plus metadata digest",
        summary: "Four approaches are compared before choosing a lightweight workflow queue with a scripted digest and optional AI classification pilot.",
        stakeholder: "Technology and Knowledge reviewers",
        owner: "Ben Ginsberg",
        nextStep: "Review tradeoffs with Technology, Knowledge, Security, and Risk, then approve a narrow prototype boundary.",
        governanceNote: "Recommendation avoids production access and confidential data until review gates and audit logs are accepted.",
        escalationPath: "Escalate to Security and Risk before adding AI-assisted drafting or summarization.",
        recommendedTechnicalApproach: "Low-code workflow for routing, script or API integration for digesting approved metadata, AI assist only as a later controlled pilot.",
        details: [
          "Manual checklist / SOP: fastest and most maintainable, but limited status visibility and higher manual follow-up.",
          "Low-code workflow: strong auditability and reviewer routing, moderate setup effort, good fit for structured intake.",
          "Script or API integration: efficient for status digests and reminders, but depends on reliable source metadata.",
          "AI-assisted drafting, classification, or summarization: useful for triage suggestions, but requires testing, human review, and tighter data controls.",
          "recommended path balances speed, reliability, governance, and maintainability without pretending every step needs AI."
        ]
      }
    ]
  },
  {
    title: "Prototype delivery tracker",
    description: "Owner, status, deadline, test group, acceptance criteria, and next step.",
    items: [
      {
        id: "prototype-tracker",
        stage: "Prototype",
        priority: "High",
        riskLevel: "Medium",
        solutionType: "Low-code workflow",
        title: "Prototype build and test readiness",
        summary: "A narrow prototype tracks intake form, routing queue, digest draft, and reviewer feedback before reuse decisions.",
        stakeholder: "Pilot group of five internal users",
        owner: "Ben Ginsberg",
        status: "In testing",
        deadline: "May 22",
        testGroup: "Two requesters, one coordinator, one attorney reviewer, one Technology reviewer",
        acceptanceCriteria: "90% of test requests have complete required fields, correct reviewer routing, visible status, and documented human approval before close.",
        nextStep: "Run the test script with fictional requests and capture structured feedback.",
        governanceNote: "Prototype uses mock data and avoids external notifications until approvals are complete.",
        escalationPath: "Escalate failed acceptance criteria to the project sponsor and Technology owner.",
        recommendedTechnicalApproach: "Configured low-code list, status states, reviewer fields, and a scripted digest from approved metadata.",
        details: [
          "Owner: Ben Ginsberg.",
          "Status: In testing.",
          "Deadline: May 22.",
          "Test group: two requesters, one coordinator, one attorney reviewer, one Technology reviewer.",
          "Acceptance criteria: complete intake, correct routing, clear status, review gate preserved, feedback logged."
        ]
      }
    ]
  },
  {
    title: "Governance and data-handling review",
    description: "Data sensitivity, human review gate, auditability, approval path, and escalation route.",
    items: [
      {
        id: "governance-review",
        stage: "Governance",
        priority: "High",
        riskLevel: "High",
        solutionType: "AI-assisted drafting, classification, or summarization",
        title: "Data-handling and review controls",
        summary: "Governance review defines what data can be used, who approves output, and when the workflow must stop for review.",
        stakeholder: "Security and Risk partners",
        owner: "Ben Ginsberg",
        nextStep: "Document sensitivity tiers, human review gate, auditability, approval path, and escalation route before any AI-assist pilot.",
        governanceNote: "No legal advice, confidential records, production access, or automated external communication is permitted in this portfolio demo.",
        escalationPath: "Escalate to attorney sponsor, Security, and Risk for sensitive data, privilege concerns, retention questions, or external impact.",
        recommendedTechnicalApproach: "Policy-backed workflow controls, access-limited test data, audit log fields, and explicit reviewer approval states.",
        details: [
          "Data sensitivity: metadata and fictional examples only for the demo; sensitive data requires approved handling.",
          "human review gate: every classification, draft, summary, and status digest is reviewed before use.",
          "auditability: source record, reviewer, timestamp, version, exception reason, and closeout decision are logged.",
          "approval path: business sponsor, attorney owner, Technology, Knowledge, Security, and Risk as applicable.",
          "escalation route: stop automation and route to accountable reviewer when data, privilege, policy, or accuracy thresholds are unclear."
        ]
      }
    ]
  },
  {
    title: "Testing and feedback loop",
    description: "Structured testing notes, observed usage, issues found, and iteration decisions.",
    items: [
      {
        id: "testing-feedback",
        stage: "Testing",
        priority: "Medium",
        riskLevel: "Medium",
        solutionType: "Low-code workflow",
        title: "Pilot test notes and iteration log",
        summary: "Testing records how users actually interact with the prototype and turns feedback into controlled changes.",
        stakeholder: "Pilot testers and project sponsor",
        owner: "Ben Ginsberg",
        nextStep: "Convert feedback into a revision log with owner, decision, and retest date.",
        governanceNote: "Issue notes avoid confidential content and focus on workflow behavior, clarity, and routing accuracy.",
        escalationPath: "Escalate recurring errors, unclear ownership, or reviewer bypass attempts to the sponsor.",
        recommendedTechnicalApproach: "Feedback form linked to test scenarios, defect categories, and acceptance criteria.",
        details: [
          "structured testing notes: tester role, scenario, expected result, observed result, severity, and proposed change.",
          "observed usage: requesters skipped optional context, reviewers wanted clearer status labels, coordinators valued digest preview.",
          "issues found: two missing-field scenarios, one ambiguous approval route, and one digest label that implied final approval.",
          "iteration decisions: make business impact required, rename digest state to draft, and add an exception-routing prompt."
        ]
      }
    ]
  },
  {
    title: "Reusable automation pattern library",
    description: "Templates and patterns derived from the workflow for future legal operations automation.",
    items: [
      {
        id: "pattern-library",
        stage: "Reuse",
        priority: "Medium",
        riskLevel: "Low",
        solutionType: "Manual checklist / SOP",
        title: "Reusable workflow templates",
        summary: "The project produces reusable automation patterns that can be adapted without rebuilding from scratch.",
        stakeholder: "Knowledge partner",
        owner: "Ben Ginsberg",
        nextStep: "Publish approved templates to the internal knowledge space with ownership and review cadence.",
        governanceNote: "Templates are operational aids and must be reviewed before use in new legal or risk contexts.",
        escalationPath: "Escalate template changes affecting legal standards, risk policy, or data handling to the relevant owner.",
        recommendedTechnicalApproach: "Pattern library with versioned intake forms, approval routing, status digests, document checklists, and feedback forms.",
        details: [
          "Reusable patterns created: intake forms, approval routing, status digests, document checklists, and feedback forms.",
          "Each pattern includes purpose, inputs, reviewers, data sensitivity, audit fields, test script, and maintenance owner."
        ]
      }
    ]
  }
];

const allItems = modules.flatMap((module) =>
  module.items.map((item) => ({ ...item, moduleTitle: module.title }))
);

const filters = {
  stage: document.querySelector("#filterStage"),
  priority: document.querySelector("#filterPriority"),
  risk: document.querySelector("#filterRisk"),
  solution: document.querySelector("#filterSolution")
};

const modulesEl = document.querySelector("#modules");
const detailPanel = document.querySelector("#detailPanel");

function uniqueValues(key) {
  return [...new Set(allItems.map((item) => item[key]))].sort();
}

function populateFilter(select, values) {
  values.forEach((value) => {
    const option = document.createElement("option");
    option.value = value;
    option.textContent = value;
    select.append(option);
  });
}

function matchesFilters(item) {
  return (
    (filters.stage.value === "all" || item.stage === filters.stage.value) &&
    (filters.priority.value === "all" || item.priority === filters.priority.value) &&
    (filters.risk.value === "all" || item.riskLevel === filters.risk.value) &&
    (filters.solution.value === "all" || item.solutionType === filters.solution.value)
  );
}

function renderMetrics() {
  document.querySelector("#metricOpen").textContent = allItems.filter((item) => item.stage !== "Reuse").length;
  document.querySelector("#metricHours").textContent = "9/wk";
  document.querySelector("#metricTesting").textContent = allItems.filter((item) => item.status === "In testing").length;
  document.querySelector("#metricGovernance").textContent = allItems.filter((item) => item.stage === "Governance").length;
  document.querySelector("#metricPatterns").textContent = "5";
}

function renderModules() {
  modulesEl.innerHTML = modules
    .map((module) => {
      const rows = module.items.filter(matchesFilters);
      const rowMarkup = rows.length
        ? rows.map(itemTemplate).join("")
        : `<p class="empty">No matching workflow items.</p>`;

      return `
        <section class="module" aria-labelledby="${slug(module.title)}">
          <header>
            <div>
              <p class="module-label">Module</p>
              <h2 id="${slug(module.title)}">${module.title}</h2>
              <p>${module.description}</p>
            </div>
            <span class="count">${rows.length}</span>
          </header>
          <div class="module-body">${rowMarkup}</div>
        </section>
      `;
    })
    .join("");

  document.querySelectorAll(".item").forEach((button) => {
    button.addEventListener("click", () => {
      const selected = allItems.find((item) => item.id === button.dataset.id);
      renderDetail(selected);
    });
  });
}

function itemTemplate(item) {
  const scoreMarkup = item.score
    ? `<div class="score-grid">${Object.entries(item.score)
        .map(([label, value]) => `<span><strong>${value}</strong>${label}</span>`)
        .join("")}</div>`
    : "";

  return `
    <button class="item" type="button" data-id="${item.id}">
      <span class="item-main">
        <span class="item-topline">
          <span class="stage">${item.stage}</span>
          <span class="priority ${item.priority.toLowerCase()}">${item.priority}</span>
          <span class="risk ${item.riskLevel.toLowerCase()}">${item.riskLevel} risk</span>
        </span>
        <h3>${item.title}</h3>
        <span class="muted">${item.summary}</span>
        <span class="item-meta">
          <span>${item.solutionType}</span>
          <span>${item.owner}</span>
        </span>
        ${scoreMarkup}
      </span>
    </button>
  `;
}

function renderDetail(item) {
  detailPanel.innerHTML = `
    <p class="panel-kicker">${item.moduleTitle}</p>
    <h2>${item.title}</h2>
    <p class="muted">${item.summary}</p>
    <dl class="detail-list">
      <div><dt>Next step</dt><dd>${item.nextStep}</dd></div>
      <div><dt>Risk/governance note</dt><dd>${item.governanceNote}</dd></div>
      <div><dt>Stakeholder / owner</dt><dd>${item.stakeholder} / ${item.owner}</dd></div>
      <div><dt>Escalation path</dt><dd>${item.escalationPath}</dd></div>
      <div><dt>Recommended technical approach</dt><dd>${item.recommendedTechnicalApproach}</dd></div>
    </dl>
    ${detailExtras(item)}
  `;
}

function detailExtras(item) {
  const tracker = [
    item.status ? `Status: ${item.status}` : "",
    item.deadline ? `Deadline: ${item.deadline}` : "",
    item.testGroup ? `Test group: ${item.testGroup}` : "",
    item.acceptanceCriteria ? `Acceptance criteria: ${item.acceptanceCriteria}` : ""
  ].filter(Boolean);

  const trackerMarkup = tracker.length
    ? `<section class="detail-section"><h3>Prototype delivery tracker</h3>${tracker.map((line) => `<p>${line}</p>`).join("")}</section>`
    : "";

  return `
    ${trackerMarkup}
    <section class="detail-section">
      <h3>Evidence</h3>
      <ul>${item.details.map((detail) => `<li>${detail}</li>`).join("")}</ul>
    </section>
  `;
}

function slug(value) {
  return value.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
}

populateFilter(filters.stage, uniqueValues("stage"));
populateFilter(filters.priority, uniqueValues("priority"));
populateFilter(filters.risk, uniqueValues("riskLevel"));
populateFilter(filters.solution, uniqueValues("solutionType"));

Object.values(filters).forEach((select) => select.addEventListener("change", renderModules));

renderMetrics();
renderModules();
renderDetail(allItems[0]);
