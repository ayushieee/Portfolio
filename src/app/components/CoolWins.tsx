import { motion } from "motion/react";
import { TrendingUp, Zap, Target, Users } from "lucide-react";

const wins = [
  {
    icon: TrendingUp,
    stat: "30-40%",
    label: "Better Sprint Delivery",
    description: "Improved team velocity through strategic backlog refinement and clear sprint goals",
    gradient: "from-purple-500 to-pink-500",
  },
  {
    icon: Zap,
    stat: "25-35%",
    label: "Automation Efficiency",
    description: "Reduced manual work by automating repetitive workflows and processes",
    gradient: "from-cyan-500 to-blue-500",
  },
  {
    icon: Target,
    stat: "40%+",
    label: "KPI Adoption Rate",
    description: "Successfully drove metric-focused culture across cross-functional teams",
    gradient: "from-pink-500 to-purple-500",
  },
  {
    icon: Users,
    stat: "15+",
    label: "Products Shipped",
    description: "Launched features that users actually use (and love)",
    gradient: "from-blue-500 to-cyan-500",
  },
];

export function CoolWins() {
  return (
    <section className="py-24 bg-black relative overflow-hidden">
      {/* Animated grid background */}
      <div className="absolute inset-0 opacity-20">
        <div 
          className="absolute inset-0" 
          style={{
            backgroundImage: `
              linear-gradient(to right, rgba(168, 85, 247, 0.1) 1px, transparent 1px),
              linear-gradient(to bottom, rgba(168, 85, 247, 0.1) 1px, transparent 1px)
            `,
            backgroundSize: '60px 60px',
          }}
        />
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
              Cool Wins
            </span>
          </h2>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            Numbers don't lie. Here's what happens when strategy meets execution:
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-6xl mx-auto">
          {wins.map((win, index) => (
            <motion.div
              key={win.label}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group relative"
            >
              <div className="relative p-8 rounded-3xl bg-gradient-to-br from-gray-900 to-gray-900/50 border border-gray-800 hover:border-transparent transition-all duration-300 overflow-hidden">
                {/* Gradient border effect on hover */}
                <div className={`absolute inset-0 rounded-3xl bg-gradient-to-br ${win.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-300 blur-xl`} />
                <div className="absolute inset-[1px] rounded-3xl bg-gray-900" />
                
                <div className="relative z-10">
                  <div className="flex items-start gap-6 mb-4">
                    <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${win.gradient} flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform duration-300`}>
                      <win.icon className="w-8 h-8 text-white" />
                    </div>
                    
                    <div className="flex-1">
                      <motion.div
                        className={`text-5xl md:text-6xl bg-gradient-to-r ${win.gradient} bg-clip-text text-transparent mb-2`}
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 1, delay: 0.3 + index * 0.1 }}
                      >
                        {win.stat}
                      </motion.div>
                      <h3 className="text-2xl text-white mb-2">{win.label}</h3>
                    </div>
                  </div>
                  
                  <p className="text-gray-400 mt-4">{win.description}</p>
                </div>

                {/* Decorative elements */}
                <div className="absolute top-4 right-4 flex gap-1">
                  {[...Array(3)].map((_, i) => (
                    <div
                      key={i}
                      className={`w-1.5 h-1.5 rounded-full bg-gradient-to-r ${win.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-300`}
                      style={{ transitionDelay: `${i * 100}ms` }}
                    />
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Fun callout */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-16 text-center"
        >
          <div className="inline-block p-8 rounded-3xl bg-gradient-to-r from-purple-900/30 to-cyan-900/30 border border-purple-500/30 backdrop-blur-sm">
            <p className="text-xl text-cyan-400 mb-2">And that's just the quantifiable stuff.</p>
            <p className="text-gray-400">The real wins? Teams that actually enjoy standups now. 🎯</p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
