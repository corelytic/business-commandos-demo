import { IntelligenceEngine } from "./intelligence-engine.js";
import { DecisionEngine } from "./decision-engine.js";

const money = (n) => `$${Math.round(Number(n || 0)).toLocaleString()}`;
const ownerRows = (data) => data.employees.slice().sort((a, b) => b.workload - a.workload).slice(0, 6)
  .map((x) => `<tr><td>${x.name}</td><td>${x.department}</td><td>${x.workload}%</td><td>${x.tasksAssigned} assigned</td></tr>`).join("");

export const ReportEngine = {
  build(data, type = "Executive Operating Report") {
    const scores = IntelligenceEngine.scores(data);
    const decisionSummary = DecisionEngine.summary(data);
    const health = DecisionEngine.health(data);
    const topDecisions = decisionSummary.active.slice(0, 5);
    const completed = decisionSummary.completed.slice(0, 5);
    const briefing = IntelligenceEngine.briefing(data);
    const risks = IntelligenceEngine.detectedProblems(data).slice(0, 5);
    const opportunities = IntelligenceEngine.detectedOpportunities(data).sort((a, b) => b.estimate - a.estimate).slice(0, 5);
    const overdue = data.tasks.filter((x) => x.status !== "Done" && new Date(x.dueDate) <= new Date("2026-07-04")).slice(0, 8);
    const revenueTarget = Number(data.profile.monthlyRevenueTarget || 1);
    const progress = Math.round((scores.revenue / revenueTarget) * 100);
    const nextPlan = [...risks.slice(0, 3), ...opportunities.slice(0, 4)].slice(0, 7);
    const date = new Date().toISOString().slice(0, 10);
    return `
      <article class="print-report premium-report">
        <header class="report-header"><p>Business CommandOS / ${date}</p><h1>${type}</h1><strong>${data.profile.businessName}</strong><span>Filename: Business-CommandOS-${date}.html</span></header>
        <section><h2>Decision Summary</h2><p><strong>${decisionSummary.totalActive}</strong> active decisions, <strong>${decisionSummary.needsApproval}</strong> needing approval, <strong>${decisionSummary.needsAssignment}</strong> needing assignment, and <strong>${money(decisionSummary.expectedImpact)}</strong> expected impact.</p><ol>${topDecisions.map((x) => `<li><strong>${x.title}</strong> - ${x.status}, score ${x.impactScore}/100, owner ${x.owner}, impact ${money(x.expectedFinancialImpact)}</li>`).join("")}</ol></section>
        <section><h2>Business Health Summary</h2><p>Overall health is <strong>${health.overall}/100</strong>. ${health.explanation}</p><table><thead><tr><th>Area</th><th>Score</th><th>Why</th><th>Next action</th></tr></thead><tbody>${Object.entries(health.categories).map(([name, x]) => `<tr><td>${name}</td><td>${x.score}</td><td>${x.explanation}</td><td>${x.topImprovementAction}</td></tr>`).join("")}</tbody></table></section>
        <section><h2>Cash Position and Revenue Progress</h2><p>Revenue: <strong>${money(scores.revenue)}</strong>. Expenses: <strong>${money(scores.expenses)}</strong>. Profit view: <strong>${money(scores.profit)}</strong>. Overdue receivables: <strong>${money(scores.overdueValue)}</strong>. Monthly target progress: <strong>${progress}%</strong> of ${money(revenueTarget)}.</p></section>
        <section><h2>Top 5 Risks</h2><ol>${risks.map((x) => `<li><strong>${x.title}</strong> - ${x.owner}, impact ${money(x.impact)}. Recommended: ${x.fix}</li>`).join("")}</ol></section>
        <section><h2>Top 5 Opportunities</h2><ol>${opportunities.map((x) => `<li><strong>${x.title}</strong> - ${x.owner}, estimate ${money(x.estimate)} at ${x.confidence}% confidence. Next: ${x.action}</li>`).join("")}</ol></section>
        <section><h2>Overdue Tasks</h2>${overdue.length ? `<ul>${overdue.map((x) => `<li>${x.title} - ${x.owner}, due ${x.dueDate}, priority ${x.priority}</li>`).join("")}</ul>` : "<p>No overdue tasks.</p>"}</section>
        <section><h2>Owner Accountability</h2><table><thead><tr><th>Owner</th><th>Department</th><th>Workload</th><th>Tasks</th></tr></thead><tbody>${ownerRows(data)}</tbody></table></section>
        <section><h2>Next 7-Day Action Plan</h2><ol>${nextPlan.map((x) => `<li>${x.fix || x.action || x.title} <em>Owner: ${x.owner}</em></li>`).join("")}</ol></section>
        <section><h2>Completed and Verified Decisions</h2>${completed.length ? `<ol>${completed.map((x) => `<li><strong>${x.title}</strong> - ${x.status}. Result: ${x.result || "Result captured in workspace"}.</li>`).join("")}</ol>` : "<p>No completed decisions yet.</p>"}</section>
        <section><h2>Department Accountability</h2><table><thead><tr><th>Department</th><th>Open decisions</th><th>Expected impact</th></tr></thead><tbody>${[...new Set(decisionSummary.active.map((x) => x.department))].map((dept) => `<tr><td>${dept}</td><td>${decisionSummary.active.filter((x) => x.department === dept).length}</td><td>${money(sum(decisionSummary.active.filter((x) => x.department === dept), (x) => x.expectedFinancialImpact))}</td></tr>`).join("")}</tbody></table></section>
        <section><h2>Next 7-Day Decision Plan</h2><ol>${decisionSummary.active.slice(0, 7).map((x) => `<li>${x.recommendedAction} <em>Owner: ${x.owner}; deadline ${x.deadline}</em></li>`).join("")}</ol></section>
        <section><h2>Timeline Highlights</h2><ul>${(data.decisionTimeline || data.timeline || []).slice(0, 6).map((x) => `<li>${x.title || x.status}: ${x.note || x.detail || ""}</li>`).join("")}</ul></section>
        <section><h2>Automation Insights</h2><p>${(data.automationLogs || []).length} automation log entries. Latest: ${(data.automationLogs || [])[0]?.ruleName || "No automation runs yet"}.</p><ul>${(data.reportNotes || []).slice(0, 5).map((x) => `<li>${x.title}: ${x.note}</li>`).join("")}</ul></section>
        <section><h2>Management Recommendations</h2><ul>${briefing.actions.map((x) => `<li>${x}</li>`).join("")}<li>Review the automation log weekly and convert repeated signals into permanent operating rules.</li><li>Use the Activity Log to audit owner follow-through before the next management meeting.</li></ul></section>
      </article>`;
  }
};
