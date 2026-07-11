import { Storage } from "./storage.js";
import { Router, routes } from "./router.js";
import { IntelligenceEngine } from "./intelligence-engine.js";
import { DecisionEngine } from "./decision-engine.js";
import { WorkflowEngine, uid } from "./workflow-engine.js";
import { AutomationEngine } from "./automation-engine.js";
import { ReportEngine } from "./report-engine.js";
import { Exporter } from "./exporter.js";

let state = Storage.load();
let briefing = IntelligenceEngine.briefing(state);
const app = document.querySelector("#app");

const money = (n) => `$${Math.round(Number(n || 0)).toLocaleString()}`;
const pct = (n) => `${Math.round(Number(n || 0))}%`;
const esc = (v = "") => String(v).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", "\"": "&quot;", "'": "&#039;" }[c]));
const save = () => Storage.save(state);
const nowIso = () => new Date().toISOString();
function closeModal() { const modal = document.querySelector("#modal"); if (modal) modal.innerHTML = ""; }

const toast = (text) => {
  const node = document.createElement("div");
  node.className = "toast";
  node.textContent = text;
  document.body.appendChild(node);
  setTimeout(() => node.remove(), 2600);
};

function ensureCollections() {
  state.timeline ||= [];
  state.activityLog ||= state.timeline;
  state.decisionTimeline ||= [];
  state.reportHistory ||= [];
  DecisionEngine.generate(state);
  DecisionEngine.health(state);
}

ensureCollections();

function addTimeline(type, title, detail, owner = state.profile.ownerName, impact = 0) {
  ensureCollections();
  state.timeline.unshift({ id: uid("tl"), at: nowIso(), type, title, detail, owner, impact: Number(impact || 0) });
}

function showActionConfirmation(title, task, detail) {
  const taskLink = task ? `<a class="primary" href="#/missions" data-close>Open Created Task</a>` : `<button class="primary" data-close>Continue</button>`;
  document.querySelector("#modal").innerHTML = `<div class="modal-backdrop"><section class="modal confirmation-modal"><button class="modal-close" type="button" data-close aria-label="Close modal">×</button><p class="eyebrow">Action executed</p><h2>${esc(title)}</h2><p>${esc(detail)}</p>${task ? `<div class="created-task"><span>Created task</span><strong>${esc(task.title)}</strong><p>${esc(task.owner)} - ${esc(task.priority)} - ${money(task.impact)}</p></div>` : ""}<div class="card-actions">${taskLink}<a class="ghost" href="#/timeline" data-close>View Timeline</a></div></section></div>`;
}

function emptyState(title, text, action = "") {
  return `<section class="empty-state"><strong>${esc(title)}</strong><p>${esc(text)}</p>${action}</section>`;
}

function icon(name) {
  const map = {
    today: '<svg viewBox="0 0 24 24"><path d="M4 13h7V4h9v7h-7v9H4z"/></svg>',
    command: '<svg viewBox="0 0 24 24"><path d="M4 4h16v5H4zm0 7h7v9H4zm9 0h7v9h-7z"/></svg>',
    brief: '<svg viewBox="0 0 24 24"><path d="M6 3h12v18H6zm3 5h6v2H9zm0 4h6v2H9z"/></svg>',
    decisions: '<svg viewBox="0 0 24 24"><path d="M12 3l8 5v8l-8 5-8-5V8zm0 4l-4 6h8z"/></svg>',
    problems: '<svg viewBox="0 0 24 24"><path d="M12 2l10 18H2zm-1 6h2v6h-2zm0 8h2v2h-2z"/></svg>',
    opportunities: '<svg viewBox="0 0 24 24"><path d="M13 2L3 14h7l-1 8 11-13h-7z"/></svg>',
    missions: '<svg viewBox="0 0 24 24"><path d="M4 5h16v3H4zm0 6h10v3H4zm0 6h16v3H4z"/></svg>',
    customers: '<svg viewBox="0 0 24 24"><path d="M8 11a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm8 1a3 3 0 1 1 0-6 3 3 0 0 1 0 6zM2 21c1-5 11-5 12 0zm12 0c.5-3 6-3 8 0z"/></svg>',
    finance: '<svg viewBox="0 0 24 24"><path d="M4 6h16v12H4zm3 3h10v2H7zm0 4h6v2H7z"/></svg>',
    inventory: '<svg viewBox="0 0 24 24"><path d="M3 7l9-4 9 4v10l-9 4-9-4zm9 2l6-3m-6 3L6 6m6 3v9"/></svg>',
    projects: '<svg viewBox="0 0 24 24"><path d="M4 4h7v7H4zm9 0h7v7h-7zM4 13h7v7H4zm9 3h7v4h-7z"/></svg>',
    team: '<svg viewBox="0 0 24 24"><path d="M7 11a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm10 1a3 3 0 1 1 0-6 3 3 0 0 1 0 6zM2 21c1-5 10-5 11 0zm11 0c1-4 8-4 9 0z"/></svg>',
    automation: '<svg viewBox="0 0 24 24"><path d="M12 2l4 4-4 4V7a5 5 0 0 0-5 5H4a8 8 0 0 1 8-8zm0 20l-4-4 4-4v3a5 5 0 0 0 5-5h3a8 8 0 0 1-8 8z"/></svg>',
    simulation: '<svg viewBox="0 0 24 24"><path d="M4 19c4-10 12-10 16 0H4zm4-8a4 4 0 1 1 8 0H8z"/></svg>',
    timeline: '<svg viewBox="0 0 24 24"><path d="M5 4h3v16H5zm6 3h8v3h-8zm0 7h8v3h-8z"/></svg>',
    reports: '<svg viewBox="0 0 24 24"><path d="M6 2h9l3 3v17H6zm3 7h6v2H9zm0 4h6v2H9z"/></svg>',
    settings: '<svg viewBox="0 0 24 24"><path d="M12 8a4 4 0 1 1 0 8 4 4 0 0 1 0-8zm8 4l2 2-2 3-3-1-2 1-1 3h-4l-1-3-2-1-3 1-2-3 2-2-2-2 2-3 3 1 2-1 1-3h4l1 3 2 1 3-1 2 3z"/></svg>'
  };
  return `<span class="nav-icon">${map[name] || map.command}</span>`;
}

function shell(content) {
  const route = Router.current();
  const scores = IntelligenceEngine.scores(state);
  app.className = "";
  app.innerHTML = `
    <aside class="sidebar">
      <a class="brand" href="#/command"><span class="brand-mark">BC</span><span><strong>Business CommandOS</strong><small>Offline Executive Business Operating System for Small Teams</small></span></a>
      <nav>${routes.map(([hash, label]) => `<a class="${route === hash ? "active" : ""}" href="${hash}">${icon(hash.split("/")[1])}<span>${label}</span></a>`).join("")}</nav>
      <div class="workspace-badge ${state.workspace?.mode === "real" ? "real" : "sample"}">${esc(state.workspace?.label || "Sample Workspace")}</div><div class="sidebar-score" title="${esc(DecisionEngine.health(state).explanation)}"><span>Health</span><strong>${DecisionEngine.health(state).overall}</strong><div class="meter"><i style="width:${DecisionEngine.health(state).overall}%"></i></div><small>${esc(Object.values(DecisionEngine.health(state).categories)[0]?.explanation || "Weighted operating score.")}</small></div>
    </aside>
    <main class="main">
      <header class="topbar">
        <div><p class="eyebrow">Daily operating system</p><h1>${routes.find(([h]) => h === route)?.[1] || "Command"}</h1></div>
        <div class="top-actions">
          <label class="global-search"><span>Search</span><input data-global-search value="${esc(sessionStorage.getItem("global-search") || "")}" placeholder="Search business command..."></label>
          <button class="ghost" data-action="backup">Export Backup</button>
          <button class="primary" data-open="task">Add Task</button>
        </div>
      </header>
      ${globalSearchResults()}
      ${content}
    </main>
    <div id="modal"></div>`;
}

