export const routes = [
  ["#/today", "Today Command"],
  ["#/command", "Command"],
  ["#/briefing", "Morning Briefing"],
  ["#/decisions", "Decisions"],
  ["#/problems", "Problem Radar"],
  ["#/opportunities", "Opportunities"],
  ["#/missions", "Daily Mission"],
  ["#/customers", "Customer Command"],
  ["#/finance", "Finance"],
  ["#/inventory", "Inventory"],
  ["#/projects", "Projects"],
  ["#/team", "Team"],
  ["#/automation", "Automation"],
  ["#/simulation", "Simulation"],
  ["#/timeline", "Activity Log"],
  ["#/reports", "Reports"],
  ["#/settings", "Settings"]
];

export const Router = {
  init(render) {
    window.addEventListener("hashchange", render);
    render();
  },
  current() {
    if (!location.hash || location.hash === "#/start") return "#/start";
    if (location.hash.startsWith("#/decision/")) return location.hash;
    return routes.some(([hash]) => hash === location.hash) ? location.hash : "#/today";
  }
};
