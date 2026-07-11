import { freshSeed } from "./data.js";
import { DecisionEngine } from "./decision-engine.js";

const KEY = "business-commandos-v1";

function defaults(data = {}) {
  const seed = freshSeed();
  const merged = { ...seed, ...data };
  merged.profile = {
    ...seed.profile,
    ...(data.profile || {}),
    businessName: data.profile?.businessName || seed.profile.businessName,
    ownerName: data.profile?.ownerName || seed.profile.ownerName,
    businessType: data.profile?.businessType || "Retail and distribution",
    teamSize: data.profile?.teamSize || 8,
    monthlyRevenueTarget: Number(data.profile?.monthlyRevenueTarget || 450000),
    operatingGoal: data.profile?.operatingGoal || "Protect cash, prioritize execution, and close high-value opportunities"
  };
  merged.workspace = {
    mode: data.workspace?.mode || "sample",
    label: data.workspace?.label || "Sample Workspace",
    sampleLoaded: data.workspace?.sampleLoaded ?? true,
    createdAt: data.workspace?.createdAt || new Date().toISOString()
  };
  merged.setup = {
    completed: data.setup?.completed ?? false,
    completedAt: data.setup?.completedAt || null
  };
  merged.departments = data.departments || merged.profile.departments || seed.profile.departments;
  merged.teamMembers = data.teamMembers || data.employees || seed.employees;
  merged.companySettings = data.companySettings || merged.profile;
  merged.workspaceMode = data.workspaceMode || merged.workspace.mode;
  merged.automationLogs = data.automationLogs || [];
  merged.reportNotes = data.reportNotes || [];
  merged.reportHistory = data.reportHistory || [];
  merged.decisionTimeline = data.decisionTimeline || [];
  merged.activityLog = data.activityLog || data.timeline || seed.timeline || [];
  merged.timeline = data.timeline || merged.activityLog;
  merged.automations = (data.automations || data.automationRules || seed.automations).map((rule) => ({
    triggerType: "Existing rule",
    conditionMetric: "Operational signal",
    operator: ">",
    threshold: 0,
    actionType: rule.action || "Create task",
    assignedOwner: rule.assignedOwner || rule.owner || "Maya Bennett",
    priority: rule.priority || "High",
    status: rule.status || (rule.enabled ? "Enabled" : "Disabled"),
    createsDecision: rule.createsDecision ?? true,
    ...rule
  }));
  merged.automationRules = merged.automations;
  DecisionEngine.generate(merged);
  DecisionEngine.health(merged);
  return merged;
}

export const Storage = {
  load() {
    const raw = localStorage.getItem(KEY);
    if (!raw) {
      const data = defaults(freshSeed());
      this.save(data);
      return data;
    }
    try {
      const data = defaults(JSON.parse(raw));
      this.save(data);
      return data;
    } catch (error) {
      console.warn("Business CommandOS storage reset after invalid backup.", error);
      return this.reset();
    }
  },
  save(data) {
    localStorage.setItem(KEY, JSON.stringify(defaults(data)));
    return data;
  },
  reset() {
    const data = defaults(freshSeed());
    data.setup.completed = false;
    data.setup.completedAt = null;
    this.save(data);
    return data;
  },
  sample() {
    const data = defaults(freshSeed());
    data.setup.completed = true;
    data.setup.completedAt = new Date().toISOString();
    data.workspace = { mode: "sample", label: "Sample Workspace", sampleLoaded: true, createdAt: new Date().toISOString() };
    this.save(data);
    return data;
  },
  clean(profile = {}) {
    const seed = defaults(freshSeed());
    const data = defaults({
      profile: { ...seed.profile, ...profile },
      customers: [],
      tasks: [],
      finance: [],
      inventory: [],
      projects: [],
      opportunities: [],
      problems: [],
      decisions: [],
      timeline: [],
      activityLog: [],
      automationLogs: [],
      reportNotes: [],
      employees: seed.employees,
      automations: [],
      automationRules: [],
      decisionTimeline: [],
      healthEngine: {},
      reportHistory: [],
      workspace: { mode: "real", label: "Real Workspace", sampleLoaded: false, createdAt: new Date().toISOString() },
      setup: { completed: true, completedAt: new Date().toISOString() }
    });
    this.save(data);
    return data;
  },
  export(data) {
    return JSON.stringify({ exportedAt: new Date().toISOString(), product: "Business CommandOS", data: defaults(data) }, null, 2);
  },
  import(json) {
    const parsed = JSON.parse(json);
    const data = defaults(parsed.data || parsed);
    this.save(data);
    return this.load();
  }
};
