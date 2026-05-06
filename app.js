const today = new Date("2026-05-06T12:00:00");

const items = [
  {
    id: "intake-1",
    module: "Legal request intake queue",
    workstream: "Intake",
    title: "Vendor onboarding question for store-support services",
    company: "The Good Feet Store workstream",
    owner: "Ben G.",
    priority: "High",
    due: "2026-05-05",
    status: "Open",
    summary: "Business team needs routing for a new services vendor and confirmation of required documents for a location-support request.",
    nextStep: "Confirm request scope, gather agreement draft and insurance packet, then route to supervising attorney with the brand/workstream noted.",
    risk: "Missing intake facts could delay review or create an incomplete record.",
    escalation: "Supervising attorney if vendor asks for non-standard terms."
  },
  {
    id: "intake-2",
    module: "Legal request intake queue",
    workstream: "Intake",
    title: "Marketing approval request for recovery-service promotion",
    company: "Stretch*d workstream",
    owner: "Ben G.",
    priority: "Medium",
    due: "2026-05-10",
    status: "Open",
    summary: "Team submitted promotional copy and requested review timing before launch.",
    nextStep: "Log assets, identify launch date, and prepare review packet with prior comparable approvals and channel notes.",
    risk: "Late review could compress attorney signoff and increase correction work.",
    escalation: "Attorney reviewer if launch timing moves inside three business days."
  },
  {
    id: "matter-1",
    module: "Matter/task tracker",
    workstream: "Matter tracking",
    title: "Customer dispute document collection",
    company: "Compression Health workstream",
    owner: "Ops lead",
    priority: "High",
    due: "2026-05-08",
    status: "Open",
    summary: "Collect order history, customer correspondence, and refund notes for attorney assessment.",
    nextStep: "Send custodian checklist and save records to the matter folder with source notes.",
    risk: "Incomplete document collection can slow response strategy.",
    escalation: "Legal lead if responsive documents appear privileged or sensitive."
  },
  {
    id: "matter-2",
    module: "Matter/task tracker",
    workstream: "Matter tracking",
    title: "Template update after procurement feedback",
    company: "ING Source workstream",
    owner: "Ben G.",
    priority: "Low",
    due: "2026-05-22",
    status: "Completed",
    summary: "Procurement asked for a clearer checklist for recurring low-risk requests.",
    nextStep: "Archive approved checklist version and note the change in the playbook log.",
    risk: "Using older checklist versions may create inconsistent intake records.",
    escalation: "Attorney owner for any legal language changes."
  },
  {
    id: "contract-1",
    module: "Contract renewals and termination windows",
    workstream: "Contracts",
    title: "Facilities services renewal notice window",
    company: "The Good Feet Store workstream",
    owner: "Contracts desk",
    priority: "High",
    due: "2026-05-13",
    status: "Open",
    summary: "Renewal window closes soon; business owner needs a decision memo.",
    nextStep: "Confirm business intent, summarize notice requirement, and tee up attorney review.",
    risk: "Missed notice window could lock in unwanted renewal period.",
    escalation: "General counsel if business owner has not responded by May 9."
  },
  {
    id: "contract-2",
    module: "Contract renewals and termination windows",
    workstream: "Contracts",
    title: "Software subscription term audit",
    company: "Dr.'s Own workstream",
    owner: "Ben G.",
    priority: "Medium",
    due: "2026-06-02",
    status: "Open",
    summary: "Confirm renewal date, notice period, owner, and invoice contact for reporting.",
    nextStep: "Extract core dates and confirm whether the business wants to renew.",
    risk: "Unclear ownership can lead to late cancellation or surprise spend.",
    escalation: "Finance contact if invoice and contract records do not match."
  },
  {
    id: "reg-1",
    module: "Franchise/regulatory calendar placeholder",
    workstream: "Compliance calendar",
    title: "Annual regulatory filing reminder placeholder",
    company: "Multi-brand operations placeholder",
    owner: "Compliance coordinator",
    priority: "Medium",
    due: "2026-05-20",
    status: "Open",
    summary: "Calendar placeholder for attorney-confirmed filing or renewal deadlines.",
    nextStep: "Confirm jurisdiction, responsible reviewer, and document source before finalizing dates.",
    risk: "Placeholder dates must not be treated as legal advice without attorney validation.",
    escalation: "Responsible attorney before any external filing or certification."
  },
  {
    id: "ip-1",
    module: "IP/trademark deadline tracker placeholder",
    workstream: "IP deadlines",
    title: "Brand asset docketing placeholder",
    company: "Public brand context placeholder",
    owner: "Records desk",
    priority: "Low",
    due: "2026-06-12",
    status: "Open",
    summary: "Track attorney-provided IP deadline metadata and supporting file location.",
    nextStep: "Verify source record, responsible reviewer, and reminder cadence.",
    risk: "Unverified docket entries could create false confidence.",
    escalation: "Attorney or outside specialist for any deadline interpretation."
  },
  {
    id: "lit-1",
    module: "Litigation/legal hold tracker",
    workstream: "Litigation support",
    title: "Legal hold acknowledgement follow-up",
    company: "Compression Health workstream",
    owner: "Ben G.",
    priority: "High",
    due: "2026-05-06",
    status: "Open",
    summary: "Two custodians have not acknowledged hold instructions.",
    nextStep: "Send reminder, update acknowledgement log, and flag non-response by close of business.",
    risk: "Delayed acknowledgement can weaken preservation discipline.",
    escalation: "Litigation counsel if acknowledgement remains missing after reminder."
  },
  {
    id: "spend-1",
    module: "Outside counsel spend tracker",
    workstream: "Outside counsel",
    title: "April invoice review packet",
    company: "Westport Legal LLP",
    owner: "Finance liaison",
    priority: "Medium",
    due: "2026-05-15",
    status: "Open",
    spend: 18400,
    summary: "Prepare invoice summary by matter, budget, and open questions for attorney approval.",
    nextStep: "Compare invoice narratives to matter log and flag unclear entries.",
    risk: "Unreviewed invoices reduce budget visibility and matter-level accountability.",
    escalation: "General counsel for budget variance over 15%."
  },
  {
    id: "standard-1",
    module: "Repeat request patterns / standardization opportunities",
    workstream: "Standardization",
    title: "Recurring request routing questions",
    company: "Cross-brand business teams",
    owner: "Ben G.",
    priority: "Medium",
    due: "2026-05-24",
    status: "Open",
    summary: "Multiple teams ask the same routing questions before sending common legal-support requests.",
    nextStep: "Draft a one-page intake checklist for attorney review.",
    risk: "Repeated ad hoc answers consume attorney time and create inconsistent records.",
    escalation: "Attorney owner before publishing any checklist language."
  }
];