function setupWizardView() {
  app.className = "app-start";
  app.innerHTML = `<main class="start-screen setup-screen"><form class="start-hero setup-wizard" data-setup-form novalidate>
    <div><p class="eyebrow">First-run setup</p><h1>Build your command workspace.</h1><p>Configure Business CommandOS for your real business, then choose a Sample Workspace or a clean Real Workspace.</p></div>
    <aside class="start-panel">
      <label>Company profile<input name="businessName" required value="${esc(state.profile.businessName || "")}"></label>
      <label>Business type<input name="businessType" required value="${esc(state.profile.businessType || "Retail and distribution")}"></label>
      <label>Currency<input name="currency" required value="${esc(state.profile.currency || "USD")}"></label>
      <label>Team size<input name="teamSize" type="number" min="1" required value="${esc(state.profile.teamSize || 8)}"></label>
      <label>Departments<textarea name="departments" required>${esc((state.profile.departments || []).join(", "))}</textarea></label>
      <label>Monthly revenue target<input name="monthlyRevenueTarget" type="number" min="1" required value="${esc(state.profile.monthlyRevenueTarget || 450000)}"></label>
      <label>Main operating goal<textarea name="operatingGoal" required>${esc(state.profile.operatingGoal || "Protect cash, prioritize execution, and close high-value opportunities")}</textarea></label>
      <label>Workspace choice<select name="workspaceChoice" required><option value="sample">Load Sample Workspace</option><option value="clean">Start Clean Real Workspace</option></select></label>
      <div data-form-error class="form-error"></div>
      <button class="primary" type="submit">Complete Setup</button>
    </aside>
  </form></main><div id="modal"></div>`;
}

function startView() {
  const scores = IntelligenceEngine.scores(state);
  const risk = IntelligenceEngine.detectedProblems(state)[0];
  const opp = IntelligenceEngine.detectedOpportunities(state).sort((a, b) => b.estimate - a.estimate)[0];
  app.className = "app-start";
  app.innerHTML = `<main class="start-screen">
    <section class="start-hero">
      <div>
        <p class="eyebrow">Business CommandOS</p>
        <h1>Start today with the one operating view that tells you what to do next.</h1>
        <p>Daily priorities, risks, opportunities, owners, and actions for ${esc(state.profile.businessName)}.</p>
        <div class="hero-actions"><a class="primary" href="#/today">Start Daily Command</a><a class="ghost" href="#/command">Enter Dashboard</a></div>
      </div>
      <aside class="start-panel">
        <span>Business Health</span><strong>${scores.overall}</strong>${bar(scores.overall)}
        <div class="mini-stack">
          <p><b>Top risk</b>${esc(risk?.title || "No critical risk")}</p>
          <p><b>Top opportunity</b>${esc(opp?.title || "No open opportunity")} - ${money(opp?.estimate || 0)}</p>
        </div>
      </aside>
    </section>
  </main><div id="modal"></div>`;
}

function globalSearchResults() {
  const q = (sessionStorage.getItem("global-search") || "").toLowerCase().trim();
  if (!q) return "";
  const groups = [
    ["Customers", state.customers, ["name", "company", "status", "owner"], "#/customers"],
    ["Tasks", state.tasks, ["title", "owner", "department", "status"], "#/missions"],
    ["Decisions", state.decisions, ["title", "category", "reason", "owner"], "#/decisions"],
    ["Problems", state.problems, ["title", "cause", "owner", "severity"], "#/problems"],
    ["Opportunities", state.opportunities, ["title", "owner", "action", "priority"], "#/opportunities"],
    ["Finance", state.finance, ["label", "category", "status", "type"], "#/finance"],
    ["Inventory", state.inventory, ["item", "sku", "supplier", "status"], "#/inventory"],
    ["Projects", state.projects, ["name", "client", "owner", "status"], "#/projects"],
    ["Team", state.employees, ["name", "role", "department", "risk"], "#/team"]
  ];
  const results = groups.flatMap(([group, items, keys, route]) => items.filter((item) => keys.some((key) => String(item[key] || "").toLowerCase().includes(q))).slice(0, 4).map((item) => ({ group, route, title: item.title || item.company || item.label || item.item || item.name, meta: item.owner || item.status || item.department || item.category || "" }))).slice(0, 12);
  return `<section class="global-results">${results.length ? results.map((x) => `<a href="${x.route}"><span>${esc(x.group)}</span><strong>${esc(x.title)}</strong><small>${esc(x.meta)}</small></a>`).join("") : emptyState("No command matches", "Try a customer, owner, invoice, SKU, risk, or opportunity name.")}</section>`;
}

function metric(label, value, note, tone = "") {
  return `<section class="metric ${tone}"><span>${label}</span><strong>${value}</strong><p>${note}</p></section>`;
}

function badge(text) {
  const cls = String(text).toLowerCase().replace(/\s+/g, "-");
  return `<span class="badge ${cls}">${esc(text)}</span>`;
}

function bar(value) {
  return `<div class="meter"><i style="width:${Math.max(4, Math.min(100, value))}%"></i></div>`;
}

function card(title, body, footer = "", cls = "") {
  return `<article class="card ${cls}"><h3>${esc(title)}</h3>${body}${footer ? `<div class="card-actions">${footer}</div>` : ""}</article>`;
}

function commandView() {
  const summary = DecisionEngine.summary(state);
  const health = DecisionEngine.health(state);
  const top = summary.top;
  const biggestRisk = summary.active.find((x) => x.severity === "Critical" || x.severity === "High") || top;
  const nextAction = top?.recommendedAction || "Run automation or add business records to generate decisions.";
  const greeting = new Date().getHours() < 12 ? "Good morning" : "Good afternoon";
  shell(`
    <section class="hero decision-hero">
      <div class="hero-copy">
        <p class="eyebrow">${greeting}, ${esc(state.profile.ownerName)}</p>
        <h2>Executive Decision Engine is prioritizing ${summary.totalActive} active decisions.</h2>
        <p>${esc(nextAction)}</p>
        <div class="hero-actions"><a class="primary" href="#/briefing">Open Morning Brief</a><a class="ghost" href="#/decisions">Review Decision Queue</a></div>
      </div>
      <div class="health-orbit"><strong>${health.overall}</strong><span>Weighted Health</span>${bar(health.overall)}<small>${esc(health.explanation)}</small></div>
    </section>
    <section class="metrics-grid decision-summary">
      ${metric("Active decisions", summary.totalActive, "Ranked by deterministic impact score", "hot")}
      ${metric("Needs approval", summary.needsApproval, "Ready for executive review", "warn")}
      ${metric("Needs assignment", summary.needsAssignment, "Approved decisions needing owners", "cash")}
      ${metric("Expected impact", money(summary.expectedImpact), "Open decision value", "good")}
      ${metric("Critical", summary.critical, "High-risk executive choices", "warn")}
      ${metric("Overdue", summary.overdue, "Decision deadlines past due", summary.overdue ? "warn" : "good")}
    </section>
    <section class="split">
      ${card("Top decision now", top ? decisionSnapshot(top) : emptyState("No decision detected", "Add real records or run automation to generate decisions."), top ? `<button data-route="#/decision/${top.id}">Open Decision Workspace</button><button data-decision-action="approve" data-id="${top.id}">Approve Decision</button>` : "", "wide")}
      ${card("Biggest risk", biggestRisk ? `<p>${badge(biggestRisk.severity)} ${esc(biggestRisk.reason)}</p><p><strong>Owner:</strong> ${esc(biggestRisk.owner)} by ${biggestRisk.deadline}</p>` : emptyState("No risk decision", "Risk queue is clear."), biggestRisk ? `<button data-route="#/decision/${biggestRisk.id}">Open Risk</button>` : "")}
    </section>
    <section class="grid-three">${Object.entries(health.categories).map(([name, x]) => card(name, `<strong class="score">${x.score}</strong>${bar(x.score)}<p>${esc(x.explanation)}</p><p><strong>Improve:</strong> ${esc(x.topImprovementAction)}</p>`)).join("")}</section>
    <section class="cards-list">${summary.active.slice(0, 5).map((x) => card(x.title, decisionSnapshot(x), `<button data-route="#/decision/${x.id}">Open Decision</button><button data-decision-action="assign" data-id="${x.id}">Assign Owner</button>`)).join("")}</section>
  `);
}

