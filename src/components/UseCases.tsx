export function UseCases() {
  const useCases = [
    {
      icon: "🏭",
      title: "Manufacturing Operations",
      description: "Raw material tracking, production planning, and finished goods management with complete traceability.",
      industries: ["Automotive", "Electronics", "Food & Beverage", "Pharmaceuticals"]
    },
    {
      icon: "📈",
      title: "Wholesale Distribution",
      description: "High-volume inventory management, bulk ordering, and multi-channel distribution networks.",
      industries: ["FMCG", "Hardware", "Chemicals", "Textiles"]
    },
    {
      icon: "🚛",
      title: "3PL & Logistics",
      description: "Fleet management, warehouse operations, and delivery tracking for third-party logistics providers.",
      industries: ["Freight", "Courier", "Supply Chain", "Cold Storage"]
    },
    {
      icon: "🏪",
      title: "Multi-Store Retail",
      description: "Centralized procurement, inventory synchronization, and unified financial reporting across locations.",
      industries: ["Fashion", "Electronics", "Supermarkets", "Franchises"]
    },
    {
      icon: "🏛️",
      title: "Government & NGO",
      description: "Grant budgeting, procurement compliance, and transparent financial management for public sector.",
      industries: ["Municipal", "Healthcare", "Education", "Non-Profit"]
    },
    {
      icon: "⚡",
      title: "Energy & Utilities",
      description: "Asset management, maintenance scheduling, and regulatory compliance for utility companies.",
      industries: ["Power", "Water", "Gas", "Renewable Energy"]
    }
  ];

  return (
    <section id="use-cases" className="py-20 bg-gradient-to-b from-black via-gray-900 to-black">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            <span className="bg-gradient-to-r from-red-500 to-red-700 bg-clip-text text-transparent">
              Use Cases
            </span>
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            KancraOne adapts to various business domains with industry-specific workflows and compliance features.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {useCases.map((useCase, index) => (
            <div
              key={index}
              className="group relative p-6 bg-gray-900/50 rounded-xl border border-gray-700 hover:border-red-500/50 transition-all duration-300 hover:transform hover:scale-105 overflow-hidden"
            >
              {/* Animated background */}
              <div className="absolute inset-0 bg-gradient-to-br from-red-600/5 via-transparent to-red-800/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              
              <div className="relative z-10">
                <div className="text-4xl mb-4 group-hover:scale-110 transition-transform duration-300">
                  {useCase.icon}
                </div>
                
                <h3 className="text-xl font-semibold text-white mb-3 group-hover:text-red-400 transition-colors">
                  {useCase.title}
                </h3>
                
                <p className="text-gray-400 mb-4 group-hover:text-gray-300 transition-colors">
                  {useCase.description}
                </p>
                
                <div className="space-y-2">
                  <div className="text-sm font-medium text-red-400 mb-2">Industries:</div>
                  <div className="flex flex-wrap gap-2">
                    {useCase.industries.map((industry, idx) => (
                      <span
                        key={idx}
                        className="text-xs px-2 py-1 bg-red-900/20 text-red-300 rounded-full border border-red-500/20 group-hover:bg-red-900/30 group-hover:border-red-500/40 transition-all duration-300"
                      >
                        {industry}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-16">
          <div className="bg-gradient-to-r from-red-900/20 via-black/50 to-red-900/20 border border-red-500/30 rounded-2xl p-8 text-center">
            <h3 className="text-2xl font-bold text-white mb-4">Ready to Transform Your Business?</h3>
            <p className="text-gray-300 mb-6 max-w-2xl mx-auto">
              Whether you&apos;re managing a single entity or a multi-company operation across multiple locations, 
              KancraOne is built to scale with your needs.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="bg-gradient-to-r from-red-600 to-red-700 hover:from-red-700 hover:to-red-800 text-white px-8 py-3 rounded-lg font-semibold transition-all duration-300 transform hover:scale-105">
                Start Free Trial
              </button>
              <button className="border border-red-500 text-red-500 hover:bg-red-500 hover:text-white px-8 py-3 rounded-lg font-semibold transition-all duration-300 transform hover:scale-105">
                Schedule Demo
              </button>
            </div>
          </div>
        </div>

        <div className="mt-12 text-center">
          <div className="inline-flex items-center text-gray-400 text-sm">
            <span className="mr-2">🌟</span>
            <span>Trusted by enterprises across 50+ countries</span>
            <span className="ml-2">🌟</span>
          </div>
        </div>
      </div>
    </section>
  );
}