const moduleDescriptions = {
  "Legal request intake queue": "New legal requests with source, owner, and triage status.",
  "Matter/task tracker": "Active support tasks with priority, owner, deadline, and status.",
  "Contract renewals and termination windows": "Renewal dates, notice periods, and business-owner follow-up.",
  "Franchise/regulatory calendar placeholder": "Attorney-validated regulatory reminders and filing placeholders.",
  "IP/trademark deadline tracker placeholder": "Docketing placeholders tied to source records and reviewer ownership.",
  "Litigation/legal hold tracker": "Preservation support, custodian follow-up, and matter recordkeeping.",
  "Outside counsel spend tracker": "Invoice review, budget questions, and counsel coordination.",
  "Repeat request patterns / standardization opportunities": "Recurring requests that may become templates or checklists."
};

const moduleOrder = Object.keys(moduleDescriptions);
const modulesEl = document.querySelector("#modules");
const filterWorkstream = document.querySelector("#filterWorkstream");
const filterUrgency = document.querySelector("#filterUrgency");
const showClosed = document.querySelector("#showClosed");
const detailPanel = document.querySelector("#detailPanel");

function daysUntil(dateString) {
  const due = new Date(`${dateString}T12:00:00`);
  return Math.round((due - today) / 86400000);
}

function urgencyFor(item) {
  if (item.status === "Completed") return "complete";
  const days = daysUntil(item.due);
  if (days < 0) return "overdue";
  if (days <= 7) return "upcoming";
  return "normal";
}

function formatDate(dateString) {
  return new Intl.DateTimeFormat("en-US", { month: "short", day: "numeric" }).format(new Date(`${dateString}T12:00:00`));
}

function formatSpend(amount) {
  return new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 }).format(amount);
}

