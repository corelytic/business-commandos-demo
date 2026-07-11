import { WorkflowEngine } from "./workflow-engine.js";
import { DecisionEngine } from "./decision-engine.js";

const autoSum = (items, fn) => items.reduce((total, item) => total + Number(fn(item) || 0), 0);
const autoCompare = (actual, operator, threshold) => {
  const value = Number(threshold || 0);
  if (operator === "<") return actual < value;
  if (operator === "<=") return actual <= value;
  if (operator === ">=") return actual >= value;
  if (operator === "=") return actual === value;
  return actual > value;
};

function automationDecisionId(rule) {
  return "dec-auto-" + String(rule.id || rule.title || rule.name).toLowerCase().replace(/[^a-z0-9]+/g, "-");
}

function createAutomationDecision(data, rule, actual) {
  DecisionEngine.generate(data);
  const id = automationDecisionId(rule);
  const existing = data.decisions.find((x) => x.id === id);
  const decision = {
    id,
    title: rule.title || rule.name || "Automation-triggered decision",
    category: rule.conditionMetric === "cash" || rule.conditionMetric === "expenses" ? "Cash" : rule.conditionMetric === "lowInventory" ? "Inventory" : rule.conditionMetric === "revenueProgress" ? "Revenue" : "Operations",
    department: rule.conditionMetric === "lowInventory" ? "Purchasing" : rule.conditionMetric === "followupsDue" ? "Customer Success" : "Executive",
    severity: rule.priority === "Urgent" ? "Critical" : rule.priority || "High",
    confidence: 82,
    expectedFinancialImpact: Number(rule.threshold || actual || 0),
    urgency: "Today",
    reason: "Automation matched " + (rule.conditionMetric || "metric") + " with actual value " + actual + ".",
    evidence: ["Rule: " + (rule.title || rule.name), "Metric: " + (rule.conditionMetric || "operational"), "Actual value: " + actual],
    supportingMetrics: { automationActual: actual, automationThreshold: Number(rule.threshold || 0) },
    recommendedAction: rule.actionType === "Add report note" ? "Review report note and decide whether to assign execution." : actionTitle(rule, actual),
    alternativeActions: ["Assign owner manually from Decision Center", "Adjust automation threshold if this should not create a decision"],
    owner: rule.assignedOwner || "Maya Bennett",
    deadline: "2026-07-06",
    status: existing?.status || "detected",
    createdAt: existing?.createdAt || new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    completedAt: existing?.completedAt || null,
    result: existing?.result || "",
    lessonsLearned: existing?.lessonsLearned || "",
    timeline: existing?.timeline || []
  };
  if (existing) Object.assign(existing, decision); else data.decisions.unshift(decision);
  return id;
}

function metricValue(data, metric) {
  const invoices = data.finance.filter((x) => x.type === "invoice");
  const expenses = data.finance.filter((x) => x.type === "expense");
  const revenue = autoSum(invoices, (x) => x.amount);
  const expenseTotal = autoSum(expenses, (x) => x.amount);
  const overdueTasks = data.tasks.filter((x) => x.status !== "Done" && new Date(x.dueDate) <= new Date("2026-07-04")).length;
  const lowStock = data.inventory.filter((x) => x.stock < x.min).length;
  const followups = data.customers.filter((x) => x.status === "Follow-up" || x.status === "Inactive" || x.status.includes("risk")).length;
  const target = Number(data.profile.monthlyRevenueTarget || 1);
  const values = {
    cash: revenue - expenseTotal,
    overdueTasks,
    lowInventory: lowStock,
    followupsDue: followups,
    revenueProgress: Math.round((revenue / target) * 100),
    expenses: expenseTotal
  };
  return values[metric] ?? 0;
}

function actionTitle(rule, actual) {
  if (rule.actionType === "Add alert") return `Review alert: ${rule.title || rule.name}`;
  if (rule.actionType === "Assign owner") return `Owner follow-up: ${rule.title || rule.name}`;
  if (rule.actionType === "Add report note") return `Report note: ${rule.title || rule.name}`;
  if (rule.actionType === "Mark as priority") return `Priority action: ${rule.title || rule.name}`;
  return `${rule.title || rule.name}: metric at ${actual}`;
}

