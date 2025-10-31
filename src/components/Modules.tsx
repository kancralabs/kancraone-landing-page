export function Modules() {
  const modules = [
    {
      icon: "🧩",
      title: "ERP Core",
      description: "Complete financial and operational management",
      features: [
        "Company & Department Management",
        "Chart of Accounts & Journals",
        "Sales Orders & Invoices",
        "Purchase Management",
        "Inventory Reconciliation",
        "Financial Reports & Budgeting"
      ],
      color: "from-red-600 to-red-800"
    },
    {
      icon: "📦",
      title: "Warehouse Management (WMS)",
      description: "Advanced inventory and warehouse operations",
      features: [
        "Multi-Warehouse Management",
        "Stock Transfers & Picking",
        "Batch & Serial Tracking",
        "Cycle Count & Inventory",
        "Barcode/QR Scanning",
        "Automated Putaway"
      ],
      color: "from-red-700 to-red-900"
    },
    {
      icon: "🚚",
      title: "Transportation Management (TMS)",
      description: "Complete logistics and delivery management",
      features: [
        "Shipment Scheduling",
        "Route Planning & Optimization",
        "Delivery Order Management",
        "Vehicle & Driver Assignment",
        "Delivery Tracking & POD",
        "ERP/WMS Integration"
      ],
      color: "from-red-800 to-black"
    },
    {
      icon: "👤",
      title: "User & Access Management",
      description: "Comprehensive security and user control",
      features: [
        "Role-Based Access Control",
        "Group & Hierarchy Permissions",
        "Activity Logging",
        "Two-Factor Authentication",
        "Session Management",
        "Device Tracking"
      ],
      color: "from-black to-red-600"
    }
  ];

  return (
    <section id="modules" className="py-20 bg-gradient-to-b from-black via-red-950/20 to-black">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            <span className="bg-gradient-to-r from-red-500 to-red-700 bg-clip-text text-transparent">
              Core Modules
            </span>
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Each module operates independently but integrates seamlessly to create a complete business solution.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {modules.map((module, index) => (
            <div
              key={index}
              className="group relative p-8 bg-gray-900/50 rounded-2xl border border-gray-700 hover:border-red-500/50 transition-all duration-500 hover:transform hover:scale-[1.02] overflow-hidden"
            >
              {/* Background gradient */}
              <div className={`absolute inset-0 bg-gradient-to-br ${module.color} opacity-5 group-hover:opacity-10 transition-opacity duration-500`}></div>
              
              <div className="relative z-10">
                <div className="flex items-center mb-6">
                  <div className="text-5xl mr-4 group-hover:scale-110 transition-transform duration-300">
                    {module.icon}
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold text-white group-hover:text-red-400 transition-colors">
                      {module.title}
                    </h3>
                    <p className="text-gray-400 mt-2 group-hover:text-gray-300 transition-colors">
                      {module.description}
                    </p>
                  </div>
                </div>

                <ul className="space-y-3">
                  {module.features.map((feature, idx) => (
                    <li key={idx} className="flex items-center text-gray-300 group-hover:text-white transition-colors">
                      <span className="text-red-500 mr-3">✓</span>
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-6">
                  <button className="w-full bg-gradient-to-r from-red-600/20 to-red-700/20 hover:from-red-600/40 hover:to-red-700/40 border border-red-500/30 hover:border-red-500/60 text-red-400 hover:text-red-300 px-6 py-3 rounded-lg font-medium transition-all duration-300">
                    Learn More
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-16 text-center">
          <div className="inline-block p-6 bg-gradient-to-r from-red-900/30 to-black/50 border border-red-500/30 rounded-2xl">
            <h3 className="text-xl font-semibold text-white mb-2">System Capabilities</h3>
            <div className="flex flex-wrap justify-center gap-4 text-sm text-gray-300">
              <span className="bg-red-900/20 px-3 py-1 rounded-full border border-red-500/20">Event-Driven Design</span>
              <span className="bg-red-900/20 px-3 py-1 rounded-full border border-red-500/20">Multi-Tenant Ready</span>
              <span className="bg-red-900/20 px-3 py-1 rounded-full border border-red-500/20">Offline-Resilient</span>
              <span className="bg-red-900/20 px-3 py-1 rounded-full border border-red-500/20">Modular Deployment</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}