function todayCommandView() {
  const scores = IntelligenceEngine.scores(state);
  const command = IntelligenceEngine.todayCommand(state);
  shell(`
    <section class="page-band command-mode">
      <div><p class="eyebrow">Today Command Mode</p><h2>Five moves that change the day.</h2><p>Focused execution view for cash, risk, opportunity, workload, and owner accountability.</p></div>
      <div class="health-orbit compact"><strong>${scores.overall}</strong><span>Live Health</span>${bar(scores.overall)}</div>
    </section>
    <section class="cards-list must-do-list">
      ${command.actions.length ? command.actions.map((x) => card(`${x.commandType}: ${x.title}`, `<p>${badge(x.severity || x.priority || "High")} <strong>${money(x.impact || x.estimate)}</strong></p><p>${esc(x.reason || x.cause || x.action || x.fix || "Recommended action ready.")}</p><p><strong>Owner:</strong> ${esc(x.owner || state.profile.ownerName)}</p>`, `<button data-command-action='${encodeURIComponent(JSON.stringify(x))}'>${esc(x.cta)}</button><button data-task-signal='${encodeURIComponent(JSON.stringify({ ...x, source: "Today Command" }))}'>Assign</button>`)).join("") : emptyState("No must-do actions", "The business is clear for now. Generate a briefing or add a task to keep the day moving.")}
    </section>
    <section class="grid-three">
      ${card("3 Risks", command.risks.map((x) => `<div class="signal-row"><div><strong>${esc(x.title)}</strong><span>${esc(x.owner)} - ${money(x.impact)}</span></div>${badge(x.severity)}</div>`).join("") || emptyState("No open risks", "Resolved risks leave the active radar."))}
      ${card("3 Opportunities", command.opportunities.map((x) => `<div class="signal-row"><div><strong>${esc(x.title)}</strong><span>${esc(x.owner)} - ${money(x.estimate)}</span></div>${badge(x.priority)}</div>`).join("") || emptyState("No open opportunities", "Won opportunities leave active command."))}
      ${card("Overdue Items", command.overdueTasks.slice(0, 5).map((x) => `<div class="signal-row"><div><strong>${esc(x.title)}</strong><span>${esc(x.owner)} - Due ${x.dueDate}</span></div>${badge(x.priority)}</div>`).join("") || emptyState("No overdue tasks", "Execution is current."))}
    </section>
    <section class="grid-three">${command.workload.map((x) => card(x.name, `<p>${esc(x.role)} - ${esc(x.department)}</p>${bar(x.workload)}<p>${x.workload}% workload - ${esc(x.notes)}</p>`, `<button data-task-signal='${encodeURIComponent(JSON.stringify({ title: `Rebalance ${x.name}`, action: `Review workload and reassign capacity for ${x.name}`, owner: "Rina Patel", impact: 5400, source: "Today Command" }))}'>Assign Support</button>`)).join("")}</section>
  `);
}

function timelineView() {
  ensureCollections();
  shell(`<section class="page-band"><div><p class="eyebrow">Executive Timeline</p><h2>Chronological operating memory.</h2><p>Accepted decisions, completed tasks, resolved risks, automations, reports, imports, exports, and resets appear here.</p></div><button class="primary" data-route="#/today">Back to Today</button></section><section class="timeline">${state.timeline.length ? state.timeline.map((x) => `<article class="timeline-item"><time>${new Date(x.at).toLocaleString()}</time><div><p>${badge(x.type)}</p><h3>${esc(x.title)}</h3><p>${esc(x.detail)}</p><small>${esc(x.owner || "")}${x.impact ? ` - ${money(x.impact)}` : ""}</small></div></article>`).join("") : emptyState("No timeline yet", "Run a command action and the operating memory will start filling itself.")}</section>`);
}

function briefingView() {
  const brief = DecisionEngine.morningBriefing(state);
  shell(`
    <section class="page-band briefing-hero">
      <div><p class="eyebrow">Executive Morning Brief</p><h2>${esc(brief.greeting)}. These are the decisions that matter today.</h2><p>Generated ${new Date(brief.generatedAt).toLocaleString()} from local business records.</p></div>
      <button class="primary" data-action="briefing">Regenerate Briefing</button><button data-action="export-html">Generate Report</button>
    </section>
    <section class="metrics-grid">
      ${metric("Top decisions", brief.top.length, "Highest scored choices today", "hot")}
      ${metric("Expected impact", money(brief.expectedImpact), "Total active decision value", "good")}
      ${metric("Cash risk", money(brief.cashRisk?.expectedFinancialImpact || 0), brief.cashRisk?.title || "No cash decision", "cash")}
      ${metric("Revenue opportunity", money(brief.revenueOpportunity?.expectedFinancialImpact || 0), brief.revenueOpportunity?.title || "No revenue decision", "good")}
    </section>
    <section class="cards-list morning-decisions">
      ${brief.top.map((x) => card(x.title, decisionSnapshot(x), `<button data-route="#/decision/${x.id}">Open Decision</button><button data-decision-action="approve" data-id="${x.id}">Approve Decision</button><button data-decision-action="assign" data-id="${x.id}">Assign Owner</button><button data-decision-action="review" data-id="${x.id}">Mark Reviewed</button>`)).join("") || emptyState("No briefing decisions", "Add business data or run automation to generate a briefing.")}
    </section>
    <section class="grid-three">
      ${card("Owner Accountability", brief.owners.map((x) => `<div class="signal-row"><div><strong>${esc(x.owner)}</strong><span>${x.count} decisions - ${money(x.impact)}</span></div></div>`).join("") || emptyState("No owners", "No active decision owners."))}
      ${card("Deadlines today", brief.deadlinesToday.map((x) => `<div class="signal-row"><div><strong>${esc(x.title)}</strong><span>${esc(x.owner)} - ${x.deadline}</span></div>${badge(x.severity)}</div>`).join("") || emptyState("No same-day deadlines", "No active decision is due today."))}
      ${card("Recommended Daily Mission", `<p>${esc(brief.mission)}</p><p><strong>Health:</strong> ${brief.health.overall}/100. ${esc(brief.health.explanation)}</p>`, `<button data-route="#/today">Open Today Command</button>`)}
    </section>
  `);
}

function decisionSnapshot(x) {
  return `<p>${badge(x.severity)} ${badge(x.status)} <strong>Score ${x.impactScore}/100</strong></p><p>${esc(x.reason)}</p><p><strong>Impact:</strong> ${money(x.expectedFinancialImpact)} at ${x.confidence}% confidence</p><p><strong>Action:</strong> ${esc(x.recommendedAction)}</p><p><strong>Owner:</strong> ${esc(x.owner)} by ${x.deadline}</p>`;
}

function decisionRow(x) {
  return `<div class="signal-row"><div><strong>${esc(x.title)}</strong><span>${esc(x.category)} - ${money(x.expectedFinancialImpact)} - Score ${x.impactScore}</span></div>${badge(x.status)}</div>`;
}

function decisionActions(x) {
  return `<button data-route="#/decision/${x.id}">Open Decision Workspace</button><button data-decision-action="review" data-id="${x.id}">Mark Reviewed</button><button data-decision-action="approve" data-id="${x.id}">Approve Decision</button><button data-decision-action="assign" data-id="${x.id}">Assign Owner</button><button data-decision-action="start" data-id="${x.id}">Start Execution</button><button data-decision-action="complete" data-id="${x.id}">Complete Decision</button><button data-decision-action="verify" data-id="${x.id}">Verify Result</button><button data-decision-action="dismiss" data-id="${x.id}">Dismiss Decision</button>`;
}

