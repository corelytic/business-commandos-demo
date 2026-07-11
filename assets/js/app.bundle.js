/* Business CommandOS bundled runtime for direct index.html opening. Source modules remain in assets/js. */


/* ---- data.js ---- */
var seedData = {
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

function freshSeed() {
  return JSON.parse(JSON.stringify(seedData));
}

/* ---- decision-engine.js ---- */
var TODAY = new Date("2026-07-05T09:00:00");
var DAY = 86400000;
var clamp = (n, min = 0, max = 100) => Math.max(min, Math.min(max, Math.round(Number(n || 0))));
var sum = (items, fn) => items.reduce((total, item) => total + Number(fn(item) || 0), 0);
var daysUntil = (date) => Math.ceil((new Date(String(date || TODAY.toISOString().slice(0, 10)) + "T00:00:00") - TODAY) / DAY);
var daysPast = (date) => Math.max(0, Math.ceil((TODAY - new Date(String(date || TODAY.toISOString().slice(0, 10)) + "T00:00:00")) / DAY));
var iso = () => new Date().toISOString();
var activeStatuses = ["detected", "recommended", "reviewed", "approved", "assigned", "executing"];
var terminalStatuses = ["completed", "verified", "archived", "dismissed"];

function normalizeStatus(status) {
  var value = String(status || "recommended").toLowerCase();
  var map = { accepted: "approved", done: "completed", ignored: "dismissed", open: "recommended", recommended: "recommended" };
  return map[value] || value;
}

function scoreDecision(input) {
  var impact = Number(input.expectedFinancialImpact || input.impact || 0);
  var financialImpactWeight = clamp(Math.log10(Math.max(impact, 1)) * 11, 0, 25);
  var urgencyWeight = clamp(input.urgencyWeight ?? (input.urgency === "Immediate" ? 20 : input.urgency === "Today" ? 16 : input.urgency === "This week" ? 10 : 6), 0, 20);
  var riskWeight = clamp(input.riskWeight ?? (input.severity === "Critical" ? 20 : input.severity === "High" ? 15 : input.severity === "Medium" ? 10 : 5), 0, 20);
  var confidenceWeight = clamp((Number(input.confidence || 70) / 100) * 20, 0, 20);
  var strategicWeight = clamp(input.strategicWeight ?? (input.category === "Revenue" ? 13 : input.category === "Cash" ? 15 : input.category === "Operations" ? 11 : 8), 0, 15);
  var impactScore = clamp(financialImpactWeight + urgencyWeight + riskWeight + confidenceWeight + strategicWeight);
  return { impactScore, supportingMetrics: { ...(input.supportingMetrics || {}), financialImpactWeight, urgencyWeight, riskWeight, confidenceWeight, strategicWeight } };
}

function baseDecision(input, existing = {}) {
  var scored = scoreDecision(input);
  var status = normalizeStatus(existing.status || input.status || "recommended");
  var createdAt = existing.createdAt || input.createdAt || iso();
  var updatedAt = existing.updatedAt || createdAt;
  var timeline = existing.timeline?.length ? existing.timeline : [{ at: createdAt, status, note: "Decision generated by deterministic local rules." }];
  return {
    id: input.id,
    title: input.title,
    category: input.category,
    department: input.department,
    severity: input.severity,
    confidence: clamp(input.confidence || 72),
    impactScore: existing.impactScore && existing.status !== "detected" ? existing.impactScore : scored.impactScore,
    expectedFinancialImpact: Number(input.expectedFinancialImpact || input.impact || 0),
    impact: Number(input.expectedFinancialImpact || input.impact || 0),
    urgency: input.urgency || "Today",
    reason: input.reason,
    evidence: input.evidence || [],
    supportingMetrics: scored.supportingMetrics,
    recommendedAction: input.recommendedAction,
    action: input.recommendedAction,
    alternativeActions: (input.alternativeActions && input.alternativeActions.length) ? input.alternativeActions : ["Assign a smaller validation action before full execution", "Delay and monitor the signal for 24 hours"],
    owner: input.owner,
    deadline: input.deadline,
    dueDate: input.deadline,
    status,
    createdAt,
    updatedAt,
    completedAt: existing.completedAt || null,
    result: existing.result || "",
    lessonsLearned: existing.lessonsLearned || "",
    notes: existing.notes || [],
    relatedRecords: input.relatedRecords || [],
    timeline
  };
}

function collectSignals(data) {
  var decisions = [];
  var target = Number(data.profile?.monthlyRevenueTarget || 1);
  var invoices = data.finance.filter((x) => x.type === "invoice");
  var expenses = data.finance.filter((x) => x.type === "expense");
  var revenue = sum(invoices, (x) => x.amount);
  var expenseTotal = sum(expenses, (x) => x.amount);

  data.finance.filter((x) => x.type === "invoice" && x.status === "Overdue").forEach((invoice) => {
    var late = daysPast(invoice.dueDate);
    decisions.push({
      id: "dec-cash-" + invoice.id,
      title: "Start collection sprint for " + invoice.label,
      category: "Cash",
      department: "Finance",
      severity: late > 14 || invoice.amount > 40000 ? "Critical" : "High",
      confidence: clamp(88 - Math.min(12, late)),
      expectedFinancialImpact: invoice.amount,
      urgency: late > 10 ? "Immediate" : "Today",
      reason: invoice.label + " is " + late + " days overdue and is suppressing available operating cash.",
      evidence: [invoice.label + " amount $" + Number(invoice.amount).toLocaleString(), "Due date " + invoice.dueDate, "Current invoice status " + invoice.status],
      supportingMetrics: { overdueDays: late, invoiceAmount: invoice.amount, overdueValue: sum(data.finance.filter((x) => x.type === "invoice" && x.status === "Overdue"), (x) => x.amount) },
      recommendedAction: "Start Collection Sprint: call the customer, confirm payment date, and escalate before approving noncritical spend.",
      alternativeActions: ["Offer split-payment plan with written date", "Pause new shipments until payment commitment is confirmed"],
      owner: "Jon Bell",
      deadline: "2026-07-05",
      relatedRecords: [{ type: "finance", id: invoice.id, label: invoice.label }]
    });
  });

  data.opportunities.filter((x) => x.status !== "Won" && x.status !== "Task Created").forEach((opp) => {
    if (Number(opp.estimate || 0) >= 50000 || String(opp.priority).toLowerCase() === "high") {
      decisions.push({
        id: "dec-revenue-" + opp.id,
        title: "Approve next step for " + opp.title,
        category: "Revenue",
        department: "Sales",
        severity: Number(opp.estimate) > 150000 ? "Critical" : "High",
        confidence: Number(opp.confidence || 70),
        expectedFinancialImpact: Math.round(Number(opp.estimate || 0) * Number(opp.confidence || 70) / 100),
        urgency: "Today",
        reason: "A high-value opportunity is waiting for approval and has enough confidence to justify executive action.",
        evidence: ["Opportunity estimate $" + Number(opp.estimate || 0).toLocaleString(), "Confidence " + (opp.confidence || 0) + "%", "Priority " + (opp.priority || "Medium")],
        supportingMetrics: { opportunityEstimate: opp.estimate, confidence: opp.confidence, weightedPipeline: Math.round(Number(opp.estimate || 0) * Number(opp.confidence || 70) / 100) },
        recommendedAction: opp.action || "Approve offer terms and assign sales follow-through today.",
        alternativeActions: ["Request margin review before final offer", "Assign a customer success owner to reduce buying friction"],
        owner: opp.owner || "Nadia Flores",
        deadline: "2026-07-06",
        relatedRecords: [{ type: "opportunity", id: opp.id, label: opp.title }]
      });
    }
  });

  data.inventory.filter((x) => Number(x.stock) < Number(x.min)).forEach((item) => {
    var gap = Number(item.min) - Number(item.stock);
    var margin = Number(item.price || 0) - Number(item.cost || 0);
    decisions.push({
      id: "dec-inventory-" + item.id,
      title: "Launch reorder plan for " + item.item,
      category: "Inventory",
      department: "Purchasing",
      severity: item.stock < item.min / 2 ? "High" : "Medium",
      confidence: 86,
      expectedFinancialImpact: Math.max(0, Math.round(gap * margin)),
      urgency: gap > item.min / 2 ? "Today" : "This week",
      reason: item.item + " crossed reorder point with " + item.stock + " on hand against " + item.min + " minimum.",
      evidence: [item.sku + " stock " + item.stock + "/" + item.min, "Supplier " + item.supplier, "Monthly sales " + (item.monthlySales || 0)],
      supportingMetrics: { stock: item.stock, minimumStock: item.min, shortageUnits: gap, marginPerUnit: margin },
      recommendedAction: "Launch Recovery Plan: confirm supplier ETA, place reorder, and protect open customer demand.",
      alternativeActions: ["Substitute higher-stock SKU in active quotes", "Temporarily reduce promo exposure until replenishment arrives"],
      owner: "Iris Cole",
      deadline: "2026-07-06",
      relatedRecords: [{ type: "inventory", id: item.id, label: item.item }]
    });
  });

  data.employees.filter((x) => Number(x.workload) >= 85).forEach((emp) => {
    decisions.push({
      id: "dec-workload-" + emp.id,
      title: "Assign support to overloaded owner " + emp.name,
      category: "HR",
      department: emp.department || "HR",
      severity: emp.workload >= 92 ? "High" : "Medium",
      confidence: 82,
      expectedFinancialImpact: Math.round(Number(emp.tasksAssigned || 1) * 1400),
      urgency: "Today",
      reason: emp.name + " is at " + emp.workload + "% workload, creating execution risk for owned commitments.",
      evidence: [emp.tasksAssigned + " assigned tasks", emp.completedTasks + " completed tasks", "Risk level " + emp.risk],
      supportingMetrics: { workload: emp.workload, assignedTasks: emp.tasksAssigned, completedTasks: emp.completedTasks },
      recommendedAction: "Assign Owner: move two execution tasks to available support capacity and confirm what stays with " + emp.name + ".",
      alternativeActions: ["Delay lower-impact work by 48 hours", "Pair a support owner for customer-facing deadlines"],
      owner: "Rina Patel",
      deadline: "2026-07-05",
      relatedRecords: [{ type: "employee", id: emp.id, label: emp.name }]
    });
  });

  data.projects.filter((x) => x.status === "Delayed" || (daysUntil(x.deadline) < 0 && Number(x.progress) < 90) || x.status === "At risk").forEach((project) => {
    decisions.push({
      id: "dec-project-" + project.id,
      title: "Recover project delivery for " + project.name,
      category: "Operations",
      department: "Operations",
      severity: project.status === "Delayed" ? "High" : "Medium",
      confidence: 78,
      expectedFinancialImpact: Number(project.budget || 0),
      urgency: project.status === "Delayed" ? "Immediate" : "Today",
      reason: project.name + " has delivery risk: " + project.risk,
      evidence: ["Status " + project.status, "Progress " + project.progress + "%", "Deadline " + project.deadline],
      supportingMetrics: { progress: project.progress, budget: project.budget, daysToDeadline: daysUntil(project.deadline) },
      recommendedAction: "Launch Recovery Plan: reset owner commitments, confirm supplier/customer blockers, and publish a revised date.",
      alternativeActions: ["Reduce project scope to protect the deadline", "Escalate blocked dependency to executive owner"],
      owner: project.owner,
      deadline: "2026-07-06",
      relatedRecords: [{ type: "project", id: project.id, label: project.name }]
    });
  });

  if (revenue / Math.max(target, 1) < 0.75) {
    decisions.push({
      id: "dec-target-behind",
      title: "Close revenue target gap before mid-month slip",
      category: "Revenue",
      department: "Executive",
      severity: "High",
      confidence: 76,
      expectedFinancialImpact: Math.max(0, target - revenue),
      urgency: "This week",
      reason: "Revenue progress is " + Math.round((revenue / Math.max(target, 1)) * 100) + "% against the monthly target.",
      evidence: ["Current revenue $" + revenue.toLocaleString(), "Monthly target $" + target.toLocaleString(), "Open high-value opportunities available"],
      supportingMetrics: { revenue, monthlyTarget: target, targetProgress: Math.round((revenue / Math.max(target, 1)) * 100) },
      recommendedAction: "Approve the top three high-confidence offers and assign daily close owners.",
      alternativeActions: ["Reduce target gap through a bundled promo", "Shift focus to cash collection if margin is constrained"],
      owner: data.profile.ownerName || "Maya Bennett",
      deadline: "2026-07-08",
      relatedRecords: [{ type: "settings", id: "monthlyRevenueTarget", label: "Monthly revenue target" }]
    });
  }

  if (expenseTotal > revenue * 0.55 && revenue > 0) {
    decisions.push({
      id: "dec-expense-threshold",
      title: "Approve expense containment before cash drag compounds",
      category: "Cash",
      department: "Finance",
      severity: "Medium",
      confidence: 74,
      expectedFinancialImpact: Math.round(expenseTotal * 0.1),
      urgency: "This week",
      reason: "Expense load is above the operating comfort threshold relative to current revenue.",
      evidence: ["Expenses $" + expenseTotal.toLocaleString(), "Revenue $" + revenue.toLocaleString(), "Potential 10% containment $" + Math.round(expenseTotal * 0.1).toLocaleString()],
      supportingMetrics: { expenses: expenseTotal, revenue, expenseRatio: Math.round((expenseTotal / revenue) * 100) },
      recommendedAction: "Review freight, overtime, and discretionary spend; approve only work tied to cash or high-confidence revenue.",
      alternativeActions: ["Delay low-impact purchases", "Renegotiate supplier freight terms"],
      owner: "Jon Bell",
      deadline: "2026-07-09",
      relatedRecords: [{ type: "finance", id: "expenses", label: "Expense threshold" }]
    });
  }

  data.customers.filter((x) => x.status === "Follow-up" || x.status === "Inactive" || String(x.status).includes("risk") || String(x.status).includes("risk")).forEach((customer) => {
    decisions.push({
      id: "dec-customer-" + customer.id,
      title: "Protect customer value at " + customer.company,
      category: "Customers",
      department: "Customer Success",
      severity: customer.status === "Inactive" || String(customer.status).includes("risk") ? "High" : "Medium",
      confidence: 79,
      expectedFinancialImpact: Math.round(Number(customer.value || 0) * 0.18),
      urgency: "Today",
      reason: customer.company + " needs follow-up: " + customer.nextAction,
      evidence: ["Customer value $" + Number(customer.value || 0).toLocaleString(), "Status " + customer.status, "Last contact " + customer.lastContact],
      supportingMetrics: { customerValue: customer.value, daysSinceContact: daysPast(customer.lastContact), retentionImpact: Math.round(Number(customer.value || 0) * 0.18) },
      recommendedAction: "Assign owner to contact the customer, resolve the blocker, and document the next commitment.",
      alternativeActions: ["Offer a manager escalation call", "Package a recovery incentive tied to next order"],
      owner: customer.owner || "Mira Stone",
      deadline: "2026-07-06",
      relatedRecords: [{ type: "customer", id: customer.id, label: customer.company }]
    });
  });

  return decisions;
}

function mergeDecisions(data) {
  data.decisions ||= [];
  data.decisionTimeline ||= [];
  var existing = new Map(data.decisions.map((x) => [x.id, x]));
  var generated = collectSignals(data).map((signal) => baseDecision(signal, existing.get(signal.id)));
  var manual = data.decisions.filter((x) => !generated.some((d) => d.id === x.id)).map((x) => baseDecision({
    id: x.id,
    title: x.title || "Manual executive decision",
    category: x.category || "Executive",
    department: x.department || "Executive",
    severity: x.severity || "Medium",
    confidence: x.confidence || 70,
    expectedFinancialImpact: x.expectedFinancialImpact || x.impact || 0,
    urgency: x.urgency || "This week",
    reason: x.reason || "Manually added decision retained from the workspace.",
    evidence: x.evidence || ["Existing workspace decision"],
    recommendedAction: x.recommendedAction || x.action || "Review and decide next action.",
    alternativeActions: x.alternativeActions || [],
    owner: x.owner || data.profile.ownerName,
    deadline: x.deadline || x.dueDate || "2026-07-10",
    relatedRecords: x.relatedRecords || []
  }, x));
  data.decisions = [...generated, ...manual].sort((a, b) => b.impactScore - a.impactScore || new Date(a.deadline) - new Date(b.deadline));
  return data.decisions;
}

function record(data, decision, status, note, extra = {}) {
  var at = iso();
  decision.status = status;
  decision.updatedAt = at;
  if (status === "completed" || status === "verified") decision.completedAt ||= at;
  Object.assign(decision, extra);
  decision.timeline ||= [];
  decision.timeline.unshift({ at, status, note });
  data.decisionTimeline ||= [];
  data.decisionTimeline.unshift({ id: uid("dtl"), decisionId: decision.id, at, status, title: decision.title, note, owner: decision.owner, impact: decision.expectedFinancialImpact });
  data.activityLog ||= data.timeline || [];
  data.timeline ||= data.activityLog;
  data.timeline.unshift({ id: uid("tl"), at, type: "Decision", title: decision.title + " - " + status, detail: note, owner: decision.owner, impact: decision.expectedFinancialImpact });
  return decision;
}

var DecisionEngine = {
  statuses: ["detected", "recommended", "reviewed", "approved", "assigned", "executing", "completed", "verified", "archived", "dismissed"],
  generate(data) {
    return mergeDecisions(data);
  },
  summary(data) {
    var decisions = mergeDecisions(data);
    var active = decisions.filter((x) => activeStatuses.includes(x.status));
    return {
      totalActive: active.length,
      needsApproval: active.filter((x) => ["detected", "recommended", "reviewed"].includes(x.status)).length,
      needsAssignment: active.filter((x) => !x.owner || x.status === "approved").length,
      critical: active.filter((x) => x.severity === "Critical").length,
      expectedImpact: sum(active, (x) => x.expectedFinancialImpact),
      overdue: active.filter((x) => daysUntil(x.deadline) < 0).length,
      top: active[0] || decisions[0],
      active,
      completed: decisions.filter((x) => terminalStatuses.includes(x.status))
    };
  },
  health(data) {
    mergeDecisions(data);
    var overdueInvoices = data.finance.filter((x) => x.type === "invoice" && x.status === "Overdue");
    var openOpp = data.opportunities.filter((x) => x.status !== "Won" && x.status !== "Task Created");
    var lowInventory = data.inventory.filter((x) => Number(x.stock) < Number(x.min));
    var customerRisk = data.customers.filter((x) => x.status === "Inactive" || String(x.status).includes("risk") || x.status === "Follow-up");
    var delayed = data.projects.filter((x) => x.status === "Delayed" || x.status === "At risk");
    var overloaded = data.employees.filter((x) => Number(x.workload) >= 85);
    var automationRuns = (data.automationLogs || []).length;
    var completedDecisions = data.decisions.filter((x) => x.status === "completed" || x.status === "verified").length;
    var categories = {
      finance: { score: clamp(90 - overdueInvoices.length * 15 + completedDecisions * 2), weight: 18, explanation: overdueInvoices.length ? "Finance is pressured by " + overdueInvoices.length + " overdue invoices." : "Finance is stable because overdue receivables are controlled.", topRisk: overdueInvoices[0]?.label || "No major cash risk", topImprovementAction: overdueInvoices[0] ? "Start collection sprint for " + overdueInvoices[0].label : "Keep weekly cash review." },
      sales: { score: clamp(72 + openOpp.length * 2 - customerRisk.length * 4), weight: 14, explanation: "Sales reflects open opportunity volume and customer follow-up risk.", topRisk: customerRisk[0]?.company || "Pipeline follow-through", topImprovementAction: openOpp[0] ? "Approve next step for " + openOpp[0].title : "Add qualified opportunities." },
      inventory: { score: clamp(92 - lowInventory.length * 9), weight: 12, explanation: lowInventory.length ? "Inventory is lower because reorder points were crossed." : "Inventory is healthy against reorder points.", topRisk: lowInventory[0]?.item || "No reorder breach", topImprovementAction: lowInventory[0] ? "Launch reorder plan for " + lowInventory[0].item : "Monitor supplier ETA weekly." },
      customers: { score: clamp(88 - customerRisk.length * 6), weight: 12, explanation: "Customer score is driven by inactive, payment-risk, and follow-up accounts.", topRisk: customerRisk[0]?.company || "No major customer risk", topImprovementAction: customerRisk[0] ? "Contact " + customerRisk[0].company : "Keep next actions current." },
      operations: { score: clamp(86 - delayed.length * 12), weight: 12, explanation: "Operations score reflects delayed and at-risk projects.", topRisk: delayed[0]?.name || "No project delay", topImprovementAction: delayed[0] ? "Recover project delivery for " + delayed[0].name : "Confirm project milestones." },
      HR: { score: clamp(90 - overloaded.length * 12), weight: 10, explanation: overloaded.length ? "HR score is reduced by overloaded owners." : "HR score is stable because workload is balanced.", topRisk: overloaded[0]?.name || "No owner overload", topImprovementAction: overloaded[0] ? "Assign support to " + overloaded[0].name : "Keep workload review weekly." },
      automation: { score: clamp(62 + Math.min(24, automationRuns * 3)), weight: 10, explanation: automationRuns ? "Automation score improved because rules have run and logged actions." : "Automation score is lower until rules are run.", topRisk: automationRuns ? "No run gap" : "Rules not recently run", topImprovementAction: "Run automation and review created decisions." },
      projects: { score: clamp(84 - delayed.length * 10 + data.projects.filter((x) => x.progress >= 80).length * 2), weight: 12, explanation: "Project health blends progress, delay status, and deadline pressure.", topRisk: delayed[0]?.risk || "No major project risk", topImprovementAction: delayed[0] ? "Publish recovery plan for " + delayed[0].name : "Advance next milestone." }
    };
    var totalWeight = sum(Object.values(categories), (x) => x.weight);
    var overall = clamp(sum(Object.values(categories), (x) => x.score * x.weight) / totalWeight);
    data.healthEngine = { overall, categories, updatedAt: iso(), explanation: "Weighted score across finance, sales, inventory, customers, operations, HR, automation, and projects." };
    return data.healthEngine;
  },
  morningBriefing(data) {
    var summary = this.summary(data);
    var health = this.health(data);
    var top = summary.active.slice(0, 3);
    var cash = summary.active.find((x) => x.category === "Cash") || summary.top;
    var revenue = summary.active.find((x) => x.category === "Revenue") || summary.top;
    var owners = [...new Set(summary.active.slice(0, 8).map((x) => x.owner).filter(Boolean))].map((owner) => ({ owner, count: summary.active.filter((x) => x.owner === owner).length, impact: sum(summary.active.filter((x) => x.owner === owner), (x) => x.expectedFinancialImpact) }));
    return { greeting: "Good morning, " + (data.profile.ownerName || "Executive"), generatedAt: iso(), top, expectedImpact: summary.expectedImpact, cashRisk: cash, revenueOpportunity: revenue, owners, deadlinesToday: summary.active.filter((x) => daysUntil(x.deadline) <= 0), mission: summary.top ? summary.top.recommendedAction : "No critical decisions detected; review new records and run automation." , health };
  },
  simulator(decision) {
    var impact = Number(decision.expectedFinancialImpact || 0);
    var riskAfter = decision.severity === "Critical" ? "Medium" : decision.severity === "High" ? "Low-Medium" : "Low";
    var delayCost = Math.round(impact * (decision.category === "Cash" ? 0.18 : decision.category === "Revenue" ? 0.24 : 0.12));
    return {
      approve: { expectedGain: impact, riskAfterAction: riskAfter, confidence: decision.confidence, operationalEffect: "Owner moves from analysis to execution with a dated action trail." },
      delay: { estimatedCostOfInaction: delayCost, riskIncrease: decision.severity === "Critical" ? "High" : "Medium", likelyConsequence: decision.category === "Cash" ? "Cash remains trapped and spend approvals become riskier." : decision.category === "Revenue" ? "Opportunity momentum drops and competitor risk rises." : "Execution pressure compounds across the owning department.", affectedDepartment: decision.department }
    };
  },
  get(data, id) {
    return mergeDecisions(data).find((x) => x.id === id);
  },
  action(data, id, action, payload = {}) {
    var decision = this.get(data, id);
    if (!decision) return { decision: null, task: null };
    var labels = {
      review: ["reviewed", "Decision reviewed by executive owner."],
      approve: ["approved", "Decision approved for execution."],
      assign: ["assigned", "Owner assigned and execution task created."],
      start: ["executing", "Execution started."],
      complete: ["completed", payload.result || "Decision completed and result captured."],
      verify: ["verified", payload.lessonsLearned || "Result verified and lessons learned recorded."],
      dismiss: ["dismissed", "Decision dismissed with no action."],
      archive: ["archived", "Decision archived."]
    };
    if (payload.owner) decision.owner = payload.owner;
    if (payload.deadline) decision.deadline = payload.deadline;
    var task = null;
    var [status, note] = labels[action] || labels.review;
    if (action === "assign" || action === "approve" || action === "start") {
      task = WorkflowEngine.addTask(data, { title: decision.recommendedAction, owner: decision.owner, department: decision.department, priority: decision.severity === "Critical" ? "Urgent" : "High", dueDate: decision.deadline, status: "Open", source: "Decision", impact: decision.expectedFinancialImpact });
    }
    record(data, decision, status, note, { result: payload.result || decision.result, lessonsLearned: payload.lessonsLearned || decision.lessonsLearned });
    return { decision, task };
  },
  addNote(data, id, note) {
    var decision = this.get(data, id);
    if (!decision) return null;
    decision.notes ||= [];
    decision.notes.unshift({ id: uid("note"), at: iso(), note });
    record(data, decision, decision.status, "Note added: " + note);
    return decision;
  },
  accept(data, id) { return this.action(data, id, "approve").task; },
  assign(data, id) { return this.action(data, id, "assign").task; },
  done(data, id) { return this.action(data, id, "complete").decision; },
  ignore(data, id) { return this.action(data, id, "dismiss").decision; }
};

/* ---- storage.js ---- */
var KEY = "business-commandos-v1";

function defaults(data = {}) {
  var seed = freshSeed();
  var merged = { ...seed, ...data };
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

var Storage = {
  load() {
    var raw = localStorage.getItem(KEY);
    if (!raw) {
      var data = defaults(freshSeed());
      this.save(data);
      return data;
    }
    try {
      var data = defaults(JSON.parse(raw));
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
    var data = defaults(freshSeed());
    data.setup.completed = false;
    data.setup.completedAt = null;
    this.save(data);
    return data;
  },
  sample() {
    var data = defaults(freshSeed());
    data.setup.completed = true;
    data.setup.completedAt = new Date().toISOString();
    data.workspace = { mode: "sample", label: "Sample Workspace", sampleLoaded: true, createdAt: new Date().toISOString() };
    this.save(data);
    return data;
  },
  clean(profile = {}) {
    var seed = defaults(freshSeed());
    var data = defaults({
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
    var parsed = JSON.parse(json);
    var data = defaults(parsed.data || parsed);
    this.save(data);
    return this.load();
  }
};

/* ---- intelligence-engine.js ---- */
var today = new Date("2026-06-30T09:00:00");
var daysBetween = (date) => Math.floor((today - new Date(date + "T00:00:00")) / 86400000);
var clamp = (n) => Math.max(0, Math.min(100, Math.round(n)));
var sum = (items, fn) => items.reduce((total, item) => total + fn(item), 0);

var IntelligenceEngine = {
  scores(data) {
    var overdue = data.finance.filter((x) => x.type === "invoice" && x.status === "Overdue");
    var invoices = data.finance.filter((x) => x.type === "invoice");
    var revenue = sum(invoices, (x) => x.amount);
    var expenses = sum(data.finance.filter((x) => x.type === "expense"), (x) => x.amount);
    var lowStock = data.inventory.filter((x) => x.stock < x.min).length;
    var deadStock = data.inventory.filter((x) => x.status === "Dead stock").length;
    var delayed = data.projects.filter((x) => x.status === "Delayed" || (new Date(x.deadline) < today && x.progress < 80)).length;
    var overloaded = data.employees.filter((x) => x.workload > 85).length;
    var openTasks = data.tasks.filter((x) => x.status !== "Done");
    var urgentTasks = openTasks.filter((x) => x.priority === "Urgent" || x.priority === "High").length;
    var openProblems = data.problems.filter((x) => x.status !== "Resolved");
    var resolvedProblems = data.problems.filter((x) => x.status === "Resolved").length;
    var completedTasks = data.tasks.filter((x) => x.status === "Done").length;
    var paidInvoices = data.finance.filter((x) => x.type === "invoice" && x.status === "Paid").length;
    var automationRuns = data.automations.filter((x) => x.lastRun && x.lastRun !== "Not run").length;
    var executionLift = Math.min(10, completedTasks * 0.8 + resolvedProblems * 1.4 + automationRuns * 1.2 + paidInvoices * 0.7);
    var finance = clamp(88 - overdue.length * 16 - (expenses / Math.max(revenue, 1)) * 28 + paidInvoices * 2 + automationRuns);
    var sales = clamp(74 + data.opportunities.filter((x) => x.status === "Open").length * 2 - data.customers.filter((x) => x.status.includes("risk") || x.status === "Inactive").length * 7 + executionLift * 0.4);
    var inventory = clamp(92 - lowStock * 8 - deadStock * 6 + automationRuns * 1.2);
    var operations = clamp(86 - delayed * 14 - urgentTasks * 1.8 - openProblems.length * 1.4 + resolvedProblems * 2 + automationRuns * 1.3);
    var hr = clamp(90 - overloaded * 13);
    var execution = clamp(100 - (openTasks.length / Math.max(data.tasks.length, 1)) * 38 - urgentTasks * 2 + executionLift);
    var risk = clamp(100 - ((finance + inventory + operations + hr) / 4));
    var opportunity = clamp(sum(data.opportunities.filter((x) => x.status === "Open"), (x) => x.confidence) / Math.max(data.opportunities.filter((x) => x.status === "Open").length, 1));
    var overall = clamp((finance + sales + inventory + operations + hr + execution) / 6 - risk * 0.12 + opportunity * 0.08);
    return { overall, finance, sales, inventory, operations, hr, execution, risk, opportunity, revenue, expenses, profit: revenue - expenses, overdueValue: sum(overdue, (x) => x.amount), openProblems: openProblems.length, completedTasks, automationRuns };
  },
  departmentHealth(data) {
    var scores = this.scores(data);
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
    var dynamic = [];
    data.finance.filter((x) => x.status === "Overdue").forEach((x) => dynamic.push({ title: `Collect overdue invoice: ${x.label}`, severity: daysBetween(x.dueDate) > 14 ? "Critical" : "High", cause: `${daysBetween(x.dueDate)} days overdue`, impact: x.amount, fix: "Call customer, confirm payment date, and escalate if no commitment.", owner: "Jon Bell", deadline: "2026-06-30", status: "Open" }));
    data.inventory.filter((x) => x.stock < x.min).forEach((x) => dynamic.push({ title: `Reorder ${x.item}`, severity: x.stock < x.min / 2 ? "High" : "Medium", cause: `${x.stock} on hand vs ${x.min} minimum`, impact: Math.round((x.price - x.cost) * Math.min(x.monthlySales, x.min)), fix: "Create purchase task and check supplier ETA.", owner: "Iris Cole", deadline: "2026-07-01", status: "Open" }));
    data.projects.filter((x) => x.status === "Delayed").forEach((x) => dynamic.push({ title: `Recover delayed project: ${x.name}`, severity: "High", cause: x.risk, impact: x.budget, fix: "Send revised timeline and unblock owner.", owner: x.owner, deadline: "2026-07-01", status: "Open" }));
    data.employees.filter((x) => x.workload > 85).forEach((x) => dynamic.push({ title: `Reduce workload for ${x.name}`, severity: "High", cause: `${x.workload} percent workload`, impact: 5400, fix: "Move low-specialty work to available teammates.", owner: "Rina Patel", deadline: "2026-06-30", status: "Open" }));
    return [...data.problems.filter((x) => x.status !== "Resolved"), ...dynamic].slice(0, 14);
  },
  detectedOpportunities(data) {
    var highMargin = data.inventory.filter((x) => (x.price - x.cost) / x.price > 0.58 && x.stock > x.min);
    var dynamic = highMargin.map((x) => ({ title: `Promote ${x.item}`, estimate: Math.round((x.price - x.cost) * x.monthlySales * 0.45), difficulty: "Low", priority: "Medium", confidence: 74, action: "Add to VIP reorder campaign this week.", owner: "Theo Grant", status: "Open" }));
    return [...data.opportunities.filter((x) => x.status !== "Won" && x.status !== "Task Created"), ...dynamic].slice(0, 12);
  },
  todayCommand(data) {
    var risks = this.detectedProblems(data).slice(0, 3);
    var opportunities = this.detectedOpportunities(data).sort((a, b) => b.estimate - a.estimate).slice(0, 3);
    var decisions = [...data.decisions].filter((x) => x.status === "Recommended" || x.status === "Accepted").sort((a, b) => b.impact - a.impact);
    var overdueTasks = data.tasks.filter((x) => x.status !== "Done" && new Date(x.dueDate) <= today).sort((a, b) => b.impact - a.impact);
    var actions = [
      ...decisions.slice(0, 2).map((x) => ({ ...x, commandType: "Decision", cta: "Accept" })),
      ...risks.slice(0, 2).map((x) => ({ ...x, commandType: "Risk", cta: "Resolve" })),
      ...opportunities.slice(0, 1).map((x) => ({ ...x, commandType: "Opportunity", cta: "Create Task" }))
    ].slice(0, 5);
    return { actions, risks, opportunities, overdueTasks, workload: data.employees.sort((a, b) => b.workload - a.workload).slice(0, 4) };
  },
  briefing(data) {
    var scores = this.scores(data);
    var priority = this.topPriority(data);
    var risk = this.detectedProblems(data)[0];
    var opportunity = this.detectedOpportunities(data).sort((a, b) => b.estimate - a.estimate)[0];
    var workload = data.employees.filter((x) => x.workload > 85).map((x) => x.name).join(", ") || "No overload detected";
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
    var scores = this.scores(data);
    return [
      { title: "Collect overdue invoices", before: `$${scores.overdueValue.toLocaleString()} overdue`, after: `$0 overdue`, impact: scores.overdueValue, risk: "Low", recommendation: "Run a same-day collection sprint before approving noncritical spend." },
      { title: "Reduce expenses by 10 percent", before: `$${scores.expenses.toLocaleString()} expenses`, after: `$${Math.round(scores.expenses * 0.9).toLocaleString()} expenses`, impact: Math.round(scores.expenses * 0.1), risk: "Medium", recommendation: "Start with freight, overtime, and campaign spend before touching growth channels." },
      { title: "Increase product margin by 5 percent", before: "Current blended margin", after: "5 percent margin lift", impact: 14800, risk: "Medium", recommendation: "Apply only to high-demand SKUs with low complaint risk." },
      { title: "Complete delayed projects", before: `${data.projects.filter((x) => x.status === "Delayed").length} delayed`, after: "0 delayed", impact: 8900, risk: "Low", recommendation: "Reset owners, dates, and customer expectations today." },
      { title: "Reassign overloaded employees", before: `${data.employees.filter((x) => x.workload > 85).length} overloaded`, after: "Balanced capacity", impact: 5400, risk: "Low", recommendation: "Move two operational tasks to available support capacity." }
    ];
  }
};

/* ---- workflow-engine.js ---- */
var uid = (prefix) => `${prefix}-${Date.now()}-${Math.random().toString(16).slice(2, 7)}`;

var WorkflowEngine = {
  addTask(data, task) {
    var created = { id: uid("tsk"), title: task.title || "New action", owner: task.owner || "Maya Bennett", department: task.department || "Executive", priority: task.priority || "Medium", dueDate: task.dueDate || new Date().toISOString().slice(0, 10), status: "Open", source: task.source || "Manual", impact: Number(task.impact || 0) };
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

/* ---- automation-engine.js ---- */
var autoSum = (items, fn) => items.reduce((total, item) => total + Number(fn(item) || 0), 0);
var autoCompare = (actual, operator, threshold) => {
  var value = Number(threshold || 0);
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
  var id = automationDecisionId(rule);
  var existing = data.decisions.find((x) => x.id === id);
  var decision = {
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
  var invoices = data.finance.filter((x) => x.type === "invoice");
  var expenses = data.finance.filter((x) => x.type === "expense");
  var revenue = autoSum(invoices, (x) => x.amount);
  var expenseTotal = autoSum(expenses, (x) => x.amount);
  var overdueTasks = data.tasks.filter((x) => x.status !== "Done" && new Date(x.dueDate) <= new Date("2026-07-04")).length;
  var lowStock = data.inventory.filter((x) => x.stock < x.min).length;
  var followups = data.customers.filter((x) => x.status === "Follow-up" || x.status === "Inactive" || x.status.includes("risk")).length;
  var target = Number(data.profile.monthlyRevenueTarget || 1);
  var values = {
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

var AutomationEngine = {
  run(data, ruleId = null) {
    data.automationLogs ||= [];
    data.reportNotes ||= [];
    var rules = data.automations.filter((x) => (x.enabled !== false) && x.status !== "Disabled" && (!ruleId || x.id === ruleId));
    var created = 0;
    var runAt = new Date().toISOString();
    rules.forEach((rule) => {
      var matched = false;
      var actual = 0;
      if (rule.id === "auto-1") {
        var overdue = data.finance.filter((x) => x.status === "Overdue");
        overdue.forEach((x) => { WorkflowEngine.addTask(data, { title: `Collect overdue invoice: ${x.label}`, owner: rule.assignedOwner || "Jon Bell", department: "Finance", priority: rule.priority || "High", source: "Automation", impact: x.amount }); created++; });
        matched = overdue.length > 0; actual = overdue.length;
      } else if (rule.id === "auto-2") {
        var low = data.inventory.filter((x) => x.stock < x.min);
        low.forEach((x) => { WorkflowEngine.addTask(data, { title: `Reorder ${x.item}`, owner: rule.assignedOwner || "Iris Cole", department: "Purchasing", priority: rule.priority || "High", source: "Automation", impact: (x.price - x.cost) * x.monthlySales }); created++; });
        matched = low.length > 0; actual = low.length;
      } else if (rule.id === "auto-3") {
        var delayed = data.projects.filter((x) => x.status === "Delayed");
        delayed.forEach((x) => { WorkflowEngine.addTask(data, { title: `Recover delayed project: ${x.name}`, owner: x.owner, department: "Operations", priority: rule.priority || "High", source: "Automation", impact: x.budget }); created++; });
        matched = delayed.length > 0; actual = delayed.length;
      } else if (rule.id === "auto-4") {
        var inactive = data.customers.filter((x) => x.status === "Inactive");
        inactive.forEach((x) => { WorkflowEngine.addTask(data, { title: `Win back inactive customer: ${x.company}`, owner: x.owner, department: "Customer Success", priority: rule.priority || "Medium", source: "Automation", impact: x.value * 0.18 }); created++; });
        matched = inactive.length > 0; actual = inactive.length;
        if (matched) createAutomationDecision(data, rule, actual);
      } else {
        actual = metricValue(data, rule.conditionMetric);
        matched = autoCompare(actual, rule.operator || ">", rule.threshold);
        var affectedDecisionId = null;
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
      var affectedDecision = data.decisions.find((x) => x.id === automationDecisionId(rule));
      data.automationLogs.unshift({ id: `alog-${Date.now()}-${Math.random().toString(16).slice(2)}`, at: runAt, ruleId: rule.id, ruleName: rule.title || rule.name, matched, actual, action: rule.actionType || rule.action, created, decisionId: affectedDecision?.id || null, affectedDecisionTitle: affectedDecision?.title || "" });
    });
    return { data, created };
  }
};

/* ---- report-engine.js ---- */
var money = (n) => `$${Math.round(Number(n || 0)).toLocaleString()}`;
var ownerRows = (data) => data.employees.slice().sort((a, b) => b.workload - a.workload).slice(0, 6)
  .map((x) => `<tr><td>${x.name}</td><td>${x.department}</td><td>${x.workload}%</td><td>${x.tasksAssigned} assigned</td></tr>`).join("");

var ReportEngine = {
  build(data, type = "Executive Operating Report") {
    var scores = IntelligenceEngine.scores(data);
    var decisionSummary = DecisionEngine.summary(data);
    var health = DecisionEngine.health(data);
    var topDecisions = decisionSummary.active.slice(0, 5);
    var completed = decisionSummary.completed.slice(0, 5);
    var briefing = IntelligenceEngine.briefing(data);
    var risks = IntelligenceEngine.detectedProblems(data).slice(0, 5);
    var opportunities = IntelligenceEngine.detectedOpportunities(data).sort((a, b) => b.estimate - a.estimate).slice(0, 5);
    var overdue = data.tasks.filter((x) => x.status !== "Done" && new Date(x.dueDate) <= new Date("2026-07-04")).slice(0, 8);
    var revenueTarget = Number(data.profile.monthlyRevenueTarget || 1);
    var progress = Math.round((scores.revenue / revenueTarget) * 100);
    var nextPlan = [...risks.slice(0, 3), ...opportunities.slice(0, 4)].slice(0, 7);
    var date = new Date().toISOString().slice(0, 10);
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

/* ---- exporter.js ---- */
var Exporter = {
  download(filename, content, type = "application/json") {
    var blob = new Blob([content], { type });
    var url = URL.createObjectURL(blob);
    var a = document.createElement("a");
    a.href = url;
    a.download = filename;
    a.click();
    URL.revokeObjectURL(url);
  },
  print(html) {
    var win = window.open("", "_blank");
    win.document.write(`<!doctype html><title>Business CommandOS Report</title><style>body{font-family:Arial;padding:32px;color:#111} h1{font-size:30px} section{margin:22px 0} li{margin:8px 0}</style>${html}`);
    win.document.close();
    win.focus();
    win.print();
  }
};

/* ---- router.js ---- */
var routes = [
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

var Router = {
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

/* ---- app.js ---- */
var state = Storage.load();
var briefing = IntelligenceEngine.briefing(state);
var app = document.querySelector("#app");

var money = (n) => `$${Math.round(Number(n || 0)).toLocaleString()}`;
var pct = (n) => `${Math.round(Number(n || 0))}%`;
var esc = (v = "") => String(v).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", "\"": "&quot;", "'": "&#039;" }[c]));
var save = () => Storage.save(state);
var nowIso = () => new Date().toISOString();
function closeModal() { var modal = document.querySelector("#modal"); if (modal) modal.innerHTML = ""; }

var toast = (text) => {
  var node = document.createElement("div");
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
  var taskLink = task ? `<a class="primary" href="#/missions" data-close>Open Created Task</a>` : `<button class="primary" data-close>Continue</button>`;
  document.querySelector("#modal").innerHTML = `<div class="modal-backdrop"><section class="modal confirmation-modal"><button class="modal-close" type="button" data-close aria-label="Close modal">×</button><p class="eyebrow">Action executed</p><h2>${esc(title)}</h2><p>${esc(detail)}</p>${task ? `<div class="created-task"><span>Created task</span><strong>${esc(task.title)}</strong><p>${esc(task.owner)} - ${esc(task.priority)} - ${money(task.impact)}</p></div>` : ""}<div class="card-actions">${taskLink}<a class="ghost" href="#/timeline" data-close>View Timeline</a></div></section></div>`;
}

function emptyState(title, text, action = "") {
  return `<section class="empty-state"><strong>${esc(title)}</strong><p>${esc(text)}</p>${action}</section>`;
}

function icon(name) {
  var map = {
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
  var route = Router.current();
  var scores = IntelligenceEngine.scores(state);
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
  var scores = IntelligenceEngine.scores(state);
  var risk = IntelligenceEngine.detectedProblems(state)[0];
  var opp = IntelligenceEngine.detectedOpportunities(state).sort((a, b) => b.estimate - a.estimate)[0];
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
  var q = (sessionStorage.getItem("global-search") || "").toLowerCase().trim();
  if (!q) return "";
  var groups = [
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
  var results = groups.flatMap(([group, items, keys, route]) => items.filter((item) => keys.some((key) => String(item[key] || "").toLowerCase().includes(q))).slice(0, 4).map((item) => ({ group, route, title: item.title || item.company || item.label || item.item || item.name, meta: item.owner || item.status || item.department || item.category || "" }))).slice(0, 12);
  return `<section class="global-results">${results.length ? results.map((x) => `<a href="${x.route}"><span>${esc(x.group)}</span><strong>${esc(x.title)}</strong><small>${esc(x.meta)}</small></a>`).join("") : emptyState("No command matches", "Try a customer, owner, invoice, SKU, risk, or opportunity name.")}</section>`;
}

function metric(label, value, note, tone = "") {
  return `<section class="metric ${tone}"><span>${label}</span><strong>${value}</strong><p>${note}</p></section>`;
}

function badge(text) {
  var cls = String(text).toLowerCase().replace(/\s+/g, "-");
  return `<span class="badge ${cls}">${esc(text)}</span>`;
}

function bar(value) {
  return `<div class="meter"><i style="width:${Math.max(4, Math.min(100, value))}%"></i></div>`;
}

function card(title, body, footer = "", cls = "") {
  return `<article class="card ${cls}"><h3>${esc(title)}</h3>${body}${footer ? `<div class="card-actions">${footer}</div>` : ""}</article>`;
}

function commandView() {
  var summary = DecisionEngine.summary(state);
  var health = DecisionEngine.health(state);
  var top = summary.top;
  var biggestRisk = summary.active.find((x) => x.severity === "Critical" || x.severity === "High") || top;
  var nextAction = top?.recommendedAction || "Run automation or add business records to generate decisions.";
  var greeting = new Date().getHours() < 12 ? "Good morning" : "Good afternoon";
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
  var scores = IntelligenceEngine.scores(state);
  var command = IntelligenceEngine.todayCommand(state);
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
  var brief = DecisionEngine.morningBriefing(state);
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
  var decisions = DecisionEngine.generate(state);
  var filters = {
    status: sessionStorage.getItem("decision-status") || "All",
    category: sessionStorage.getItem("decision-category") || "All",
    department: sessionStorage.getItem("decision-department") || "All",
    severity: sessionStorage.getItem("decision-severity") || "All",
    owner: sessionStorage.getItem("decision-owner") || "All",
    sort: sessionStorage.getItem("decision-sort") || "impactScore"
  };
  var rows = filter(decisions, ["title", "category", "department", "severity", "owner", "status", "reason", "recommendedAction"])
    .filter((x) => filters.status === "All" || x.status === filters.status)
    .filter((x) => filters.category === "All" || x.category === filters.category)
    .filter((x) => filters.department === "All" || x.department === filters.department)
    .filter((x) => filters.severity === "All" || x.severity === filters.severity)
    .filter((x) => filters.owner === "All" || x.owner === filters.owner);
  rows = rows.sort((a, b) => filters.sort === "deadline" ? new Date(a.deadline) - new Date(b.deadline) : filters.sort === "financial" ? b.expectedFinancialImpact - a.expectedFinancialImpact : b.impactScore - a.impactScore);
  var option = (value, selected) => `<option ${value === selected ? "selected" : ""}>${esc(value)}</option>`;
  var unique = (key) => ["All", ...new Set(decisions.map((x) => x[key]).filter(Boolean))];
  shell(`<section class="page-band"><div><p class="eyebrow">Executive Decision Engine</p><h2>Decision queue ranked by impact, urgency, risk, confidence, and strategic weight.</h2><p>Every card is generated from stored finance, customers, inventory, tasks, team, projects, automation, and company settings.</p></div><button data-action="generate-decisions">Regenerate Decisions</button></section>
  <section class="toolbar decision-filters">${searchBox("Search decisions")}<select data-decision-filter="status">${unique("status").map((x) => option(x, filters.status)).join("")}</select><select data-decision-filter="category">${unique("category").map((x) => option(x, filters.category)).join("")}</select><select data-decision-filter="department">${unique("department").map((x) => option(x, filters.department)).join("")}</select><select data-decision-filter="severity">${unique("severity").map((x) => option(x, filters.severity)).join("")}</select><select data-decision-filter="owner">${unique("owner").map((x) => option(x, filters.owner)).join("")}</select><select data-decision-filter="sort"><option value="impactScore" ${filters.sort === "impactScore" ? "selected" : ""}>Sort by impact score</option><option value="deadline" ${filters.sort === "deadline" ? "selected" : ""}>Sort by deadline</option><option value="financial" ${filters.sort === "financial" ? "selected" : ""}>Sort by financial impact</option></select><button data-action="clear-search">Clear</button></section>
  <section class="cards-list decision-center">${rows.map((x) => card(x.title, decisionSnapshot(x) + `<details><summary>Evidence and score</summary><ul class="clean">${x.evidence.map((e) => `<li>${esc(e)}</li>`).join("")}</ul><p>Formula: financial ${x.supportingMetrics.financialImpactWeight}, urgency ${x.supportingMetrics.urgencyWeight}, risk ${x.supportingMetrics.riskWeight}, confidence ${x.supportingMetrics.confidenceWeight}, strategic ${x.supportingMetrics.strategicWeight}</p></details>`, decisionActions(x))).join("") || emptyState("No decisions match", "Clear filters or add business records to generate the queue.")}</section>`);
}

function decisionWorkspaceView(id) {
  var x = DecisionEngine.get(state, id) || DecisionEngine.summary(state).top;
  if (!x) { shell(emptyState("No decision found", "Generate decisions from the Decision Center.")); return; }
  var sim = DecisionEngine.simulator(x);
  shell(`<section class="page-band"><div><p class="eyebrow">Decision Workspace</p><h2>${esc(x.title)}</h2><p>${esc(x.reason)}</p></div><button data-route="#/decisions">Back to Decision Center</button></section>
  <section class="decision-workspace">
    <aside class="decision-column">${card("Evidence", `<ul class="clean">${x.evidence.map((e) => `<li>${esc(e)}</li>`).join("")}</ul>`)}${card("Supporting metrics", Object.entries(x.supportingMetrics).map(([k,v]) => `<p><strong>${esc(k)}:</strong> ${esc(v)}</p>`).join(""))}${card("Related records", (x.relatedRecords || []).map((r) => `<p>${esc(r.type)} - ${esc(r.label || r.id)}</p>`).join("") || "<p>No related records.</p>")}</aside>
    <main class="decision-main">${card(x.title, `<p>${badge(x.severity)} ${badge(x.status)} <strong>Score ${x.impactScore}/100</strong></p><p><strong>Recommended action:</strong> ${esc(x.recommendedAction)}</p><p><strong>Expected impact:</strong> ${money(x.expectedFinancialImpact)} at ${x.confidence}% confidence.</p><h3>Alternatives</h3><ul class="clean">${x.alternativeActions.map((a) => `<li>${esc(a)}</li>`).join("")}</ul>`, decisionActions(x), "workspace-primary")}${card("Decision Simulator", `<div class="sim-grid"><div><h3>Approve/Execute path</h3><p>Expected gain: <strong>${money(sim.approve.expectedGain)}</strong></p><p>Risk after action: ${esc(sim.approve.riskAfterAction)}</p><p>Confidence: ${sim.approve.confidence}%</p><p>${esc(sim.approve.operationalEffect)}</p></div><div><h3>Delay/Reject path</h3><p>Cost of inaction: <strong>${money(sim.delay.estimatedCostOfInaction)}</strong></p><p>Risk increase: ${esc(sim.delay.riskIncrease)}</p><p>${esc(sim.delay.likelyConsequence)}</p><p>Affected: ${esc(sim.delay.affectedDepartment)}</p></div></div>`)}</main>
    <aside class="decision-column">${card("Owner and deadline", `<label>Owner<input data-decision-owner="${x.id}" value="${esc(x.owner)}"></label><label>Deadline<input type="date" data-decision-deadline="${x.id}" value="${esc(x.deadline)}"></label><p>Status: ${badge(x.status)}</p>`, `<button data-decision-action="assign" data-id="${x.id}">Assign Owner</button><button data-action="save-decision-meta" data-id="${x.id}">Change Deadline</button>`)}${card("Result tracking", `<label>Result<textarea data-decision-result="${x.id}">${esc(x.result || "")}</textarea></label><label>Lessons learned<textarea data-decision-lessons="${x.id}">${esc(x.lessonsLearned || "")}</textarea></label><label>Add note<textarea data-decision-note="${x.id}"></textarea></label>`, `<button data-action="add-decision-note" data-id="${x.id}">Add Note</button><button data-decision-action="verify" data-id="${x.id}">Verify Result</button>`)}</aside>
  </section>
  <section class="timeline"><h2>Decision Timeline</h2>${(x.timeline || []).map((t) => `<article class="timeline-item"><time>${new Date(t.at).toLocaleString()}</time><div><p>${badge(t.status)}</p><h3>${esc(t.note)}</h3></div></article>`).join("")}</section>`);
}

function problemsView() {
  var problems = IntelligenceEngine.detectedProblems(state);
  shell(`<section class="toolbar">${searchBox("Search problems")}<button data-route="#/automation">Automate Fixes</button></section><section class="cards-list">${filter(problems, ["title", "cause", "owner", "severity"]).map((x) => card(x.title, `<p>${badge(x.severity)} ${badge(x.status || "Detected")}</p><p><strong>Cause:</strong> ${esc(x.cause)}</p><p><strong>Impact:</strong> ${money(x.impact)}</p><p><strong>Recommended fix:</strong> ${esc(x.fix)}</p><p><strong>Owner:</strong> ${esc(x.owner)} by ${x.deadline}</p>`, `<button data-problem="${x.id || "dynamic"}">Mark Resolved</button><button data-task-signal='${encodeURIComponent(JSON.stringify({ ...x, source: "Problem" }))}'>Create Task</button>`)).join("")}</section>`);
}

function opportunitiesView() {
  var opportunities = IntelligenceEngine.detectedOpportunities(state);
  shell(`<section class="toolbar">${searchBox("Search opportunities")}<button data-open="opportunity">Add Opportunity</button></section><section class="cards-list">${filter(opportunities, ["title", "owner", "priority", "action"]).map((x) => card(x.title, `<p>${badge(x.priority)} ${badge(x.difficulty)}</p><p><strong>Estimate:</strong> ${money(x.estimate)} at ${x.confidence}% confidence</p><p>${esc(x.action)}</p><p><strong>Owner:</strong> ${esc(x.owner)}</p>`, `<button data-task-signal='${encodeURIComponent(JSON.stringify({ ...x, source: "Opportunity" }))}'>Create Task</button><button data-opp="${x.id || ""}">Mark Won</button>`)).join("")}</section>`);
}

function missionsView() {
  var owners = ["All", ...state.employees.map((x) => x.name)];
  var selected = sessionStorage.getItem("owner-filter") || "All";
  var tasks = state.tasks.filter((x) => selected === "All" || x.owner === selected);
  var open = tasks.filter((x) => x.status !== "Done");
  var done = tasks.filter((x) => x.status === "Done");
  shell(`<section class="metrics-grid">${metric("Today tasks", open.length, "Open work items")}${metric("Urgent tasks", open.filter((x) => x.priority === "Urgent" || x.priority === "High").length, "Need same-day focus", "warn")}${metric("Completed", done.length, "Finished actions", "good")}${metric("Workload", pct(Math.min(100, open.length * 8)), "Personal load")}</section><section class="toolbar"><select data-owner-filter>${owners.map((x) => `<option ${x === selected ? "selected" : ""}>${esc(x)}</option>`).join("")}</select>${searchBox("Search tasks")}<button data-open="task">Add Task</button></section><section class="cards-list">${filter(tasks, ["title", "owner", "department", "priority", "status"]).map((x) => card(x.title, `<p>${badge(x.priority)} ${badge(x.status)}</p><p>${esc(x.department)} - ${esc(x.owner)} - Due ${x.dueDate}</p><p>Expected impact ${money(x.impact)}</p>`, `<button data-task-done="${x.id}">Complete</button><button data-edit="tasks:${x.id}">Edit</button><button data-delete="tasks:${x.id}">Delete</button>`)).join("")}</section>`);
}

function crudView(collection, title, fields, formatter) {
  shell(`<section class="toolbar">${searchBox(`Search ${title.toLowerCase()}`)}<button data-open="${collection}">Add ${title.slice(0, -1)}</button><button data-export="${collection}">Export ${title}</button></section><section class="cards-list">${filter(state[collection], fields.map((f) => f[0])).map((x) => card(formatter.title(x), formatter.body(x), `<button data-edit="${collection}:${x.id}">Edit</button><button data-delete="${collection}:${x.id}">Delete</button>${formatter.extra ? formatter.extra(x) : ""}`)).join("")}</section>`);
}

function financeView() {
  var scores = IntelligenceEngine.scores(state);
  shell(`<section class="metrics-grid">${metric("Revenue", money(scores.revenue), "Open and paid invoices", "good")}${metric("Expenses", money(scores.expenses), "Recorded and planned spend", "warn")}${metric("Profit", money(scores.profit), "Current operating view", "cash")}${metric("Finance health", scores.finance, "Derived from cash and overdue risk")}</section><section class="toolbar">${searchBox("Search finance")}<button data-open="invoice">Add Invoice</button><button data-open="expense">Add Expense</button></section><section class="cards-list">${filter(state.finance, ["label", "category", "status", "type"]).map((x) => card(x.label, `<p>${badge(x.type)} ${badge(x.status)}</p><p>${esc(x.category)} - ${money(x.amount)} - Due ${x.dueDate}</p>`, `${x.type === "invoice" ? `<button data-paid="${x.id}">Mark Paid</button>` : ""}<button data-edit="finance:${x.id}">Edit</button><button data-delete="finance:${x.id}">Delete</button>`)).join("")}</section>`);
}

function automationView() {
  shell(`<section class="page-band"><div><p class="eyebrow">Automation Center</p><h2>Rules that turn signals into work.</h2><p>Create real local rules that evaluate stored business data and create actions.</p></div><button class="primary" data-open="automationRule">Create Rule</button><button data-action="run-automations">Run Automation Now</button></section><section class="cards-list">${state.automations.map((x) => card(x.title || x.name, `<p>${badge(x.enabled !== false && x.status !== "Disabled" ? "Enabled" : "Disabled")} ${badge(x.result || "Ready")}</p><p><strong>Trigger:</strong> ${esc(x.triggerType || x.trigger || "Business signal")}</p><p><strong>Condition:</strong> ${esc(x.conditionMetric || "Operational signal")} ${esc(x.operator || ">")} ${esc(x.threshold ?? "")}</p><p><strong>Action:</strong> ${esc(x.actionType || x.action || "Create task")} for ${esc(x.assignedOwner || x.owner || "Maya Bennett")}</p><p><strong>Last run:</strong> ${esc(x.lastRun || "Not run")}</p>`, `<button data-toggle-auto="${x.id}">${x.enabled === false || x.status === "Disabled" ? "Enable" : "Disable"}</button><button data-run-auto="${x.id}">Run Rule</button><button data-edit="automations:${x.id}">Edit</button><button data-delete="automations:${x.id}">Delete</button>`)).join("") || emptyState("No automation rules", "Create a local rule to watch cash, tasks, inventory, customers, revenue, or expenses.")}</section><section class="timeline"><h2>Automation Run Log</h2>${(state.automationLogs || []).slice(0, 12).map((x) => `<article class="timeline-item"><time>${new Date(x.at).toLocaleString()}</time><div><p>${badge(x.matched ? "Matched" : "No match")}</p><h3>${esc(x.ruleName)}</h3><p>Actual value: ${esc(x.actual)}. Created actions so far: ${esc(x.created)}.</p></div></article>`).join("") || emptyState("No automation runs yet", "Run automation to see evaluated rules and outcomes.")}</section>`);
}

function simulationView() {
  var decisions = DecisionEngine.summary(state).active.slice(0, 8);
  shell(`<section class="page-band"><div><p class="eyebrow">Decision Simulator</p><h2>Deterministic what-if paths for active executive decisions.</h2><p>No fake AI: every scenario is calculated from decision category, impact, severity, and confidence.</p></div></section><section class="cards-list">${decisions.map((x) => { var sim = DecisionEngine.simulator(x); return card(x.title, `<div class="sim-grid"><div><h3>Approve/Execute</h3><p>Expected gain ${money(sim.approve.expectedGain)}</p><p>Risk after action: ${esc(sim.approve.riskAfterAction)}</p><p>Confidence: ${sim.approve.confidence}%</p><p>${esc(sim.approve.operationalEffect)}</p></div><div><h3>Delay/Reject</h3><p>Cost of inaction ${money(sim.delay.estimatedCostOfInaction)}</p><p>Risk increase: ${esc(sim.delay.riskIncrease)}</p><p>${esc(sim.delay.likelyConsequence)}</p></div></div>`, `<button data-route="#/decision/${x.id}">Open Decision Workspace</button><button data-decision-action="approve" data-id="${x.id}">Approve Decision</button>`); }).join("") || emptyState("No simulations yet", "Generate decisions to see what-if paths.")}</section>`);
}

function reportsView() {
  var type = sessionStorage.getItem("report-type") || "Executive Operating Report";
  var html = ReportEngine.build(state, type);
  shell(`<section class="toolbar"><select data-report-type>${["Executive Operating Report", "Daily Executive Briefing", "Weekly Business Review", "Finance Report", "Opportunity Report", "Problem Radar Report", "Team Productivity Report"].map((x) => `<option ${x === type ? "selected" : ""}>${x}</option>`).join("")}</select><button data-action="print-report">Print Report</button><button data-action="export-html">Export HTML</button><button data-action="backup">Export JSON Backup</button><button data-action="import">Import JSON Backup</button></section><section class="report-shell">${html}</section>`);
}

function settingsView() {
  shell(`<section class="settings-grid">${card("Business Profile", `<label>Business name<input data-setting="businessName" value="${esc(state.profile.businessName)}"></label><label>Owner<input data-setting="ownerName" value="${esc(state.profile.ownerName)}"></label><label>Business type<input data-setting="businessType" value="${esc(state.profile.businessType || "")}"></label><label>Currency<input data-setting="currency" value="${esc(state.profile.currency)}"></label><label>Monthly revenue target<input type="number" data-setting="monthlyRevenueTarget" value="${esc(state.profile.monthlyRevenueTarget || 0)}"></label>`, `<button data-action="save-settings">Save Settings</button>`)}${card("Workspace", `<p>${badge(state.workspace?.label || "Sample Workspace")} Local-first browser workspace.</p><p>Sample Workspace includes realistic records. Real Workspace starts clean for buyer data.</p>`, `<button data-action="restore-sample">Restore Sample Dataset</button><button data-action="clear-workspace">Clear Sample and Start Real Workspace</button><button data-action="reset-setup">Reset Setup</button>`)}${card("Data Backup", `<p>Export, restore, or reset the local offline data store.</p>`, `<button data-action="backup">Export Backup</button><button data-action="import">Restore Backup</button><button data-action="reset">Restore Sample Dataset</button>`)}${card("Notifications", `<label class="check"><input type="checkbox" data-setting="notifications" ${state.profile.notifications ? "checked" : ""}> Enable smart alerts</label><label>Theme preference<select data-setting="theme"><option>executive</option><option>midnight</option><option>contrast</option></select></label>`, `<button data-action="save-settings">Save Preferences</button>`)}${card("Departments", `<textarea data-setting="departments">${esc(state.profile.departments.join(", "))}</textarea>`, `<button data-action="save-settings">Save Departments</button>`)}</section>`);
}

function render() {
  ensureCollections();
  var route = Router.current();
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
  var q = (sessionStorage.getItem("search") || "").toLowerCase();
  if (!q) return items;
  return items.filter((item) => keys.some((key) => String(item[key] || "").toLowerCase().includes(q)));
}

var forms = {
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
  var errors = [];
  Object.entries(values).forEach(([key, value]) => { if (String(value).trim() === "") errors.push(key + " is required."); });
  ["amount","value","impact","estimate","confidence","stock","min","cost","price","progress","budget","workload","tasksAssigned","completedTasks","teamSize","monthlyRevenueTarget","threshold"].forEach((key) => {
    if (values[key] !== undefined && values[key] !== "" && (Number.isNaN(Number(values[key])) || Number(values[key]) < 0)) errors.push(key + " must be a valid positive number.");
  });
  ["dueDate","lastContact","deadline"].forEach((key) => { if (values[key] && Number.isNaN(Date.parse(values[key]))) errors.push(key + " must be a valid date."); });
  return errors;
}

function showFormErrors(form, errors) {
  var box = form.querySelector("[data-form-error]");
  if (!box) { box = document.createElement("div"); box.className = "form-error"; box.dataset.formError = "true"; form.insertBefore(box, form.querySelector("button[type='submit']")); }
  box.innerHTML = errors.map((x) => `<p>${esc(x)}</p>`).join("");
}

function openModal(type, item = {}) {
  var fields = forms[type] || forms.task;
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
  var el = e.target.closest("button,a");
  if (!el) { if (e.target.classList?.contains("modal-backdrop")) closeModal(); return; }
  if (el.dataset.route) { location.hash = el.dataset.route; return; }
  if (el.dataset.open) { openModal(el.dataset.open); return; }
  if ("close" in el.dataset) { closeModal(); return; }
  if (el.dataset.decision) {
    var decision = state.decisions.find((x) => x.id === el.dataset.id);
    var task = DecisionEngine[el.dataset.decision](state, el.dataset.id);
    save(); render(); showActionConfirmation("Decision moved into execution", task, "A real task was created and the decision status was updated.");
    return;
  }
  if (el.dataset.decisionAction) {
    if (el.dataset.decisionAction === "dismiss" && !confirm("Dismiss this decision? This removes it from active execution.")) return;
    var id = el.dataset.id;
    var payload = {
      owner: document.querySelector(`[data-decision-owner="${id}"]`)?.value,
      deadline: document.querySelector(`[data-decision-deadline="${id}"]`)?.value,
      result: document.querySelector(`[data-decision-result="${id}"]`)?.value,
      lessonsLearned: document.querySelector(`[data-decision-lessons="${id}"]`)?.value
    };
    var res = DecisionEngine.action(state, id, el.dataset.decisionAction, payload);
    save(); render();
    if (res.task) showActionConfirmation("Decision action executed", res.task, "The decision updated localStorage, created execution work, and logged the timeline.");
    else toast("Decision updated and timeline logged.");
    return;
  }
  if (el.dataset.taskDone) { var task = state.tasks.find((x) => x.id === el.dataset.taskDone); WorkflowEngine.updateItem(state, "tasks", el.dataset.taskDone, { status: "Done" }); addTimeline("Task", `Completed: ${task?.title || "Task"}`, `Execution score updated after task completion.`, task?.owner, task?.impact); save(); toast("Task completed. Health score updated."); render(); return; }
  if (el.dataset.paid) { var invoice = state.finance.find((x) => x.id === el.dataset.paid); WorkflowEngine.updateItem(state, "finance", el.dataset.paid, { status: "Paid" }); addTimeline("Finance", `Collected invoice: ${invoice?.label || "Invoice"}`, `Cash position improved after marking invoice paid.`, "Jon Bell", invoice?.amount); save(); toast("Invoice marked paid. Finance health updated."); render(); return; }
  if (el.dataset.problem) {
    var problem = state.problems.find((x) => x.id === el.dataset.problem);
    if (el.dataset.problem !== "dynamic") WorkflowEngine.updateItem(state, "problems", el.dataset.problem, { status: "Resolved" });
    var task = WorkflowEngine.taskFromSignal(state, problem || { title: "Detected problem acknowledged", fix: "Validate detected risk and document next action.", owner: state.profile.ownerName, impact: 0 }, "Problem");
    addTimeline("Risk", `${problem ? "Resolved" : "Acknowledged"}: ${problem?.title || "Detected problem"}`, `Risk radar updated and an execution task was created.`, problem?.owner || state.profile.ownerName, problem?.impact || 0);
    save(); render(); showActionConfirmation(problem ? "Problem resolved" : "Detected problem acknowledged", task, "The risk status changed, health score was recalculated, and the action was logged to the Executive Timeline."); return;
  }
  if (el.dataset.opp) { var opp = state.opportunities.find((x) => x.id === el.dataset.opp); WorkflowEngine.updateItem(state, "opportunities", el.dataset.opp, { status: "Won" }); addTimeline("Opportunity", `Won: ${opp?.title || "Opportunity"}`, `Opportunity status updated and active opportunity index recalculated.`, opp?.owner, opp?.estimate); save(); toast("Opportunity marked won."); render(); return; }
  if (el.dataset.taskSignal) { var signal = JSON.parse(decodeURIComponent(el.dataset.taskSignal)); var task = WorkflowEngine.taskFromSignal(state, signal, signal.source || "Signal"); if (signal.id && String(signal.id).startsWith("opp-")) WorkflowEngine.updateItem(state, "opportunities", signal.id, { status: "Task Created" }); addTimeline(signal.source || "Action", `Created task: ${task.title}`, `Signal converted into an owned task.`, task.owner, task.impact); save(); render(); showActionConfirmation("Action converted to task", task, "The task is now in Daily Mission and the Executive Timeline has been updated."); return; }
  if (el.dataset.edit) { var [col, id] = el.dataset.edit.split(":"); openModal(col, state[col].find((x) => x.id === id)); return; }
  if (el.dataset.delete) { var [col, id] = el.dataset.delete.split(":"); if (!confirm("Delete this record? This cannot be undone.")) return; WorkflowEngine.deleteItem(state, col, id); addTimeline("Record", `Deleted ${col} record`, "A record was removed from the workspace.", state.profile.ownerName, 0); save(); toast("Record deleted."); render(); return; }
  if (el.dataset.export) { Exporter.download(`${el.dataset.export}.json`, JSON.stringify(state[el.dataset.export], null, 2)); return; }
  if (el.dataset.toggleAuto) { var rule = state.automations.find((x) => x.id === el.dataset.toggleAuto); rule.enabled = !rule.enabled; rule.status = rule.enabled ? "Enabled" : "Disabled"; rule.result = rule.enabled ? "Ready" : "Paused"; addTimeline("Automation", `${rule.enabled ? "Enabled" : "Disabled"} rule: ${rule.title || rule.name}`, "Automation rule status changed.", rule.assignedOwner || state.profile.ownerName, 0); save(); render(); return; }
  if (el.dataset.runAuto) { var res = AutomationEngine.run(state, el.dataset.runAuto); addTimeline("Automation", "Automation rule executed", `${res.created} task${res.created === 1 ? "" : "s"} created from rule logic.`, state.profile.ownerName, res.created); save(); toast("Automation rule completed. Timeline logged."); render(); return; }
  if (el.dataset.action === "run-automations") { var res = AutomationEngine.run(state); addTimeline("Automation", "Automation run completed", `${res.created} action task${res.created === 1 ? "" : "s"} created from active rules.`, state.profile.ownerName, res.created); save(); toast(`${res.created} automation tasks created. Health score updated.`); render(); return; }
  if (el.dataset.action === "briefing") { briefing = IntelligenceEngine.briefing(state); DecisionEngine.generate(state); toast("Morning Brief regenerated from Decision Engine."); render(); return; }
  if (el.dataset.action === "generate-decisions") { DecisionEngine.generate(state); DecisionEngine.health(state); addTimeline("Decision", "Decision Engine regenerated", "Stored business data was evaluated for executive decisions.", state.profile.ownerName, DecisionEngine.summary(state).expectedImpact); save(); toast("Decision Engine regenerated the queue."); render(); return; }
  if (el.dataset.action === "save-decision-meta") { var id = el.dataset.id; DecisionEngine.action(state, id, "review", { owner: document.querySelector(`[data-decision-owner="${id}"]`)?.value, deadline: document.querySelector(`[data-decision-deadline="${id}"]`)?.value }); save(); toast("Owner/deadline updated."); render(); return; }
  if (el.dataset.action === "add-decision-note") { var id = el.dataset.id; var note = document.querySelector(`[data-decision-note="${id}"]`)?.value || "Decision note added."; DecisionEngine.addNote(state, id, note); save(); toast("Decision note added."); render(); return; }
  if (el.dataset.action === "clear-search") { sessionStorage.removeItem("search"); render(); return; }
  if (el.dataset.action === "backup") { addTimeline("Backup", "JSON backup exported", "A local data backup was generated.", state.profile.ownerName, 0); save(); Exporter.download("business-commandos-backup.json", Storage.export(state)); render(); return; }
  if (el.dataset.action === "export-html") { addTimeline("Report", "HTML report exported", "Executive report exported for sharing or archive.", state.profile.ownerName, 0); save(); Exporter.download("business-commandos-report.html", ReportEngine.build(state, sessionStorage.getItem("report-type") || undefined), "text/html"); render(); return; }
  if (el.dataset.action === "print-report") { addTimeline("Report", "Report printed", "Printable executive report opened.", state.profile.ownerName, 0); save(); Exporter.print(ReportEngine.build(state, sessionStorage.getItem("report-type") || undefined)); render(); return; }
  if (el.dataset.action === "reset" && confirm("Restore the Business CommandOS Sample Dataset?")) { state = Storage.sample(); ensureCollections(); addTimeline("Reset", "Sample dataset restored", "Business CommandOS restored the commercial sample operating dataset.", state.profile.ownerName, 0); briefing = IntelligenceEngine.briefing(state); save(); toast("Sample Dataset restored. Timeline restarted."); render(); return; }
  if (el.dataset.action === "import") {
    var input = document.createElement("input"); input.type = "file"; input.accept = ".json,application/json";
    input.onchange = () => { var reader = new FileReader(); reader.onload = () => { state = Storage.import(reader.result); ensureCollections(); addTimeline("Import", "JSON backup restored", "A backup file was imported into local storage.", state.profile.ownerName, 0); briefing = IntelligenceEngine.briefing(state); save(); toast("Backup restored and timeline logged."); render(); }; reader.readAsText(input.files[0]); };
    input.click(); return;
  }
  if (el.dataset.commandAction) {
    var signal = JSON.parse(decodeURIComponent(el.dataset.commandAction));
    if (signal.commandType === "Decision" && signal.id) {
      var task = DecisionEngine.accept(state, signal.id);
      addTimeline("Today Command", `Accepted: ${signal.title}`, "Today Command Mode converted a decision into owned work.", signal.owner, signal.impact);
      save(); render(); showActionConfirmation("Today command accepted", task, "The decision is now an execution task.");
    } else if (signal.commandType === "Risk") {
      if (signal.id) WorkflowEngine.updateItem(state, "problems", signal.id, { status: "Resolved" });
      var task = WorkflowEngine.taskFromSignal(state, signal, "Today Command");
      addTimeline("Today Command", `Resolved risk: ${signal.title}`, "Risk status updated from Today Command Mode.", signal.owner, signal.impact);
      save(); render(); showActionConfirmation("Risk moved into execution", task, "The risk was resolved or acknowledged and a task was created.");
    } else {
      var task = WorkflowEngine.taskFromSignal(state, signal, "Today Command");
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
  var setupForm = e.target.closest("[data-setup-form]");
  if (setupForm) {
    e.preventDefault();
    var values = Object.fromEntries(new FormData(setupForm).entries());
    var errors = validateValues("setup", values);
    if (errors.length) { showFormErrors(setupForm, errors); return; }
    var profile = { ...state.profile, businessName: values.businessName, businessType: values.businessType, currency: values.currency, teamSize: Number(values.teamSize), departments: values.departments.split(",").map((x) => x.trim()).filter(Boolean), monthlyRevenueTarget: Number(values.monthlyRevenueTarget), operatingGoal: values.operatingGoal };
    state = values.workspaceChoice === "clean" ? Storage.clean(profile) : Storage.sample();
    state.profile = { ...state.profile, ...profile };
    state.setup = { completed: true, completedAt: nowIso() };
    state.workspace = values.workspaceChoice === "clean" ? { mode: "real", label: "Real Workspace", sampleLoaded: false, createdAt: nowIso() } : { mode: "sample", label: "Sample Workspace", sampleLoaded: true, createdAt: nowIso() };
    addTimeline("Setup", "Setup completed", `Workspace created for ${profile.businessName} as ${state.workspace.label}.`, profile.ownerName || "Owner", 0);
    save(); toast("Setup completed."); location.hash = "#/command"; render(); return;
  }
  var form = e.target.closest("[data-form]");
  if (!form) return;
  e.preventDefault();
  var type = form.dataset.form;
  var values = Object.fromEntries(new FormData(form).entries());
  var errors = validateValues(type, values);
  if (errors.length) { showFormErrors(form, errors); return; }
  Object.keys(values).forEach((key) => { if (values[key] !== "" && !Number.isNaN(Number(values[key])) && ["amount", "value", "impact", "estimate", "confidence", "stock", "min", "cost", "price", "progress", "budget", "workload", "tasksAssigned", "completedTasks", "threshold"].includes(key)) values[key] = Number(values[key]); });
  if (type === "task") WorkflowEngine.addTask(state, values);
  else if (type === "automationRule") {
    var item = { ...values, id: form.dataset.id || uid("auto"), enabled: values.status !== "Disabled", status: values.status || "Enabled", result: "Ready", lastRun: "Not run" };
    if (form.dataset.id) WorkflowEngine.updateItem(state, "automations", form.dataset.id, item);
    else state.automations.unshift(item);
    addTimeline("Automation", `${form.dataset.id ? "Updated" : "Created"} rule: ${item.title}`, "Automation rule builder saved a rule.", item.assignedOwner || state.profile.ownerName, 0);
  }
  else if (type !== "automationRule") {
    var collection = type === "invoice" || type === "expense" ? "finance" : type === "opportunity" ? "opportunities" : type;
    var item = { ...values, id: form.dataset.id || uid(collection.slice(0, 3)), ...(type === "invoice" ? { type: "invoice" } : {}), ...(type === "expense" ? { type: "expense" } : {}) };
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

