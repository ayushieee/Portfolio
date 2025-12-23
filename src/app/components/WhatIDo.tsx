import { motion } from "motion/react";
import { Zap, Target, Rocket, BarChart3, Cog } from "lucide-react";

const services = [
  {
    icon: Zap,
    title: "Agile Delivery",
    description: "Sprint planning that actually works. Zero fluff, all momentum.",
    color: "from-purple-500 to-pink-500",
  },
  {
    icon: Target,
    title: "SaaS Operations",
    description: "Keeping the product train running at full speed, no derailments.",
    color: "from-cyan-500 to-blue-500",
  },
  {
    icon: Cog,
    title: "Automation & Optimization",
    description: "If it's manual and repetitive, I'll automate it. That's a promise.",
    color: "from-pink-500 to-purple-500",
  },
  {
    icon: Rocket,
    title: "Growth Strategy",
    description: "Data-backed decisions that move metrics, not just meetings.",
    color: "from-blue-500 to-cyan-500",
  },
  {
    icon: BarChart3,
    title: "Analytics & Insights",
    description: "Turning dashboards into action plans and hunches into hypotheses.",
    color: "from-purple-500 to-cyan-500",
  },
];

export function WhatIDo() {
  return (
    <section className="py-24 bg-gradient-to-br from-black via-gray-900 to-black relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-purple-600 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-cyan-400 rounded-full blur-3xl" />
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
            <span className="bg-gradient-to-r from-purple-400 to-cyan-400 bg-clip-text text-transparent">
              What I Do
            </span>
          </h2>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            I connect the dots between tech, product, and growth. Here's how I make magic happen:
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -8, scale: 1.02 }}
              className="group relative"
            >
              <div className="relative p-8 rounded-3xl bg-gray-900/50 border border-gray-800 backdrop-blur-sm hover:border-purple-500/50 transition-all duration-300 h-full">
                {/* Gradient overlay on hover */}
                <div className={`absolute inset-0 rounded-3xl bg-gradient-to-br ${service.color} opacity-0 group-hover:opacity-10 transition-opacity duration-300`} />
                
                <div className="relative z-10">
                  <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${service.color} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
                    <service.icon className="w-7 h-7 text-white" />
                  </div>
                  
                  <h3 className="text-2xl text-white mb-3">{service.title}</h3>
                  <p className="text-gray-400">{service.description}</p>
                </div>

                {/* Corner accent */}
                <div className="absolute top-4 right-4 w-2 h-2 rounded-full bg-cyan-400 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
