export const uid = (prefix) => `${prefix}-${Date.now()}-${Math.random().toString(16).slice(2, 7)}`;

export const WorkflowEngine = {
  addTask(data, task) {
    const created = { id: uid("tsk"), title: task.title || "New action", owner: task.owner || "Maya Bennett", department: task.department || "Executive", priority: task.priority || "Medium", dueDate: task.dueDate || new Date().toISOString().slice(0, 10), status: "Open", source: task.source || "Manual", impact: Number(task.impact || 0) };
    data.tasks.unshift(created);
    return created;
  },
  updateItem(data, collection, id, patch) {
    data[collection] = data[collection].map((item) => item.id === id ? { ...item, ...patch } : item);
    return data;
  },
  deleteItem(data, collection, id) {
    data[collection] = data[collection].filter((item) => item.id !== id);
    return data;
  },
  taskFromSignal(data, signal, source) {
    return this.addTask(data, { title: signal.action || signal.fix || signal.title, owner: signal.owner, department: source === "Opportunity" ? "Sales" : source === "Problem" ? "Operations" : signal.category || "Executive", priority: signal.severity === "Critical" ? "Urgent" : signal.priority || "High", dueDate: signal.deadline || signal.dueDate || new Date().toISOString().slice(0, 10), source, impact: signal.estimate || signal.impact || 0 });
  }
};
