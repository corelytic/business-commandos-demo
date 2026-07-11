const today = new Date("2026-06-30T09:00:00");
const daysBetween = (date) => Math.floor((today - new Date(date + "T00:00:00")) / 86400000);
const clamp = (n) => Math.max(0, Math.min(100, Math.round(n)));
const sum = (items, fn) => items.reduce((total, item) => total + fn(item), 0);

export const IntelligenceEngine = {
  scores(data) {
    const overdue = data.finance.filter((x) => x.type === "invoice" && x.status === "Overdue");
    const invoices = data.finance.filter((x) => x.type === "invoice");
    const revenue = sum(invoices, (x) => x.amount);
    const expenses = sum(data.finance.filter((x) => x.type === "expense"), (x) => x.amount);
    const lowStock = data.inventory.filter((x) => x.stock < x.min).length;
    const deadStock = data.inventory.filter((x) => x.status === "Dead stock").length;
    const delayed = data.projects.filter((x) => x.status === "Delayed" || (new Date(x.deadline) < today && x.progress < 80)).length;
    const overloaded = data.employees.filter((x) => x.workload > 85).length;
    const openTasks = data.tasks.filter((x) => x.status !== "Done");
    const urgentTasks = openTasks.filter((x) => x.priority === "Urgent" || x.priority === "High").length;
    const openProblems = data.problems.filter((x) => x.status !== "Resolved");
    const resolvedProblems = data.problems.filter((x) => x.status === "Resolved").length;
    const completedTasks = data.tasks.filter((x) => x.status === "Done").length;
    const paidInvoices = data.finance.filter((x) => x.type === "invoice" && x.status === "Paid").length;
    const automationRuns = data.automations.filter((x) => x.lastRun && x.lastRun !== "Not run").length;
    const executionLift = Math.min(10, completedTasks * 0.8 + resolvedProblems * 1.4 + automationRuns * 1.2 + paidInvoices * 0.7);
    const finance = clamp(88 - overdue.length * 16 - (expenses / Math.max(revenue, 1)) * 28 + paidInvoices * 2 + automationRuns);
    const sales = clamp(74 + data.opportunities.filter((x) => x.status === "Open").length * 2 - data.customers.filter((x) => x.status.includes("risk") || x.status === "Inactive").length * 7 + executionLift * 0.4);
    const inventory = clamp(92 - lowStock * 8 - deadStock * 6 + automationRuns * 1.2);
    const operations = clamp(86 - delayed * 14 - urgentTasks * 1.8 - openProblems.length * 1.4 + resolvedProblems * 2 + automationRuns * 1.3);
    const hr = clamp(90 - overloaded * 13);
    const execution = clamp(100 - (openTasks.length / Math.max(data.tasks.length, 1)) * 38 - urgentTasks * 2 + executionLift);
    const risk = clamp(100 - ((finance + inventory + operations + hr) / 4));
    const opportunity = clamp(sum(data.opportunities.filter((x) => x.status === "Open"), (x) => x.confidence) / Math.max(data.opportunities.filter((x) => x.status === "Open").length, 1));
    const overall = clamp((finance + sales + inventory + operations + hr + execution) / 6 - risk * 0.12 + opportunity * 0.08);
    return { overall, finance, sales, inventory, operations, hr, execution, risk, opportunity, revenue, expenses, profit: revenue - expenses, overdueValue: sum(overdue, (x) => x.amount), openProblems: openProblems.length, completedTasks, automationRuns };
  },
  departmentHealth(data) {
    const scores = this.scores(data);
    return [
      ["Finance", scores.finance, "Collections and expense control"],
      ["Sales", scores.sales, "Pipeline and VIP follow-through"],
      ["Inventory", scores.inventory, "Stock coverage and margin quality"],
      ["Operations", scores.operations, "Projects, delivery, and task flow"],
      ["HR", scores.hr, "Workload balance and reassignment capacity"]
    ];
  },
  topPriority(data) {
    return [...data.decisions].filter((x) => x.status !== "Done" && x.status !== "Ignored").sort((a, b) => b.impact - a.impact)[0] || data.decisions[0];
  },
  detectedProblems(data) {
    const dynamic = [];
    data.finance.filter((x) => x.status === "Overdue").forEach((x) => dynamic.push({ title: `Collect overdue invoice: ${x.label}`, severity: daysBetween(x.dueDate) > 14 ? "Critical" : "High", cause: `${daysBetween(x.dueDate)} days overdue`, impact: x.amount, fix: "Call customer, confirm payment date, and escalate if no commitment.", owner: "Jon Bell", deadline: "2026-06-30", status: "Open" }));
    data.inventory.filter((x) => x.stock < x.min).forEach((x) => dynamic.push({ title: `Reorder ${x.item}`, severity: x.stock < x.min / 2 ? "High" : "Medium", cause: `${x.stock} on hand vs ${x.min} minimum`, impact: Math.round((x.price - x.cost) * Math.min(x.monthlySales, x.min)), fix: "Create purchase task and check supplier ETA.", owner: "Iris Cole", deadline: "2026-07-01", status: "Open" }));
    data.projects.filter((x) => x.status === "Delayed").forEach((x) => dynamic.push({ title: `Recover delayed project: ${x.name}`, severity: "High", cause: x.risk, impact: x.budget, fix: "Send revised timeline and unblock owner.", owner: x.owner, deadline: "2026-07-01", status: "Open" }));
    data.employees.filter((x) => x.workload > 85).forEach((x) => dynamic.push({ title: `Reduce workload for ${x.name}`, severity: "High", cause: `${x.workload} percent workload`, impact: 5400, fix: "Move low-specialty work to available teammates.", owner: "Rina Patel", deadline: "2026-06-30", status: "Open" }));
    return [...data.problems.filter((x) => x.status !== "Resolved"), ...dynamic].slice(0, 14);
  },
  detectedOpportunities(data) {
    const highMargin = data.inventory.filter((x) => (x.price - x.cost) / x.price > 0.58 && x.stock > x.min);
    const dynamic = highMargin.map((x) => ({ title: `Promote ${x.item}`, estimate: Math.round((x.price - x.cost) * x.monthlySales * 0.45), difficulty: "Low", priority: "Medium", confidence: 74, action: "Add to VIP reorder campaign this week.", owner: "Theo Grant", status: "Open" }));
    return [...data.opportunities.filter((x) => x.status !== "Won" && x.status !== "Task Created"), ...dynamic].slice(0, 12);
  },
  todayCommand(data) {
    const risks = this.detectedProblems(data).slice(0, 3);
    const opportunities = this.detectedOpportunities(data).sort((a, b) => b.estimate - a.estimate).slice(0, 3);
    const decisions = [...data.decisions].filter((x) => x.status === "Recommended" || x.status === "Accepted").sort((a, b) => b.impact - a.impact);
    const overdueTasks = data.tasks.filter((x) => x.status !== "Done" && new Date(x.dueDate) <= today).sort((a, b) => b.impact - a.impact);
    const actions = [
      ...decisions.slice(0, 2).map((x) => ({ ...x, commandType: "Decision", cta: "Accept" })),
      ...risks.slice(0, 2).map((x) => ({ ...x, commandType: "Risk", cta: "Resolve" })),
      ...opportunities.slice(0, 1).map((x) => ({ ...x, commandType: "Opportunity", cta: "Create Task" }))
    ].slice(0, 5);
    return { actions, risks, opportunities, overdueTasks, workload: data.employees.sort((a, b) => b.workload - a.workload).slice(0, 4) };
  },
  briefing(data) {
    const scores = this.scores(data);
    const priority = this.topPriority(data);
    const risk = this.detectedProblems(data)[0];
    const opportunity = this.detectedOpportunities(data).sort((a, b) => b.estimate - a.estimate)[0];
    const workload = data.employees.filter((x) => x.workload > 85).map((x) => x.name).join(", ") || "No overload detected";
    return {
      changed: `${data.tasks.filter((x) => x.status === "Done").length} tasks completed, ${data.finance.filter((x) => x.status === "Overdue").length} invoices still overdue, and ${data.inventory.filter((x) => x.stock < x.min).length} SKUs under minimum stock.`,
      attention: priority.title,
      opportunity: opportunity.title,
      risk: risk.title,
      actions: [priority.action, opportunity.action, risk.fix],
      revenueImpact: opportunity.estimate || opportunity.impact || 0,
      savingsImpact: scores.expenses > 20000 ? Math.round(scores.expenses * 0.1) : 4200,
      workload,
      inventory: data.inventory.filter((x) => x.stock < x.min).map((x) => x.item).slice(0, 3).join(", "),
      finance: `$${scores.overdueValue.toLocaleString()} overdue receivables require action.`,
      customers: data.customers.filter((x) => x.status === "Inactive" || x.status.includes("risk")).map((x) => `${x.company}: ${x.nextAction}`).slice(0, 3)
    };
  },
  simulations(data) {
    const scores = this.scores(data);
    return [
      { title: "Collect overdue invoices", before: `$${scores.overdueValue.toLocaleString()} overdue`, after: `$0 overdue`, impact: scores.overdueValue, risk: "Low", recommendation: "Run a same-day collection sprint before approving noncritical spend." },
      { title: "Reduce expenses by 10 percent", before: `$${scores.expenses.toLocaleString()} expenses`, after: `$${Math.round(scores.expenses * 0.9).toLocaleString()} expenses`, impact: Math.round(scores.expenses * 0.1), risk: "Medium", recommendation: "Start with freight, overtime, and campaign spend before touching growth channels." },
      { title: "Increase product margin by 5 percent", before: "Current blended margin", after: "5 percent margin lift", impact: 14800, risk: "Medium", recommendation: "Apply only to high-demand SKUs with low complaint risk." },
      { title: "Complete delayed projects", before: `${data.projects.filter((x) => x.status === "Delayed").length} delayed`, after: "0 delayed", impact: 8900, risk: "Low", recommendation: "Reset owners, dates, and customer expectations today." },
      { title: "Reassign overloaded employees", before: `${data.employees.filter((x) => x.workload > 85).length} overloaded`, after: "Balanced capacity", impact: 5400, risk: "Low", recommendation: "Move two operational tasks to available support capacity." }
    ];
  }
};