function decisionsView() {
  const decisions = DecisionEngine.generate(state);
  const filters = {
    status: sessionStorage.getItem("decision-status") || "All",
    category: sessionStorage.getItem("decision-category") || "All",
    department: sessionStorage.getItem("decision-department") || "All",
    severity: sessionStorage.getItem("decision-severity") || "All",
    owner: sessionStorage.getItem("decision-owner") || "All",
    sort: sessionStorage.getItem("decision-sort") || "impactScore"
  };
  let rows = filter(decisions, ["title", "category", "department", "severity", "owner", "status", "reason", "recommendedAction"])
    .filter((x) => filters.status === "All" || x.status === filters.status)
    .filter((x) => filters.category === "All" || x.category === filters.category)
    .filter((x) => filters.department === "All" || x.department === filters.department)
    .filter((x) => filters.severity === "All" || x.severity === filters.severity)
    .filter((x) => filters.owner === "All" || x.owner === filters.owner);
  rows = rows.sort((a, b) => filters.sort === "deadline" ? new Date(a.deadline) - new Date(b.deadline) : filters.sort === "financial" ? b.expectedFinancialImpact - a.expectedFinancialImpact : b.impactScore - a.impactScore);
  const option = (value, selected) => `<option ${value === selected ? "selected" : ""}>${esc(value)}</option>`;
  const unique = (key) => ["All", ...new Set(decisions.map((x) => x[key]).filter(Boolean))];
  shell(`<section class="page-band"><div><p class="eyebrow">Executive Decision Engine</p><h2>Decision queue ranked by impact, urgency, risk, confidence, and strategic weight.</h2><p>Every card is generated from stored finance, customers, inventory, tasks, team, projects, automation, and company settings.</p></div><button data-action="generate-decisions">Regenerate Decisions</button></section>
  <section class="toolbar decision-filters">${searchBox("Search decisions")}<select data-decision-filter="status">${unique("status").map((x) => option(x, filters.status)).join("")}</select><select data-decision-filter="category">${unique("category").map((x) => option(x, filters.category)).join("")}</select><select data-decision-filter="department">${unique("department").map((x) => option(x, filters.department)).join("")}</select><select data-decision-filter="severity">${unique("severity").map((x) => option(x, filters.severity)).join("")}</select><select data-decision-filter="owner">${unique("owner").map((x) => option(x, filters.owner)).join("")}</select><select data-decision-filter="sort"><option value="impactScore" ${filters.sort === "impactScore" ? "selected" : ""}>Sort by impact score</option><option value="deadline" ${filters.sort === "deadline" ? "selected" : ""}>Sort by deadline</option><option value="financial" ${filters.sort === "financial" ? "selected" : ""}>Sort by financial impact</option></select><button data-action="clear-search">Clear</button></section>
  <section class="cards-list decision-center">${rows.map((x) => card(x.title, decisionSnapshot(x) + `<details><summary>Evidence and score</summary><ul class="clean">${x.evidence.map((e) => `<li>${esc(e)}</li>`).join("")}</ul><p>Formula: financial ${x.supportingMetrics.financialImpactWeight}, urgency ${x.supportingMetrics.urgencyWeight}, risk ${x.supportingMetrics.riskWeight}, confidence ${x.supportingMetrics.confidenceWeight}, strategic ${x.supportingMetrics.strategicWeight}</p></details>`, decisionActions(x))).join("") || emptyState("No decisions match", "Clear filters or add business records to generate the queue.")}</section>`);
}

function decisionWorkspaceView(id) {
  const x = DecisionEngine.get(state, id) || DecisionEngine.summary(state).top;
  if (!x) { shell(emptyState("No decision found", "Generate decisions from the Decision Center.")); return; }
  const sim = DecisionEngine.simulator(x);
  shell(`<section class="page-band"><div><p class="eyebrow">Decision Workspace</p><h2>${esc(x.title)}</h2><p>${esc(x.reason)}</p></div><button data-route="#/decisions">Back to Decision Center</button></section>
  <section class="decision-workspace">
    <aside class="decision-column">${card("Evidence", `<ul class="clean">${x.evidence.map((e) => `<li>${esc(e)}</li>`).join("")}</ul>`)}${card("Supporting metrics", Object.entries(x.supportingMetrics).map(([k,v]) => `<p><strong>${esc(k)}:</strong> ${esc(v)}</p>`).join(""))}${card("Related records", (x.relatedRecords || []).map((r) => `<p>${esc(r.type)} - ${esc(r.label || r.id)}</p>`).join("") || "<p>No related records.</p>")}</aside>
    <main class="decision-main">${card(x.title, `<p>${badge(x.severity)} ${badge(x.status)} <strong>Score ${x.impactScore}/100</strong></p><p><strong>Recommended action:</strong> ${esc(x.recommendedAction)}</p><p><strong>Expected impact:</strong> ${money(x.expectedFinancialImpact)} at ${x.confidence}% confidence.</p><h3>Alternatives</h3><ul class="clean">${x.alternativeActions.map((a) => `<li>${esc(a)}</li>`).join("")}</ul>`, decisionActions(x), "workspace-primary")}${card("Decision Simulator", `<div class="sim-grid"><div><h3>Approve/Execute path</h3><p>Expected gain: <strong>${money(sim.approve.expectedGain)}</strong></p><p>Risk after action: ${esc(sim.approve.riskAfterAction)}</p><p>Confidence: ${sim.approve.confidence}%</p><p>${esc(sim.approve.operationalEffect)}</p></div><div><h3>Delay/Reject path</h3><p>Cost of inaction: <strong>${money(sim.delay.estimatedCostOfInaction)}</strong></p><p>Risk increase: ${esc(sim.delay.riskIncrease)}</p><p>${esc(sim.delay.likelyConsequence)}</p><p>Affected: ${esc(sim.delay.affectedDepartment)}</p></div></div>`)}</main>
    <aside class="decision-column">${card("Owner and deadline", `<label>Owner<input data-decision-owner="${x.id}" value="${esc(x.owner)}"></label><label>Deadline<input type="date" data-decision-deadline="${x.id}" value="${esc(x.deadline)}"></label><p>Status: ${badge(x.status)}</p>`, `<button data-decision-action="assign" data-id="${x.id}">Assign Owner</button><button data-action="save-decision-meta" data-id="${x.id}">Change Deadline</button>`)}${card("Result tracking", `<label>Result<textarea data-decision-result="${x.id}">${esc(x.result || "")}</textarea></label><label>Lessons learned<textarea data-decision-lessons="${x.id}">${esc(x.lessonsLearned || "")}</textarea></label><label>Add note<textarea data-decision-note="${x.id}"></textarea></label>`, `<button data-action="add-decision-note" data-id="${x.id}">Add Note</button><button data-decision-action="verify" data-id="${x.id}">Verify Result</button>`)}</aside>
  </section>
  <section class="timeline"><h2>Decision Timeline</h2>${(x.timeline || []).map((t) => `<article class="timeline-item"><time>${new Date(t.at).toLocaleString()}</time><div><p>${badge(t.status)}</p><h3>${esc(t.note)}</h3></div></article>`).join("")}</section>`);
}

function problemsView() {
  const problems = IntelligenceEngine.detectedProblems(state);
  shell(`<section class="toolbar">${searchBox("Search problems")}<button data-route="#/automation">Automate Fixes</button></section><section class="cards-list">${filter(problems, ["title", "cause", "owner", "severity"]).map((x) => card(x.title, `<p>${badge(x.severity)} ${badge(x.status || "Detected")}</p><p><strong>Cause:</strong> ${esc(x.cause)}</p><p><strong>Impact:</strong> ${money(x.impact)}</p><p><strong>Recommended fix:</strong> ${esc(x.fix)}</p><p><strong>Owner:</strong> ${esc(x.owner)} by ${x.deadline}</p>`, `<button data-problem="${x.id || "dynamic"}">Mark Resolved</button><button data-task-signal='${encodeURIComponent(JSON.stringify({ ...x, source: "Problem" }))}'>Create Task</button>`)).join("")}</section>`);
}

function opportunitiesView() {
  const opportunities = IntelligenceEngine.detectedOpportunities(state);
  shell(`<section class="toolbar">${searchBox("Search opportunities")}<button data-open="opportunity">Add Opportunity</button></section><section class="cards-list">${filter(opportunities, ["title", "owner", "priority", "action"]).map((x) => card(x.title, `<p>${badge(x.priority)} ${badge(x.difficulty)}</p><p><strong>Estimate:</strong> ${money(x.estimate)} at ${x.confidence}% confidence</p><p>${esc(x.action)}</p><p><strong>Owner:</strong> ${esc(x.owner)}</p>`, `<button data-task-signal='${encodeURIComponent(JSON.stringify({ ...x, source: "Opportunity" }))}'>Create Task</button><button data-opp="${x.id || ""}">Mark Won</button>`)).join("")}</section>`);
}

function missionsView() {
  const owners = ["All", ...state.employees.map((x) => x.name)];
  const selected = sessionStorage.getItem("owner-filter") || "All";
  const tasks = state.tasks.filter((x) => selected === "All" || x.owner === selected);
  const open = tasks.filter((x) => x.status !== "Done");
  const done = tasks.filter((x) => x.status === "Done");
  shell(`<section class="metrics-grid">${metric("Today tasks", open.length, "Open work items")}${metric("Urgent tasks", open.filter((x) => x.priority === "Urgent" || x.priority === "High").length, "Need same-day focus", "warn")}${metric("Completed", done.length, "Finished actions", "good")}${metric("Workload", pct(Math.min(100, open.length * 8)), "Personal load")}</section><section class="toolbar"><select data-owner-filter>${owners.map((x) => `<option ${x === selected ? "selected" : ""}>${esc(x)}</option>`).join("")}</select>${searchBox("Search tasks")}<button data-open="task">Add Task</button></section><section class="cards-list">${filter(tasks, ["title", "owner", "department", "priority", "status"]).map((x) => card(x.title, `<p>${badge(x.priority)} ${badge(x.status)}</p><p>${esc(x.department)} - ${esc(x.owner)} - Due ${x.dueDate}</p><p>Expected impact ${money(x.impact)}</p>`, `<button data-task-done="${x.id}">Complete</button><button data-edit="tasks:${x.id}">Edit</button><button data-delete="tasks:${x.id}">Delete</button>`)).join("")}</section>`);
}