function visibleItems() {
  return items.filter((item) => {
    const workstreamMatch = filterWorkstream.value === "all" || item.workstream === filterWorkstream.value;
    const includeClosed = showClosed.checked || item.status !== "Completed";
    const days = daysUntil(item.due);
    const urgencyMatch =
      filterUrgency.value === "all" ||
      (filterUrgency.value === "overdue" && urgencyFor(item) === "overdue") ||
      (filterUrgency.value === "7" && item.status !== "Completed" && days >= 0 && days <= 7) ||
      (filterUrgency.value === "30" && item.status !== "Completed" && days >= 0 && days <= 30);

    return workstreamMatch && includeClosed && urgencyMatch;
  });
}

function renderMetrics() {
  const open = items.filter((item) => item.status !== "Completed");
  const overdue = open.filter((item) => urgencyFor(item) === "overdue");
  const upcoming = open.filter((item) => {
    const days = daysUntil(item.due);
    return days >= 0 && days <= 30;
  });
  const outsideCounsel = items
    .filter((item) => item.workstream === "Outside counsel")
    .reduce((total, item) => total + (item.spend || 0), 0);

  document.querySelector("#metricOpen").textContent = open.length;
  document.querySelector("#metricOverdue").textContent = overdue.length;
  document.querySelector("#metricUpcoming").textContent = upcoming.length;
  document.querySelector("#metricSpend").textContent = formatSpend(outsideCounsel);
}

function renderItems() {
  const currentItems = visibleItems();
  modulesEl.innerHTML = moduleOrder.map((moduleName) => {
    const rows = currentItems.filter((item) => item.module === moduleName);
    const rowMarkup = rows.length
      ? rows.map((item) => itemTemplate(item)).join("")
      : `<p class="muted" style="padding: 14px;">No matching open items.</p>`;

    return `
      <section class="module" aria-labelledby="${moduleName.replaceAll(" ", "-")}">
        <header>
          <div>
            <h2 id="${moduleName.replaceAll(" ", "-")}">${moduleName}</h2>
            <p>${moduleDescriptions[moduleName]}</p>
          </div>
          <span class="count">${rows.length}</span>
        </header>
        ${rowMarkup}
      </section>
    `;
  }).join("");

  document.querySelectorAll(".item").forEach((button) => {
    button.addEventListener("click", () => {
      const selected = items.find((item) => item.id === button.dataset.id);
      renderDetail(selected);
    });
  });
}

function itemTemplate(item) {
  const urgency = urgencyFor(item);
  const spend = item.spend ? `<span class="pill">${formatSpend(item.spend)}</span>` : "";
  return `
    <button class="item" type="button" data-id="${item.id}">
      <span>
        <h3>${item.title}</h3>
        <span class="muted">${item.company} - ${item.owner}</span>
        <span class="item-meta">
          <span class="priority ${item.priority.toLowerCase()}">${item.priority}</span>
          <span class="status ${urgency}">${item.status === "Completed" ? "Complete" : urgency}</span>
          <span class="pill">${item.workstream}</span>
          ${spend}
        </span>
      </span>
      <span class="date">${formatDate(item.due)}</span>
    </button>
  `;
}

function renderDetail(item) {
  detailPanel.innerHTML = `
    <p class="panel-kicker">${item.workstream}</p>
    <h2>${item.title}</h2>
    <p class="muted">${item.summary}</p>
    <dl class="detail-list">
      <div><dt>Next step</dt><dd>${item.nextStep}</dd></div>
      <div><dt>Risk note</dt><dd>${item.risk}</dd></div>
      <div><dt>Owner</dt><dd>${item.owner} - ${item.company}</dd></div>
      <div><dt>Escalation path</dt><dd>${item.escalation}</dd></div>
      <div><dt>Deadline and status</dt><dd>${formatDate(item.due)} - ${item.status} - ${item.priority} priority</dd></div>
    </dl>
  `;
}

function populateFilters() {
  [...new Set(items.map((item) => item.workstream))].sort().forEach((workstream) => {
    const option = document.createElement("option");
    option.value = workstream;
    option.textContent = workstream;
    filterWorkstream.append(option);
  });
}

populateFilters();
renderMetrics();
renderItems();

[filterWorkstream, filterUrgency, showClosed].forEach((control) => {
  control.addEventListener("change", renderItems);
});
