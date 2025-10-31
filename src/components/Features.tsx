export function Features() {
  const features = [
    {
      icon: "🧱",
      title: "Modular Architecture",
      description: "Enable only the modules you need. Build your ERP your way with flexible, independent components."
    },
    {
      icon: "🏢",
      title: "Multi-Company Support",
      description: "Manage multiple companies and locations from a single platform with comprehensive oversight."
    },
    {
      icon: "🔐",
      title: "Role-Based Access Control",
      description: "Comprehensive RBAC system with detailed permissions and security auditing capabilities."
    },
    {
      icon: "📊",
      title: "Real-time Analytics",
      description: "Get insights with detailed reporting, audit trails, and business intelligence dashboards."
    },
    {
      icon: "🔄",
      title: "API-First Design",
      description: "Every module exposes clear and consistent APIs for seamless integrations."
    },
    {
      icon: "🌐",
      title: "Enterprise Scalability",
      description: "Designed for enterprise-grade scalability with multi-tenant ready infrastructure."
    },
    {
      icon: "🔔",
      title: "Smart Notifications",
      description: "Intelligent task management with automated workflows and approval chains."
    },
    {
      icon: "🎯",
      title: "Custom Workflows",
      description: "Flexible workflow engine that adapts to your unique business processes."
    }
  ];

  return (
    <section id="features" className="py-20 bg-gradient-to-b from-black via-gray-900 to-black">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            <span className="bg-gradient-to-r from-red-500 to-red-700 bg-clip-text text-transparent">
              Key Highlights
            </span>
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            KancraOne is not just a traditional ERP system — it&apos;s a platform for building tailored business solutions.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className="group p-6 bg-gray-800/50 rounded-xl border border-gray-700 hover:border-red-500/50 transition-all duration-300 hover:transform hover:scale-105 hover:bg-gray-800/70"
            >
              <div className="text-4xl mb-4 group-hover:scale-110 transition-transform duration-300">
                {feature.icon}
              </div>
              <h3 className="text-xl font-semibold text-white mb-3 group-hover:text-red-400 transition-colors">
                {feature.title}
              </h3>
              <p className="text-gray-400 group-hover:text-gray-300 transition-colors">
                {feature.description}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-16 text-center">
          <div className="inline-flex items-center px-6 py-3 bg-red-900/30 border border-red-500/30 rounded-full text-red-400">
            <span className="mr-2">✅</span>
            <span className="font-medium">Designed for Enterprise-Grade Operations</span>
          </div>
        </div>
      </div>
    </section>
  );
}