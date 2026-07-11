export const seedData = {
  profile: {
    businessName: "NovaTrade Operations Group",
    ownerName: "Maya Bennett",
    currency: "USD",
    theme: "executive",
    notifications: true,
    departments: ["Executive", "Sales", "Finance", "Operations", "Purchasing", "Customer Success", "HR"]
  },
  customers: [
    { id: "cus-1", name: "Elena Ward", company: "Atlas Retail Group", type: "VIP", value: 284600, lastContact: "2026-06-26", nextAction: "Send multi-location replenishment proposal", status: "Active", owner: "Nadia Flores", notes: "High repeat order cadence across 38 retail locations." },
    { id: "cus-2", name: "Omar Haddad", company: "Cedar Hospitality", type: "Account", value: 38500, lastContact: "2026-05-18", nextAction: "Schedule loyalty review", status: "Follow-up", owner: "Theo Grant", notes: "Buying paused after supplier delay." },
    { id: "cus-3", name: "Priya Shah", company: "UrbanNest Living", type: "VIP", value: 429400, lastContact: "2026-06-29", nextAction: "Close national bundle rollout quote", status: "Negotiating", owner: "Nadia Flores", notes: "Interested in higher-margin storage bundles for 22 stores." },
    { id: "cus-4", name: "Marcus Lee", company: "Northline Office Supply", type: "Wholesale", value: 61500, lastContact: "2026-06-10", nextAction: "Collect overdue invoice", status: "Payment risk", owner: "Jon Bell", notes: "Invoice aging past 14 days." },
    { id: "cus-5", name: "Sofia Costa", company: "Brio Marketplaces", type: "Partner", value: 45200, lastContact: "2026-06-22", nextAction: "Confirm fall promo pack", status: "Active", owner: "Theo Grant", notes: "Open to co-funded campaign." },
    { id: "cus-6", name: "Daniel Brooks", company: "PeakFit Studios", type: "Account", value: 27600, lastContact: "2026-04-21", nextAction: "Win-back call", status: "Inactive", owner: "Nadia Flores", notes: "No order in 60 days; likely needs new bundle." },
    { id: "cus-7", name: "Aisha Moreno", company: "FreshCart Local", type: "Wholesale", value: 74100, lastContact: "2026-06-25", nextAction: "Upsell weekly replenishment", status: "Active", owner: "Theo Grant", notes: "Demand spike on eco packaging." },
    { id: "cus-8", name: "Victor Chen", company: "Lumina Workspace", type: "Account", value: 35800, lastContact: "2026-06-05", nextAction: "Resolve support issue", status: "At risk", owner: "Mira Stone", notes: "Complained about delayed delivery." },
    { id: "cus-9", name: "Grace Allen", company: "HomeCraft Depot", type: "VIP", value: 398300, lastContact: "2026-06-28", nextAction: "Approve volume pricing", status: "Active", owner: "Nadia Flores", notes: "Largest Q3 pipeline opportunity with national replenishment potential." },
    { id: "cus-10", name: "Samir Khan", company: "Vector Events", type: "Project", value: 22400, lastContact: "2026-06-17", nextAction: "Send revised quote", status: "Negotiating", owner: "Theo Grant", notes: "Needs fast turnaround for July event." },
    { id: "cus-11", name: "Laura Mills", company: "BluePeak Clinics", type: "Account", value: 31100, lastContact: "2026-05-30", nextAction: "Follow up on reorder", status: "Follow-up", owner: "Mira Stone", notes: "Strong fit for subscription offer." },
    { id: "cus-12", name: "Henry Novak", company: "MetroBuild Services", type: "Wholesale", value: 56800, lastContact: "2026-06-13", nextAction: "Confirm payment plan", status: "Payment risk", owner: "Jon Bell", notes: "Cash cycle slow but historically reliable." }
  ],
  tasks: [
    { id: "tsk-1", title: "Call Northline about overdue balance", owner: "Jon Bell", department: "Finance", priority: "High", dueDate: "2026-06-30", status: "Open", source: "Invoice", impact: 18400 },
    { id: "tsk-2", title: "Approve rush purchase for bamboo trays", owner: "Iris Cole", department: "Purchasing", priority: "Urgent", dueDate: "2026-06-30", status: "Open", source: "Inventory", impact: 9600 },
    { id: "tsk-3", title: "Send UrbanNest bundle proposal", owner: "Nadia Flores", department: "Sales", priority: "High", dueDate: "2026-07-01", status: "Open", source: "Opportunity", impact: 23200 },
    { id: "tsk-4", title: "Reassign two fulfillment tasks from Leo", owner: "Rina Patel", department: "HR", priority: "High", dueDate: "2026-06-30", status: "Open", source: "Workload", impact: 5400 },
    { id: "tsk-5", title: "Audit freight surcharge spike", owner: "Jon Bell", department: "Finance", priority: "Medium", dueDate: "2026-07-02", status: "Open", source: "Expense", impact: 4200 },
    { id: "tsk-6", title: "Close Cedar Hospitality support loop", owner: "Mira Stone", department: "Customer Success", priority: "Medium", dueDate: "2026-07-01", status: "Open", source: "CRM", impact: 7800 },
    { id: "tsk-7", title: "Confirm supplier ETA for steel racks", owner: "Iris Cole", department: "Purchasing", priority: "High", dueDate: "2026-06-30", status: "Open", source: "Supplier", impact: 6800 },
    { id: "tsk-8", title: "Review Q3 price lift on organizer kits", owner: "Maya Bennett", department: "Executive", priority: "Medium", dueDate: "2026-07-03", status: "Open", source: "Margin", impact: 12600 },
    { id: "tsk-9", title: "Update delayed showroom rollout plan", owner: "Leo Park", department: "Operations", priority: "High", dueDate: "2026-07-01", status: "Open", source: "Project", impact: 8900 },
    { id: "tsk-10", title: "Prepare daily executive briefing", owner: "Maya Bennett", department: "Executive", priority: "High", dueDate: "2026-06-30", status: "Open", source: "Briefing", impact: 0 },
    { id: "tsk-11", title: "Win-back PeakFit Studios", owner: "Nadia Flores", department: "Sales", priority: "Medium", dueDate: "2026-07-04", status: "Open", source: "CRM", impact: 9400 },
    { id: "tsk-12", title: "Ship FreshCart replenishment estimate", owner: "Theo Grant", department: "Sales", priority: "Medium", dueDate: "2026-07-02", status: "Open", source: "Opportunity", impact: 11200 },
    { id: "tsk-13", title: "Finalize HomeCraft volume pricing", owner: "Nadia Flores", department: "Sales", priority: "High", dueDate: "2026-07-01", status: "Open", source: "Quote", impact: 31800 },
    { id: "tsk-14", title: "Clean dead stock shelf B17", owner: "Leo Park", department: "Operations", priority: "Low", dueDate: "2026-07-06", status: "Open", source: "Inventory", impact: 2600 },
    { id: "tsk-15", title: "Update customer risk notes", owner: "Mira Stone", department: "Customer Success", priority: "Low", dueDate: "2026-07-05", status: "Open", source: "CRM", impact: 0 },
    { id: "tsk-16", title: "Complete supplier discount review", owner: "Iris Cole", department: "Purchasing", priority: "Medium", dueDate: "2026-07-03", status: "Done", source: "Supplier", impact: 3900 },
    { id: "tsk-17", title: "Post May expense corrections", owner: "Jon Bell", department: "Finance", priority: "Low", dueDate: "2026-06-29", status: "Done", source: "Finance", impact: 0 },
    { id: "tsk-18", title: "Publish team capacity board", owner: "Rina Patel", department: "HR", priority: "Medium", dueDate: "2026-06-30", status: "Open", source: "HR", impact: 0 },
    { id: "tsk-19", title: "Resolve Lumina delivery complaint", owner: "Mira Stone", department: "Customer Success", priority: "High", dueDate: "2026-06-30", status: "Open", source: "CRM", impact: 6100 },
    { id: "tsk-20", title: "Prepare weekly cash forecast", owner: "Jon Bell", department: "Finance", priority: "High", dueDate: "2026-07-01", status: "Open", source: "Finance", impact: 0 }
  ],
  finance: [
    { id: "fin-1", type: "invoice", label: "Atlas Retail June replenishment", amount: 24800, category: "Revenue", status: "Paid", dueDate: "2026-06-24", customerId: "cus-1" },
    { id: "fin-2", type: "invoice", label: "Northline Office Supply Q2 distribution order", amount: 68400, category: "Revenue", status: "Overdue", dueDate: "2026-06-12", customerId: "cus-4" },
    { id: "fin-3", type: "invoice", label: "MetroBuild Services regional replenishment", amount: 42600, category: "Revenue", status: "Overdue", dueDate: "2026-06-18", customerId: "cus-12" },
    { id: "fin-4", type: "invoice", label: "UrbanNest national storage bundle deposit", amount: 116300, category: "Revenue", status: "Open", dueDate: "2026-07-05", customerId: "cus-3" },
    { id: "fin-5", type: "expense", label: "Freight surcharge adjustment", amount: 7400, category: "Logistics", status: "Recorded", dueDate: "2026-06-28" },
    { id: "fin-6", type: "expense", label: "Digital campaign for fall catalog", amount: 5200, category: "Marketing", status: "Recorded", dueDate: "2026-06-25" },
    { id: "fin-7", type: "expense", label: "Warehouse overtime", amount: 4600, category: "Payroll", status: "Recorded", dueDate: "2026-06-29" },
    { id: "fin-8", type: "invoice", label: "HomeCraft priority volume rollout", amount: 231800, category: "Revenue", status: "Open", dueDate: "2026-07-08", customerId: "cus-9" },
    { id: "fin-9", type: "expense", label: "Supplier prepayment for bamboo trays", amount: 9800, category: "Inventory", status: "Planned", dueDate: "2026-07-01" },
    { id: "fin-10", type: "invoice", label: "FreshCart packaging replenishment", amount: 11200, category: "Revenue", status: "Open", dueDate: "2026-07-03", customerId: "cus-7" }
  ],
  inventory: [
    { id: "inv-1", item: "Bamboo Serving Tray 12in", sku: "BAM-TRAY-12", stock: 18, min: 45, cost: 11, price: 31, supplier: "GreenLine Imports", status: "Low stock", monthlySales: 92 },
    { id: "inv-2", item: "Modular Steel Rack", sku: "MOD-RACK-ST", stock: 12, min: 25, cost: 68, price: 122, supplier: "NorthForge Metals", status: "Supplier delay", monthlySales: 34 },
    { id: "inv-3", item: "Premium Storage Cube", sku: "PRM-CUBE-8", stock: 84, min: 35, cost: 14, price: 42, supplier: "Harbor Plastics", status: "Healthy", monthlySales: 76 },
    { id: "inv-4", item: "Eco Mailer Pack 100", sku: "ECO-MAIL-100", stock: 210, min: 100, cost: 9, price: 24, supplier: "PaperLoop", status: "Healthy", monthlySales: 160 },
    { id: "inv-5", item: "Walnut Desk Organizer", sku: "WAL-ORG-01", stock: 66, min: 24, cost: 18, price: 58, supplier: "CraftPoint", status: "High margin", monthlySales: 41 },
    { id: "inv-6", item: "Legacy Copper Hook Set", sku: "LGC-HOOK-CU", stock: 149, min: 20, cost: 7, price: 15, supplier: "OldTown Hardware", status: "Dead stock", monthlySales: 3 },
    { id: "inv-7", item: "Clear Pantry Bin Large", sku: "PAN-BIN-L", stock: 39, min: 50, cost: 6, price: 19, supplier: "Harbor Plastics", status: "Low stock", monthlySales: 88 },
    { id: "inv-8", item: "Retail Display Stand", sku: "DSP-STAND-R", stock: 22, min: 12, cost: 55, price: 118, supplier: "NorthForge Metals", status: "Healthy", monthlySales: 16 },
    { id: "inv-9", item: "Cotton Storage Basket", sku: "COT-BSK-M", stock: 73, min: 36, cost: 12, price: 34, supplier: "SoftNest Supply", status: "Healthy", monthlySales: 52 },
    { id: "inv-10", item: "Silicone Label Set", sku: "SIL-LBL-20", stock: 31, min: 60, cost: 3, price: 12, supplier: "LabelWorks", status: "Low stock", monthlySales: 118 },
    { id: "inv-11", item: "Magnetic Cable Clip", sku: "MAG-CLIP-4", stock: 144, min: 50, cost: 2, price: 9, supplier: "TechDesk Co.", status: "Healthy", monthlySales: 66 },
    { id: "inv-12", item: "Felt Drawer Divider", sku: "FLT-DIV-6", stock: 9, min: 30, cost: 5, price: 17, supplier: "SoftNest Supply", status: "Low stock", monthlySales: 48 },
    { id: "inv-13", item: "Luxury Gift Wrap Kit", sku: "GFT-WRAP-LX", stock: 120, min: 35, cost: 8, price: 21, supplier: "PaperLoop", status: "Seasonal build", monthlySales: 18 },
    { id: "inv-14", item: "Countertop Bin Medium", sku: "CNT-BIN-M", stock: 51, min: 40, cost: 10, price: 29, supplier: "Harbor Plastics", status: "Healthy", monthlySales: 63 },
    { id: "inv-15", item: "Adjustable Shelf Insert", sku: "ADJ-SHLF-IN", stock: 27, min: 25, cost: 16, price: 49, supplier: "NorthForge Metals", status: "Watch", monthlySales: 37 },
    { id: "inv-16", item: "Travel Cable Pouch", sku: "TRV-POUCH-C", stock: 178, min: 60, cost: 4, price: 11, supplier: "TechDesk Co.", status: "Dead stock", monthlySales: 5 }
  ],
  projects: [
    { id: "prj-1", name: "UrbanNest Bundle Launch", client: "UrbanNest Living", status: "At risk", deadline: "2026-07-09", progress: 58, owner: "Nadia Flores", budget: 42000, risk: "Quote approval waiting on margin decision" },
    { id: "prj-2", name: "Warehouse Slotting Reset", client: "Internal", status: "Active", deadline: "2026-07-12", progress: 64, owner: "Leo Park", budget: 18000, risk: "Labor capacity tight" },
    { id: "prj-3", name: "HomeCraft Volume Pricing", client: "HomeCraft Depot", status: "Active", deadline: "2026-07-03", progress: 82, owner: "Nadia Flores", budget: 31800, risk: "Needs executive approval" },
    { id: "prj-4", name: "Showroom Retail Rollout", client: "Cedar Hospitality", status: "Delayed", deadline: "2026-06-28", progress: 45, owner: "Leo Park", budget: 27500, risk: "Supplier ETA missed" },
    { id: "prj-5", name: "FreshCart Packaging Program", client: "FreshCart Local", status: "Active", deadline: "2026-07-06", progress: 71, owner: "Theo Grant", budget: 11200, risk: "Stock pressure on eco mailers" },
    { id: "prj-6", name: "Finance Forecast Upgrade", client: "Internal", status: "Active", deadline: "2026-07-10", progress: 54, owner: "Jon Bell", budget: 9000, risk: "Collections timing uncertain" },
    { id: "prj-7", name: "Customer Recovery Sprint", client: "PeakFit Studios", status: "New", deadline: "2026-07-15", progress: 20, owner: "Mira Stone", budget: 9400, risk: "Inactive account may churn" },
    { id: "prj-8", name: "Supplier Contract Review", client: "Internal", status: "Active", deadline: "2026-07-05", progress: 76, owner: "Iris Cole", budget: 12000, risk: "Freight terms need renegotiation" }
  ],
  employees: [
    { id: "emp-1", name: "Maya Bennett", role: "Managing Director", department: "Executive", workload: 74, tasksAssigned: 4, completedTasks: 1, risk: "Watch", notes: "Decision bottleneck on pricing approvals." },
    { id: "emp-2", name: "Nadia Flores", role: "Sales Lead", department: "Sales", workload: 86, tasksAssigned: 6, completedTasks: 1, risk: "High", notes: "Owns three high-value open opportunities." },
    { id: "emp-3", name: "Theo Grant", role: "Account Manager", department: "Sales", workload: 62, tasksAssigned: 4, completedTasks: 0, risk: "Normal", notes: "Good capacity for follow-up sprint." },
    { id: "emp-4", name: "Jon Bell", role: "Finance Manager", department: "Finance", workload: 88, tasksAssigned: 5, completedTasks: 1, risk: "High", notes: "Collections and cash forecast both urgent." },
    { id: "emp-5", name: "Iris Cole", role: "Purchasing Manager", department: "Purchasing", workload: 79, tasksAssigned: 4, completedTasks: 1, risk: "Watch", notes: "Supplier delays need direct escalation." },
    { id: "emp-6", name: "Leo Park", role: "Operations Lead", department: "Operations", workload: 93, tasksAssigned: 5, completedTasks: 0, risk: "High", notes: "Overloaded by delayed rollout and warehouse reset." },
    { id: "emp-7", name: "Mira Stone", role: "Customer Success Lead", department: "Customer Success", workload: 58, tasksAssigned: 4, completedTasks: 0, risk: "Normal", notes: "Can absorb two recovery tasks." },
    { id: "emp-8", name: "Rina Patel", role: "People Ops", department: "HR", workload: 46, tasksAssigned: 2, completedTasks: 0, risk: "Low", notes: "Available for reassignment planning." }
  ],
  opportunities: [
    { id: "opp-1", title: "Close HomeCraft national volume pricing", estimate: 231800, difficulty: "Medium", priority: "High", confidence: 84, action: "Approve price band and send final offer", owner: "Nadia Flores", status: "Open" },
    { id: "opp-2", title: "Collect overdue Northline distribution invoice", estimate: 68400, difficulty: "Low", priority: "High", confidence: 88, action: "Call finance contact and offer 3-day payment window", owner: "Jon Bell", status: "Open" },
    { id: "opp-3", title: "Upsell UrbanNest national storage bundle", estimate: 123200, difficulty: "Medium", priority: "High", confidence: 79, action: "Package high-margin cube with organizer kit", owner: "Nadia Flores", status: "Open" },
    { id: "opp-4", title: "Reduce freight surcharge leakage", estimate: 4200, difficulty: "Medium", priority: "Medium", confidence: 72, action: "Renegotiate surcharge threshold with GreenLine", owner: "Iris Cole", status: "Open" },
    { id: "opp-5", title: "Promote walnut desk organizer", estimate: 12600, difficulty: "Low", priority: "Medium", confidence: 76, action: "Feature in VIP reorder email", owner: "Theo Grant", status: "Open" },
    { id: "opp-6", title: "Recover PeakFit Studios", estimate: 9400, difficulty: "Medium", priority: "Medium", confidence: 63, action: "Offer replenishment credit with new bundle", owner: "Nadia Flores", status: "Open" },
    { id: "opp-7", title: "Clear dead stock via bundle", estimate: 2600, difficulty: "Low", priority: "Low", confidence: 68, action: "Bundle copper hook sets with storage kits", owner: "Leo Park", status: "Open" },
    { id: "opp-8", title: "Shift idle HR capacity into workload triage", estimate: 5400, difficulty: "Low", priority: "High", confidence: 81, action: "Have Rina coordinate task reassignment", owner: "Rina Patel", status: "Open" }
  ],
  problems: [
    { id: "prob-1", title: "Overdue invoices threaten purchasing runway", severity: "Critical", cause: "Two invoices aged beyond 10 days", impact: 111000, fix: "Run finance collection sprint today", owner: "Jon Bell", deadline: "2026-06-30", status: "Open" },
    { id: "prob-2", title: "Bamboo trays below reorder point", severity: "High", cause: "Sales velocity outpaced purchasing plan", impact: 9600, fix: "Approve rush purchase and confirm supplier ETA", owner: "Iris Cole", deadline: "2026-06-30", status: "Open" },
    { id: "prob-3", title: "Showroom rollout is delayed", severity: "High", cause: "Supplier delivery missed original deadline", impact: 8900, fix: "Reset plan and notify Cedar Hospitality", owner: "Leo Park", deadline: "2026-07-01", status: "Open" },
    { id: "prob-4", title: "Operations workload is overloaded", severity: "High", cause: "Leo at 93 percent workload", impact: 5400, fix: "Move two tasks to Mira and Rina", owner: "Rina Patel", deadline: "2026-06-30", status: "Open" },
    { id: "prob-5", title: "Freight expense spike", severity: "Medium", cause: "Surcharge adjustment rose 22 percent", impact: 4200, fix: "Audit shipments and renegotiate thresholds", owner: "Jon Bell", deadline: "2026-07-02", status: "Open" },
    { id: "prob-6", title: "Customer inactivity risk", severity: "Medium", cause: "PeakFit has no contact since April", impact: 9400, fix: "Run win-back call with limited credit", owner: "Nadia Flores", deadline: "2026-07-04", status: "Open" },
    { id: "prob-7", title: "Dead stock tying shelf space", severity: "Low", cause: "Copper hooks and cable pouches have weak velocity", impact: 2600, fix: "Bundle dead stock with fast movers", owner: "Leo Park", deadline: "2026-07-06", status: "Open" },
    { id: "prob-8", title: "Customer complaint unresolved", severity: "High", cause: "Lumina Workspace delivery issue remains open", impact: 6100, fix: "Resolve support case and offer delivery credit", owner: "Mira Stone", deadline: "2026-06-30", status: "Open" }
  ],
  decisions: [
    { id: "dec-1", title: "Prioritize overdue cash collection before new spend", category: "Finance", severity: "Critical", reason: "Overdue receivables exceed planned inventory payment.", impact: 111000, confidence: 91, action: "Call Northline and MetroBuild before approving discretionary spend.", owner: "Jon Bell", dueDate: "2026-06-30", status: "Recommended" },
    { id: "dec-2", title: "Approve rush order for bamboo trays", category: "Purchasing", severity: "High", reason: "Stock will not cover forecasted VIP demand.", impact: 9600, confidence: 87, action: "Release supplier PO with expedited freight cap.", owner: "Iris Cole", dueDate: "2026-06-30", status: "Recommended" },
    { id: "dec-3", title: "Protect HomeCraft deal with executive price approval", category: "Sales", severity: "High", reason: "Deal is near close but waiting on final price band.", impact: 231800, confidence: 84, action: "Approve volume band and send quote today.", owner: "Maya Bennett", dueDate: "2026-07-01", status: "Recommended" },
    { id: "dec-4", title: "Move two operations tasks off Leo", category: "HR", severity: "High", reason: "Operations workload is at 93 percent.", impact: 5400, confidence: 82, action: "Assign support tasks to Mira and Rina.", owner: "Rina Patel", dueDate: "2026-06-30", status: "Recommended" },
    { id: "dec-5", title: "Turn dead stock into bundle incentive", category: "Inventory", severity: "Medium", reason: "Slow-moving SKUs are consuming useful warehouse slots.", impact: 2600, confidence: 68, action: "Bundle copper hooks with storage kit orders.", owner: "Leo Park", dueDate: "2026-07-06", status: "Recommended" },
    { id: "dec-6", title: "Run VIP reorder email for high-margin organizers", category: "Sales", severity: "Medium", reason: "Walnut organizer margin is strong and stock is healthy.", impact: 12600, confidence: 76, action: "Send targeted offer to VIP customer segment.", owner: "Theo Grant", dueDate: "2026-07-03", status: "Recommended" },
    { id: "dec-7", title: "Reset Cedar rollout expectations", category: "Operations", severity: "High", reason: "Delayed project could trigger churn.", impact: 8900, confidence: 78, action: "Send revised timeline and recovery plan.", owner: "Leo Park", dueDate: "2026-07-01", status: "Recommended" },
    { id: "dec-8", title: "Start PeakFit recovery before month-end churn", category: "Customer Success", severity: "Medium", reason: "No contact since April and account has past value.", impact: 9400, confidence: 63, action: "Offer limited credit and new replenishment bundle.", owner: "Nadia Flores", dueDate: "2026-07-04", status: "Recommended" },
    { id: "dec-9", title: "Audit freight surcharge variance", category: "Finance", severity: "Medium", reason: "Logistics spend is above expected run rate.", impact: 4200, confidence: 72, action: "Compare last 20 shipments against supplier thresholds.", owner: "Jon Bell", dueDate: "2026-07-02", status: "Recommended" },
    { id: "dec-10", title: "Resolve Lumina complaint before next reorder", category: "Customer Success", severity: "High", reason: "At-risk customer has a delivery complaint and upcoming reorder window.", impact: 6100, confidence: 80, action: "Close support case and confirm reorder needs.", owner: "Mira Stone", dueDate: "2026-06-30", status: "Recommended" }
  ],
  automations: [
    { id: "auto-1", title: "Overdue invoice task", trigger: "If invoice overdue > 7 days", action: "Create finance task", enabled: true, lastRun: "Not run", result: "Ready" },
    { id: "auto-2", title: "Low stock purchasing task", trigger: "If stock below minimum", action: "Create purchasing task", enabled: true, lastRun: "Not run", result: "Ready" },
    { id: "auto-3", title: "Project delay alert", trigger: "If project deadline passed and progress < 80", action: "Alert manager", enabled: true, lastRun: "Not run", result: "Ready" },
    { id: "auto-4", title: "Inactive customer follow-up", trigger: "If customer inactive > 30 days", action: "Create follow-up task", enabled: true, lastRun: "Not run", result: "Ready" },
    { id: "auto-5", title: "Employee overload review", trigger: "If workload > 85 percent", action: "Suggest reassignment", enabled: true, lastRun: "Not run", result: "Ready" },
    { id: "auto-6", title: "High margin promo prompt", trigger: "If margin > 60 percent and stock healthy", action: "Create sales opportunity task", enabled: false, lastRun: "Not run", result: "Paused" }
  ],
  timeline: [
    { id: "tl-1", at: "2026-07-01T08:05:00", type: "Briefing", title: "Daily command briefing prepared", detail: "System identified cash collection, HomeCraft pricing, and operations workload as the first moves.", owner: "Maya Bennett", impact: 0 },
    { id: "tl-2", at: "2026-07-01T08:14:00", type: "Risk", title: "Critical finance risk detected", detail: "$111,000 in overdue invoices is pressuring purchasing runway.", owner: "Jon Bell", impact: 111000 },
    { id: "tl-3", at: "2026-07-01T08:21:00", type: "Opportunity", title: "HomeCraft national rollout flagged", detail: "Executive price approval can unlock a $231,800 volume opportunity.", owner: "Nadia Flores", impact: 231800 }
  ]
};

export function freshSeed() {
  return JSON.parse(JSON.stringify(seedData));
}