function crudView(collection, title, fields, formatter) {
  shell(`<section class="toolbar">${searchBox(`Search ${title.toLowerCase()}`)}<button data-open="${collection}">Add ${title.slice(0, -1)}</button><button data-export="${collection}">Export ${title}</button></section><section class="cards-list">${filter(state[collection], fields.map((f) => f[0])).map((x) => card(formatter.title(x), formatter.body(x), `<button data-edit="${collection}:${x.id}">Edit</button><button data-delete="${collection}:${x.id}">Delete</button>${formatter.extra ? formatter.extra(x) : ""}`)).join("")}</section>`);
}

function financeView() {
  const scores = IntelligenceEngine.scores(state);
  shell(`<section class="metrics-grid">${metric("Revenue", money(scores.revenue), "Open and paid invoices", "good")}${metric("Expenses", money(scores.expenses), "Recorded and planned spend", "warn")}${metric("Profit", money(scores.profit), "Current operating view", "cash")}${metric("Finance health", scores.finance, "Derived from cash and overdue risk")}</section><section class="toolbar">${searchBox("Search finance")}<button data-open="invoice">Add Invoice</button><button data-open="expense">Add Expense</button></section><section class="cards-list">${filter(state.finance, ["label", "category", "status", "type"]).map((x) => card(x.label, `<p>${badge(x.type)} ${badge(x.status)}</p><p>${esc(x.category)} - ${money(x.amount)} - Due ${x.dueDate}</p>`, `${x.type === "invoice" ? `<button data-paid="${x.id}">Mark Paid</button>` : ""}<button data-edit="finance:${x.id}">Edit</button><button data-delete="finance:${x.id}">Delete</button>`)).join("")}</section>`);
}

function automationView() {
  shell(`<section class="page-band"><div><p class="eyebrow">Automation Center</p><h2>Rules that turn signals into work.</h2><p>Create real local rules that evaluate stored business data and create actions.</p></div><button class="primary" data-open="automationRule">Create Rule</button><button data-action="run-automations">Run Automation Now</button></section><section class="cards-list">${state.automations.map((x) => card(x.title || x.name, `<p>${badge(x.enabled !== false && x.status !== "Disabled" ? "Enabled" : "Disabled")} ${badge(x.result || "Ready")}</p><p><strong>Trigger:</strong> ${esc(x.triggerType || x.trigger || "Business signal")}</p><p><strong>Condition:</strong> ${esc(x.conditionMetric || "Operational signal")} ${esc(x.operator || ">")} ${esc(x.threshold ?? "")}</p><p><strong>Action:</strong> ${esc(x.actionType || x.action || "Create task")} for ${esc(x.assignedOwner || x.owner || "Maya Bennett")}</p><p><strong>Last run:</strong> ${esc(x.lastRun || "Not run")}</p>`, `<button data-toggle-auto="${x.id}">${x.enabled === false || x.status === "Disabled" ? "Enable" : "Disable"}</button><button data-run-auto="${x.id}">Run Rule</button><button data-edit="automations:${x.id}">Edit</button><button data-delete="automations:${x.id}">Delete</button>`)).join("") || emptyState("No automation rules", "Create a local rule to watch cash, tasks, inventory, customers, revenue, or expenses.")}</section><section class="timeline"><h2>Automation Run Log</h2>${(state.automationLogs || []).slice(0, 12).map((x) => `<article class="timeline-item"><time>${new Date(x.at).toLocaleString()}</time><div><p>${badge(x.matched ? "Matched" : "No match")}</p><h3>${esc(x.ruleName)}</h3><p>Actual value: ${esc(x.actual)}. Created actions so far: ${esc(x.created)}.</p></div></article>`).join("") || emptyState("No automation runs yet", "Run automation to see evaluated rules and outcomes.")}</section>`);
}

function simulationView() {
  const decisions = DecisionEngine.summary(state).active.slice(0, 8);
  shell(`<section class="page-band"><div><p class="eyebrow">Decision Simulator</p><h2>Deterministic what-if paths for active executive decisions.</h2><p>No fake AI: every scenario is calculated from decision category, impact, severity, and confidence.</p></div></section><section class="cards-list">${decisions.map((x) => { const sim = DecisionEngine.simulator(x); return card(x.title, `<div class="sim-grid"><div><h3>Approve/Execute</h3><p>Expected gain ${money(sim.approve.expectedGain)}</p><p>Risk after action: ${esc(sim.approve.riskAfterAction)}</p><p>Confidence: ${sim.approve.confidence}%</p><p>${esc(sim.approve.operationalEffect)}</p></div><div><h3>Delay/Reject</h3><p>Cost of inaction ${money(sim.delay.estimatedCostOfInaction)}</p><p>Risk increase: ${esc(sim.delay.riskIncrease)}</p><p>${esc(sim.delay.likelyConsequence)}</p></div></div>`, `<button data-route="#/decision/${x.id}">Open Decision Workspace</button><button data-decision-action="approve" data-id="${x.id}">Approve Decision</button>`); }).join("") || emptyState("No simulations yet", "Generate decisions to see what-if paths.")}</section>`);
}

function reportsView() {
  const type = sessionStorage.getItem("report-type") || "Executive Operating Report";
  const html = ReportEngine.build(state, type);
  shell(`<section class="toolbar"><select data-report-type>${["Executive Operating Report", "Daily Executive Briefing", "Weekly Business Review", "Finance Report", "Opportunity Report", "Problem Radar Report", "Team Productivity Report"].map((x) => `<option ${x === type ? "selected" : ""}>${x}</option>`).join("")}</select><button data-action="print-report">Print Report</button><button data-action="export-html">Export HTML</button><button data-action="backup">Export JSON Backup</button><button data-action="import">Import JSON Backup</button></section><section class="report-shell">${html}</section>`);
}

function settingsView() {
  shell(`<section class="settings-grid">${card("Business Profile", `<label>Business name<input data-setting="businessName" value="${esc(state.profile.businessName)}"></label><label>Owner<input data-setting="ownerName" value="${esc(state.profile.ownerName)}"></label><label>Business type<input data-setting="businessType" value="${esc(state.profile.businessType || "")}"></label><label>Currency<input data-setting="currency" value="${esc(state.profile.currency)}"></label><label>Monthly revenue target<input type="number" data-setting="monthlyRevenueTarget" value="${esc(state.profile.monthlyRevenueTarget || 0)}"></label>`, `<button data-action="save-settings">Save Settings</button>`)}${card("Workspace", `<p>${badge(state.workspace?.label || "Sample Workspace")} Local-first browser workspace.</p><p>Sample Workspace includes realistic records. Real Workspace starts clean for buyer data.</p>`, `<button data-action="restore-sample">Restore Sample Dataset</button><button data-action="clear-workspace">Clear Sample and Start Real Workspace</button><button data-action="reset-setup">Reset Setup</button>`)}${card("Data Backup", `<p>Export, restore, or reset the local offline data store.</p>`, `<button data-action="backup">Export Backup</button><button data-action="import">Restore Backup</button><button data-action="reset">Restore Sample Dataset</button>`)}${card("Notifications", `<label class="check"><input type="checkbox" data-setting="notifications" ${state.profile.notifications ? "checked" : ""}> Enable smart alerts</label><label>Theme preference<select data-setting="theme"><option>executive</option><option>midnight</option><option>contrast</option></select></label>`, `<button data-action="save-settings">Save Preferences</button>`)}${card("Departments", `<textarea data-setting="departments">${esc(state.profile.departments.join(", "))}</textarea>`, `<button data-action="save-settings">Save Departments</button>`)}</section>`);
}