export const AutomationEngine = {
  run(data, ruleId = null) {
    data.automationLogs ||= [];
    data.reportNotes ||= [];
    const rules = data.automations.filter((x) => (x.enabled !== false) && x.status !== "Disabled" && (!ruleId || x.id === ruleId));
    let created = 0;
    const runAt = new Date().toISOString();
    rules.forEach((rule) => {
      let matched = false;
      let actual = 0;
      if (rule.id === "auto-1") {
        const overdue = data.finance.filter((x) => x.status === "Overdue");
        overdue.forEach((x) => { WorkflowEngine.addTask(data, { title: `Collect overdue invoice: ${x.label}`, owner: rule.assignedOwner || "Jon Bell", department: "Finance", priority: rule.priority || "High", source: "Automation", impact: x.amount }); created++; });
        matched = overdue.length > 0; actual = overdue.length;
      } else if (rule.id === "auto-2") {
        const low = data.inventory.filter((x) => x.stock < x.min);
        low.forEach((x) => { WorkflowEngine.addTask(data, { title: `Reorder ${x.item}`, owner: rule.assignedOwner || "Iris Cole", department: "Purchasing", priority: rule.priority || "High", source: "Automation", impact: (x.price - x.cost) * x.monthlySales }); created++; });
        matched = low.length > 0; actual = low.length;
      } else if (rule.id === "auto-3") {
        const delayed = data.projects.filter((x) => x.status === "Delayed");
        delayed.forEach((x) => { WorkflowEngine.addTask(data, { title: `Recover delayed project: ${x.name}`, owner: x.owner, department: "Operations", priority: rule.priority || "High", source: "Automation", impact: x.budget }); created++; });
        matched = delayed.length > 0; actual = delayed.length;
      } else if (rule.id === "auto-4") {
        const inactive = data.customers.filter((x) => x.status === "Inactive");
        inactive.forEach((x) => { WorkflowEngine.addTask(data, { title: `Win back inactive customer: ${x.company}`, owner: x.owner, department: "Customer Success", priority: rule.priority || "Medium", source: "Automation", impact: x.value * 0.18 }); created++; });
        matched = inactive.length > 0; actual = inactive.length;
        if (matched) createAutomationDecision(data, rule, actual);
      } else {
        actual = metricValue(data, rule.conditionMetric);
        matched = autoCompare(actual, rule.operator || ">", rule.threshold);
        let affectedDecisionId = null;
        if (matched) {
          affectedDecisionId = createAutomationDecision(data, rule, actual);

          if (rule.actionType === "Add report note") {
            data.reportNotes.unshift({ id: `note-${Date.now()}`, at: runAt, title: rule.title || rule.name, note: `Automation matched ${rule.conditionMetric}: ${actual}`, owner: rule.assignedOwner || "Maya Bennett" });
          } else {
            WorkflowEngine.addTask(data, { title: actionTitle(rule, actual), owner: rule.assignedOwner || "Maya Bennett", department: "Executive", priority: rule.priority || "Medium", source: "Automation", impact: Number(rule.threshold || 0) });
            created++;
          }
        }
      }
      rule.lastRun = new Date().toLocaleString();
      rule.result = matched ? `Matched: ${actual}; actions created this run` : `No match: ${actual}`;
      const affectedDecision = data.decisions.find((x) => x.id === automationDecisionId(rule));
      data.automationLogs.unshift({ id: `alog-${Date.now()}-${Math.random().toString(16).slice(2)}`, at: runAt, ruleId: rule.id, ruleName: rule.title || rule.name, matched, actual, action: rule.actionType || rule.action, created, decisionId: affectedDecision?.id || null, affectedDecisionTitle: affectedDecision?.title || "" });
    });
    return { data, created };
  }
};

