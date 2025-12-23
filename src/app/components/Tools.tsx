import { motion } from "motion/react";

const tools = [
  {
    category: "Project Management",
    items: [
      { name: "Jira", color: "text-blue-500" },
      { name: "Asana", color: "text-pink-500" },
      { name: "Monday.com", color: "text-purple-500" },
      { name: "Notion", color: "text-gray-400" },
    ],
  },
  {
    category: "Analytics & Growth",
    items: [
      { name: "Google Analytics 4", color: "text-orange-500" },
      { name: "Mixpanel", color: "text-purple-500" },
      { name: "Amplitude", color: "text-blue-500" },
      { name: "Tableau", color: "text-cyan-500" },
    ],
  },
  {
    category: "Marketing & Ads",
    items: [
      { name: "Google Ads", color: "text-green-500" },
      { name: "Meta Ads", color: "text-blue-500" },
      { name: "LinkedIn Ads", color: "text-blue-600" },
      { name: "HubSpot", color: "text-orange-500" },
    ],
  },
  {
    category: "CRM & Sales",
    items: [
      { name: "Salesforce", color: "text-cyan-500" },
      { name: "HubSpot CRM", color: "text-orange-500" },
      { name: "Pipedrive", color: "text-green-500" },
      { name: "Intercom", color: "text-blue-500" },
    ],
  },
  {
    category: "Dev & Automation",
    items: [
      { name: "Zapier", color: "text-orange-500" },
      { name: "GitHub", color: "text-gray-400" },
      { name: "Postman", color: "text-orange-600" },
      { name: "Figma", color: "text-purple-500" },
    ],
  },
];

export function Tools() {
  return (
    <section className="py-24 bg-black relative overflow-hidden">
      {/* Animated background */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 right-1/4 w-96 h-96 bg-purple-600 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-0 left-1/4 w-96 h-96 bg-cyan-400 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }} />
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-5xl md:text-6xl mb-6">
            <span className="bg-gradient-to-r from-cyan-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
              Tools I Geek Over
            </span>
          </h2>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            My digital toolbelt. I don't just use these — I optimize workflows with them.
          </p>
        </motion.div>

        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {tools.map((toolCategory, categoryIndex) => (
            <motion.div
              key={toolCategory.category}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: categoryIndex * 0.1 }}
              className="group"
            >
              <div className="p-6 rounded-3xl bg-gradient-to-br from-gray-900 to-gray-900/50 border border-gray-800 hover:border-purple-500/50 transition-all duration-300 h-full">
                <h3 className="text-xl text-white mb-6 border-b border-gray-800 pb-3">
                  {toolCategory.category}
                </h3>
                
                <div className="space-y-3">
                  {toolCategory.items.map((tool, toolIndex) => (
                    <motion.div
                      key={tool.name}
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.3, delay: categoryIndex * 0.1 + toolIndex * 0.05 }}
                      whileHover={{ x: 8 }}
                      className="flex items-center gap-3 group/item"
                    >
                      <div className={`w-2 h-2 rounded-full ${tool.color} bg-current`} />
                      <span className="text-gray-300 group-hover/item:text-white transition-colors">
                        {tool.name}
                      </span>
                    </motion.div>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Fun quote */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-16 text-center"
        >
          <div className="inline-block p-8 rounded-3xl bg-gradient-to-r from-purple-900/30 to-cyan-900/30 border border-purple-500/30 backdrop-blur-sm">
            <p className="text-xl text-cyan-400 mb-2">
              "Show me your tech stack and I'll show you your bottlenecks."
            </p>
            <p className="text-gray-500">— Me, probably in a retro meeting</p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