function render() {
  ensureCollections();
  const route = Router.current();
  if (!state.setup?.completed && route !== "#/setup") { setupWizardView(); return; }
  if (route.startsWith("#/decision/")) { decisionWorkspaceView(route.split("/")[2]); return; }
  if (route === "#/start") { startView(); return; }
  if (route === "#/setup") { setupWizardView(); return; }
  if (route === "#/today") todayCommandView();
  if (route === "#/command") commandView();
  if (route === "#/briefing") briefingView();
  if (route === "#/decisions") decisionsView();
  if (route.startsWith("#/decision/")) { decisionWorkspaceView(route.split("/")[2]); return; }
  if (route === "#/problems") problemsView();
  if (route === "#/opportunities") opportunitiesView();
  if (route === "#/missions") missionsView();
  if (route === "#/customers") crudView("customers", "Customers", [["name"], ["company"], ["type"], ["status"], ["owner"]], { title: (x) => x.company, body: (x) => `<p>${badge(x.type)} ${badge(x.status)}</p><p>${esc(x.name)} - ${esc(x.owner)} - Value ${money(x.value)}</p><p>Next: ${esc(x.nextAction)}</p><p>${esc(x.notes)}</p>`, extra: () => `<button data-route="#/opportunities">Find Upsell</button>` });
  if (route === "#/finance") financeView();
  if (route === "#/inventory") crudView("inventory", "Inventory", [["item"], ["sku"], ["supplier"], ["status"]], { title: (x) => x.item, body: (x) => `<p>${badge(x.status)}</p><p>${esc(x.sku)} - ${x.stock}/${x.min} in stock - ${esc(x.supplier)}</p><p>Margin ${pct(((x.price - x.cost) / x.price) * 100)} - ${money(x.price)} sell price</p>`, extra: (x) => `<button data-task-signal='${encodeURIComponent(JSON.stringify({ title: `Purchase ${x.item}`, action: `Review stock and reorder ${x.item}`, owner: "Iris Cole", impact: (x.price - x.cost) * x.monthlySales, source: "Inventory" }))}'>Purchase Task</button>` });
  if (route === "#/projects") crudView("projects", "Projects", [["name"], ["client"], ["status"], ["owner"]], { title: (x) => x.name, body: (x) => `<p>${badge(x.status)}</p><p>${esc(x.client)} - ${esc(x.owner)} - Due ${x.deadline}</p>${bar(x.progress)}<p>${x.progress}% complete - Risk: ${esc(x.risk)}</p>`, extra: (x) => `<button data-task-signal='${encodeURIComponent(JSON.stringify({ title: `Advance ${x.name}`, action: `Define next action for ${x.name}`, owner: x.owner, impact: x.budget, source: "Project" }))}'>Next Action</button>` });
  if (route === "#/team") crudView("employees", "Employees", [["name"], ["role"], ["department"], ["risk"]], { title: (x) => x.name, body: (x) => `<p>${badge(x.department)} ${badge(x.risk)}</p><p>${esc(x.role)} - ${x.tasksAssigned} tasks, ${x.completedTasks} done</p>${bar(x.workload)}<p>${x.workload}% workload - ${esc(x.notes)}</p>`, extra: (x) => `<button data-task-signal='${encodeURIComponent(JSON.stringify({ title: `Rebalance ${x.name}`, action: `Review capacity for ${x.name}`, owner: "Rina Patel", impact: 5400, source: "HR" }))}'>Reassign</button>` });
  if (route === "#/automation") automationView();
  if (route === "#/simulation") simulationView();
  if (route === "#/timeline") timelineView();
  if (route === "#/reports") reportsView();
  if (route === "#/settings") settingsView();
}

function searchBox(placeholder) {
  return `<input class="search" data-search value="${esc(sessionStorage.getItem("search") || "")}" placeholder="${esc(placeholder)}">`;
}

function filter(items, keys) {
  const q = (sessionStorage.getItem("search") || "").toLowerCase();
  if (!q) return items;
  return items.filter((item) => keys.some((key) => String(item[key] || "").toLowerCase().includes(q)));
}

const forms = {
  task: [["title", "Title"], ["owner", "Owner"], ["department", "Department"], ["priority", "Priority"], ["dueDate", "Due date", "date"], ["impact", "Impact", "number"]],
  customers: [["name", "Customer name"], ["company", "Company"], ["type", "Type"], ["value", "Value", "number"], ["lastContact", "Last contact", "date"], ["nextAction", "Next action"], ["status", "Status"], ["owner", "Owner"], ["notes", "Notes", "textarea"]],
  opportunity: [["title", "Title"], ["estimate", "Estimated value", "number"], ["difficulty", "Difficulty"], ["priority", "Priority"], ["confidence", "Confidence", "number"], ["action", "Recommended action"], ["owner", "Owner"]],
  invoice: [["label", "Invoice label"], ["amount", "Amount", "number"], ["category", "Category"], ["status", "Status"], ["dueDate", "Due date", "date"]],
  expense: [["label", "Expense label"], ["amount", "Amount", "number"], ["category", "Category"], ["status", "Status"], ["dueDate", "Due date", "date"]],
  finance: [["label", "Label"], ["amount", "Amount", "number"], ["category", "Category"], ["status", "Status"], ["dueDate", "Due date", "date"]],
  inventory: [["item", "Product/item"], ["sku", "SKU"], ["stock", "Current stock", "number"], ["min", "Minimum stock", "number"], ["cost", "Cost", "number"], ["price", "Selling price", "number"], ["supplier", "Supplier"], ["status", "Status"]],
  projects: [["name", "Project name"], ["client", "Client"], ["status", "Status"], ["deadline", "Deadline", "date"], ["progress", "Progress", "number"], ["owner", "Owner"], ["budget", "Budget", "number"], ["risk", "Risk"]],
  employees: [["name", "Employee"], ["role", "Role"], ["department", "Department"], ["workload", "Workload", "number"], ["tasksAssigned", "Tasks assigned", "number"], ["completedTasks", "Completed tasks", "number"], ["risk", "Risk level"], ["notes", "Notes"]],
  automationRule: [["title", "Rule name"], ["triggerType", "Trigger type"], ["conditionMetric", "Condition metric"], ["operator", "Operator"], ["threshold", "Threshold/value", "number"], ["actionType", "Action type"], ["assignedOwner", "Assigned owner"], ["priority", "Priority"], ["status", "Status"]]
};

function validateValues(type, values) {
  const errors = [];
  Object.entries(values).forEach(([key, value]) => { if (String(value).trim() === "") errors.push(key + " is required."); });
  ["amount","value","impact","estimate","confidence","stock","min","cost","price","progress","budget","workload","tasksAssigned","completedTasks","teamSize","monthlyRevenueTarget","threshold"].forEach((key) => {
    if (values[key] !== undefined && values[key] !== "" && (Number.isNaN(Number(values[key])) || Number(values[key]) < 0)) errors.push(key + " must be a valid positive number.");
  });
  ["dueDate","lastContact","deadline"].forEach((key) => { if (values[key] && Number.isNaN(Date.parse(values[key]))) errors.push(key + " must be a valid date."); });
  return errors;
}

function showFormErrors(form, errors) {
  let box = form.querySelector("[data-form-error]");
  if (!box) { box = document.createElement("div"); box.className = "form-error"; box.dataset.formError = "true"; form.insertBefore(box, form.querySelector("button[type='submit']")); }
  box.innerHTML = errors.map((x) => `<p>${esc(x)}</p>`).join("");
}

function openModal(type, item = {}) {
  const fields = forms[type] || forms.task;
  document.querySelector("#modal").innerHTML = `<div class="modal-backdrop"><form class="modal" data-form="${type}" data-id="${item.id || ""}" novalidate><button class="modal-close" type="button" data-close aria-label="Close modal">×</button><h2>${item.id ? "Edit" : "Add"} ${type}</h2>${fields.map(([key, label, input = "text"]) => `<label>${label}${input === "textarea" ? `<textarea name="${key}">${esc(item[key] || "")}</textarea>` : `<input name="${key}" type="${input}" value="${esc(item[key] || "")}">`}</label>`).join("")}<div data-form-error class="form-error"></div><div class="modal-actions"><button class="primary" type="submit">Save</button><button class="ghost" type="button" data-close>Cancel</button></div></form></div>`;
}

document.addEventListener("input", (e) => {
  if (e.target.matches("[data-search]")) {
    sessionStorage.setItem("search", e.target.value);
    clearTimeout(window.__bcSearchTimer);
    window.__bcSearchTimer = setTimeout(render, 220);
  }
  if (e.target.matches("[data-global-search]")) {
    sessionStorage.setItem("global-search", e.target.value);
    clearTimeout(window.__bcGlobalSearchTimer);
    window.__bcGlobalSearchTimer = setTimeout(render, 180);
  }
});

document.addEventListener("change", (e) => {
  if (e.target.matches("[data-owner-filter]")) { sessionStorage.setItem("owner-filter", e.target.value); render(); }
  if (e.target.matches("[data-report-type]")) { sessionStorage.setItem("report-type", e.target.value); render(); }
  if (e.target.matches("[data-decision-filter]")) { sessionStorage.setItem("decision-" + e.target.dataset.decisionFilter, e.target.value); render(); }
});

document.addEventListener("keydown", (e) => { if (e.key === "Escape" && document.querySelector("#modal")?.innerHTML.trim()) closeModal(); });

document.addEventListener("click", (e) => {
  const el = e.target.closest("button,a");
  if (!el) { if (e.target.classList?.contains("modal-backdrop")) closeModal(); return; }
  if (el.dataset.route) { location.hash = el.dataset.route; return; }
  if (el.dataset.open) { openModal(el.dataset.open); return; }
  if ("close" in el.dataset) { closeModal(); return; }
  if (el.dataset.decision) {
    const decision = state.decisions.find((x) => x.id === el.dataset.id);
    const task = DecisionEngine[el.dataset.decision](state, el.dataset.id);
    save(); render(); showActionConfirmation("Decision moved into execution", task, "A real task was created and the decision status was updated.");
    return;
  }
  if (el.dataset.decisionAction) {
    if (el.dataset.decisionAction === "dismiss" && !confirm("Dismiss this decision? This removes it from active execution.")) return;
    const id = el.dataset.id;
    const payload = {
      owner: document.querySelector(`[data-decision-owner="${id}"]`)?.value,
      deadline: document.querySelector(`[data-decision-deadline="${id}"]`)?.value,
      result: document.querySelector(`[data-decision-result="${id}"]`)?.value,
      lessonsLearned: document.querySelector(`[data-decision-lessons="${id}"]`)?.value
    };
    const res = DecisionEngine.action(state, id, el.dataset.decisionAction, payload);
    save(); render();
    if (res.task) showActionConfirmation("Decision action executed", res.task, "The decision updated localStorage, created execution work, and logged the timeline.");
    else toast("Decision updated and timeline logged.");
    return;
  }
  if (el.dataset.taskDone) { const task = state.tasks.find((x) => x.id === el.dataset.taskDone); WorkflowEngine.updateItem(state, "tasks", el.dataset.taskDone, { status: "Done" }); addTimeline("Task", `Completed: ${task?.title || "Task"}`, `Execution score updated after task completion.`, task?.owner, task?.impact); save(); toast("Task completed. Health score updated."); render(); return; }
  if (el.dataset.paid) { const invoice = state.finance.find((x) => x.id === el.dataset.paid); WorkflowEngine.updateItem(state, "finance", el.dataset.paid, { status: "Paid" }); addTimeline("Finance", `Collected invoice: ${invoice?.label || "Invoice"}`, `Cash position improved after marking invoice paid.`, "Jon Bell", invoice?.amount); save(); toast("Invoice marked paid. Finance health updated."); render(); return; }
  if (el.dataset.problem) {
    const problem = state.problems.find((x) => x.id === el.dataset.problem);
    if (el.dataset.problem !== "dynamic") WorkflowEngine.updateItem(state, "problems", el.dataset.problem, { status: "Resolved" });
    const task = WorkflowEngine.taskFromSignal(state, problem || { title: "Detected problem acknowledged", fix: "Validate detected risk and document next action.", owner: state.profile.ownerName, impact: 0 }, "Problem");
    addTimeline("Risk", `${problem ? "Resolved" : "Acknowledged"}: ${problem?.title || "Detected problem"}`, `Risk radar updated and an execution task was created.`, problem?.owner || state.profile.ownerName, problem?.impact || 0);
    save(); render(); showActionConfirmation(problem ? "Problem resolved" : "Detected problem acknowledged", task, "The risk status changed, health score was recalculated, and the action was logged to the Executive Timeline."); return;
  }
  if (el.dataset.opp) { const opp = state.opportunities.find((x) => x.id === el.dataset.opp); WorkflowEngine.updateItem(state, "opportunities", el.dataset.opp, { status: "Won" }); addTimeline("Opportunity", `Won: ${opp?.title || "Opportunity"}`, `Opportunity status updated and active opportunity index recalculated.`, opp?.owner, opp?.estimate); save(); toast("Opportunity marked won."); render(); return; }
  if (el.dataset.taskSignal) { const signal = JSON.parse(decodeURIComponent(el.dataset.taskSignal)); const task = WorkflowEngine.taskFromSignal(state, signal, signal.source || "Signal"); if (signal.id && String(signal.id).startsWith("opp-")) WorkflowEngine.updateItem(state, "opportunities", signal.id, { status: "Task Created" }); addTimeline(signal.source || "Action", `Created task: ${task.title}`, `Signal converted into an owned task.`, task.owner, task.impact); save(); render(); showActionConfirmation("Action converted to task", task, "The task is now in Daily Mission and the Executive Timeline has been updated."); return; }
  if (el.dataset.edit) { const [col, id] = el.dataset.edit.split(":"); openModal(col, state[col].find((x) => x.id === id)); return; }
  if (el.dataset.delete) { const [col, id] = el.dataset.delete.split(":"); if (!confirm("Delete this record? This cannot be undone.")) return; WorkflowEngine.deleteItem(state, col, id); addTimeline("Record", `Deleted ${col} record`, "A record was removed from the workspace.", state.profile.ownerName, 0); save(); toast("Record deleted."); render(); return; }
  if (el.dataset.export) { Exporter.download(`${el.dataset.export}.json`, JSON.stringify(state[el.dataset.export], null, 2)); return; }
  if (el.dataset.toggleAuto) { const rule = state.automations.find((x) => x.id === el.dataset.toggleAuto); rule.enabled = !rule.enabled; rule.status = rule.enabled ? "Enabled" : "Disabled"; rule.result = rule.enabled ? "Ready" : "Paused"; addTimeline("Automation", `${rule.enabled ? "Enabled" : "Disabled"} rule: ${rule.title || rule.name}`, "Automation rule status changed.", rule.assignedOwner || state.profile.ownerName, 0); save(); render(); return; }
  if (el.dataset.runAuto) { const res = AutomationEngine.run(state, el.dataset.runAuto); addTimeline("Automation", "Automation rule executed", `${res.created} task${res.created === 1 ? "" : "s"} created from rule logic.`, state.profile.ownerName, res.created); save(); toast("Automation rule completed. Timeline logged."); render(); return; }
  if (el.dataset.action === "run-automations") { const res = AutomationEngine.run(state); addTimeline("Automation", "Automation run completed", `${res.created} action task${res.created === 1 ? "" : "s"} created from active rules.`, state.profile.ownerName, res.created); save(); toast(`${res.created} automation tasks created. Health score updated.`); render(); return; }
  if (el.dataset.action === "briefing") { briefing = IntelligenceEngine.briefing(state); DecisionEngine.generate(state); toast("Morning Brief regenerated from Decision Engine."); render(); return; }
  if (el.dataset.action === "generate-decisions") { DecisionEngine.generate(state); DecisionEngine.health(state); addTimeline("Decision", "Decision Engine regenerated", "Stored business data was evaluated for executive decisions.", state.profile.ownerName, DecisionEngine.summary(state).expectedImpact); save(); toast("Decision Engine regenerated the queue."); render(); return; }
  if (el.dataset.action === "save-decision-meta") { const id = el.dataset.id; DecisionEngine.action(state, id, "review", { owner: document.querySelector(`[data-decision-owner="${id}"]`)?.value, deadline: document.querySelector(`[data-decision-deadline="${id}"]`)?.value }); save(); toast("Owner/deadline updated."); render(); return; }
  if (el.dataset.action === "add-decision-note") { const id = el.dataset.id; const note = document.querySelector(`[data-decision-note="${id}"]`)?.value || "Decision note added."; DecisionEngine.addNote(state, id, note); save(); toast("Decision note added."); render(); return; }
  if (el.dataset.action === "clear-search") { sessionStorage.removeItem("search"); render(); return; }
  if (el.dataset.action === "backup") { addTimeline("Backup", "JSON backup exported", "A local data backup was generated.", state.profile.ownerName, 0); save(); Exporter.download("business-commandos-backup.json", Storage.export(state)); render(); return; }
  if (el.dataset.action === "export-html") { addTimeline("Report", "HTML report exported", "Executive report exported for sharing or archive.", state.profile.ownerName, 0); save(); Exporter.download("business-commandos-report.html", ReportEngine.build(state, sessionStorage.getItem("report-type") || undefined), "text/html"); render(); return; }
  if (el.dataset.action === "print-report") { addTimeline("Report", "Report printed", "Printable executive report opened.", state.profile.ownerName, 0); save(); Exporter.print(ReportEngine.build(state, sessionStorage.getItem("report-type") || undefined)); render(); return; }
  if (el.dataset.action === "reset" && confirm("Restore the Business CommandOS Sample Dataset?")) { state = Storage.sample(); ensureCollections(); addTimeline("Reset", "Sample dataset restored", "Business CommandOS restored the commercial sample operating dataset.", state.profile.ownerName, 0); briefing = IntelligenceEngine.briefing(state); save(); toast("Sample Dataset restored. Timeline restarted."); render(); return; }
  if (el.dataset.action === "import") {
    const input = document.createElement("input"); input.type = "file"; input.accept = ".json,application/json";
    input.onchange = () => { const reader = new FileReader(); reader.onload = () => { state = Storage.import(reader.result); ensureCollections(); addTimeline("Import", "JSON backup restored", "A backup file was imported into local storage.", state.profile.ownerName, 0); briefing = IntelligenceEngine.briefing(state); save(); toast("Backup restored and timeline logged."); render(); }; reader.readAsText(input.files[0]); };
    input.click(); return;
  }
  if (el.dataset.commandAction) {
    const signal = JSON.parse(decodeURIComponent(el.dataset.commandAction));
    if (signal.commandType === "Decision" && signal.id) {
      const task = DecisionEngine.accept(state, signal.id);
      addTimeline("Today Command", `Accepted: ${signal.title}`, "Today Command Mode converted a decision into owned work.", signal.owner, signal.impact);
      save(); render(); showActionConfirmation("Today command accepted", task, "The decision is now an execution task.");
    } else if (signal.commandType === "Risk") {
      if (signal.id) WorkflowEngine.updateItem(state, "problems", signal.id, { status: "Resolved" });
      const task = WorkflowEngine.taskFromSignal(state, signal, "Today Command");
      addTimeline("Today Command", `Resolved risk: ${signal.title}`, "Risk status updated from Today Command Mode.", signal.owner, signal.impact);
      save(); render(); showActionConfirmation("Risk moved into execution", task, "The risk was resolved or acknowledged and a task was created.");
    } else {
      const task = WorkflowEngine.taskFromSignal(state, signal, "Today Command");
      if (signal.id) WorkflowEngine.updateItem(state, "opportunities", signal.id, { status: "Task Created" });
      addTimeline("Today Command", `Opportunity assigned: ${signal.title}`, "Opportunity converted into daily execution.", signal.owner, signal.estimate);
      save(); render(); showActionConfirmation("Opportunity assigned", task, "The opportunity is now visible in Daily Mission.");
    }
    return;
  }
  if (el.dataset.action === "restore-sample") {
    if (!confirm("Restore the Sample Workspace dataset?")) return;
    state = Storage.sample();
    ensureCollections();
    addTimeline("Workspace", "Sample Workspace restored", "Sample Dataset restored from Settings.", state.profile.ownerName, 0);
    save(); toast("Sample Workspace restored."); render(); return;
  }
  if (el.dataset.action === "clear-workspace") {
    if (!confirm("Clear current records and start a clean Real Workspace?")) return;
    state = Storage.clean(state.profile);
    ensureCollections();
    addTimeline("Workspace", "Real Workspace started", "Workspace cleared for real buyer data.", state.profile.ownerName, 0);
    save(); toast("Real Workspace started."); render(); return;
  }
  if (el.dataset.action === "reset-setup") {
    if (!confirm("Reset first-run setup?")) return;
    state.setup.completed = false;
    state.setup.completedAt = null;
    addTimeline("Workspace", "Setup reset", "First-run setup will be shown again.", state.profile.ownerName, 0);
    save(); toast("Setup reset."); render(); return;
  }
  if (el.dataset.action === "save-settings") {
    document.querySelectorAll("[data-setting]").forEach((field) => {
      if (field.dataset.setting === "departments") state.profile.departments = field.value.split(",").map((x) => x.trim()).filter(Boolean);
      else if (field.type === "checkbox") state.profile[field.dataset.setting] = field.checked;
      else state.profile[field.dataset.setting] = field.value;
    });
    save(); toast("Settings saved."); render();
  }
});

document.addEventListener("submit", (e) => {
  const setupForm = e.target.closest("[data-setup-form]");
  if (setupForm) {
    e.preventDefault();
    const values = Object.fromEntries(new FormData(setupForm).entries());
    const errors = validateValues("setup", values);
    if (errors.length) { showFormErrors(setupForm, errors); return; }
    const profile = { ...state.profile, businessName: values.businessName, businessType: values.businessType, currency: values.currency, teamSize: Number(values.teamSize), departments: values.departments.split(",").map((x) => x.trim()).filter(Boolean), monthlyRevenueTarget: Number(values.monthlyRevenueTarget), operatingGoal: values.operatingGoal };
    state = values.workspaceChoice === "clean" ? Storage.clean(profile) : Storage.sample();
    state.profile = { ...state.profile, ...profile };
    state.setup = { completed: true, completedAt: nowIso() };
    state.workspace = values.workspaceChoice === "clean" ? { mode: "real", label: "Real Workspace", sampleLoaded: false, createdAt: nowIso() } : { mode: "sample", label: "Sample Workspace", sampleLoaded: true, createdAt: nowIso() };
    addTimeline("Setup", "Setup completed", `Workspace created for ${profile.businessName} as ${state.workspace.label}.`, profile.ownerName || "Owner", 0);
    save(); toast("Setup completed."); location.hash = "#/command"; render(); return;
  }
  const form = e.target.closest("[data-form]");
  if (!form) return;
  e.preventDefault();
  const type = form.dataset.form;
  const values = Object.fromEntries(new FormData(form).entries());
  const errors = validateValues(type, values);
  if (errors.length) { showFormErrors(form, errors); return; }
  Object.keys(values).forEach((key) => { if (values[key] !== "" && !Number.isNaN(Number(values[key])) && ["amount", "value", "impact", "estimate", "confidence", "stock", "min", "cost", "price", "progress", "budget", "workload", "tasksAssigned", "completedTasks", "threshold"].includes(key)) values[key] = Number(values[key]); });
  if (type === "task") WorkflowEngine.addTask(state, values);
  else if (type === "automationRule") {
    const item = { ...values, id: form.dataset.id || uid("auto"), enabled: values.status !== "Disabled", status: values.status || "Enabled", result: "Ready", lastRun: "Not run" };
    if (form.dataset.id) WorkflowEngine.updateItem(state, "automations", form.dataset.id, item);
    else state.automations.unshift(item);
    addTimeline("Automation", `${form.dataset.id ? "Updated" : "Created"} rule: ${item.title}`, "Automation rule builder saved a rule.", item.assignedOwner || state.profile.ownerName, 0);
  }
  else if (type !== "automationRule") {
    const collection = type === "invoice" || type === "expense" ? "finance" : type === "opportunity" ? "opportunities" : type;
    const item = { ...values, id: form.dataset.id || uid(collection.slice(0, 3)), ...(type === "invoice" ? { type: "invoice" } : {}), ...(type === "expense" ? { type: "expense" } : {}) };
    if (form.dataset.id) WorkflowEngine.updateItem(state, collection, form.dataset.id, item);
    else state[collection].unshift(item);
  }
  save();
  addTimeline("Record", `${form.dataset.id ? "Updated" : "Created"} ${type}`, `Manual form submission saved to local storage.`, values.owner || state.profile.ownerName, values.impact || values.amount || values.estimate || 0);
  save();
  document.querySelector("#modal").innerHTML = "";
  toast("Record saved.");
  render();
});

window.BusinessCommandOS = { getState: () => state, resetSetup: () => { state.setup.completed = false; save(); render(); } };
Router.init(render);









