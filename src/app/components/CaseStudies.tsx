import { motion } from "motion/react";
import { ArrowUpRight, Clock, Users, TrendingUp } from "lucide-react";

const caseStudies = [
  {
    tag: "SaaS Growth",
    title: "Scaled User Onboarding Flow",
    challenge: "Complex 12-step onboarding was losing 60% of users",
    solution: "Redesigned to 4-step progressive onboarding with contextual guidance",
    result: "Reduced drop-off by 45%, increased activation rate by 38%",
    metrics: ["45% Drop-off Reduction", "38% Activation Lift", "2.5 weeks to Ship"],
    gradient: "from-purple-500 to-pink-500",
    icon: Users,
  },
  {
    tag: "Automation Win",
    title: "Automated Reporting Pipeline",
    challenge: "Marketing team spent 20+ hours/week on manual report compilation",
    solution: "Built automated dashboard using GA4, Google Ads APIs, and Zapier integrations",
    result: "Saved 85+ hours monthly, gave real-time insights instead of week-old data",
    metrics: ["85hrs Saved/Month", "Real-time Data", "100% Team Adoption"],
    gradient: "from-cyan-500 to-blue-500",
    icon: Clock,
  },
  {
    tag: "Product Launch",
    title: "Zero to Hero Feature Launch",
    challenge: "Launch new analytics module in 6 weeks with limited engineering bandwidth",
    solution: "Prioritized MVP ruthlessly, coordinated cross-functional sprints, shipped iteratively",
    result: "Launched on time, 40% of users adopted within first month",
    metrics: ["On-time Delivery", "40% D30 Adoption", "Zero Major Bugs"],
    gradient: "from-pink-500 to-purple-500",
    icon: TrendingUp,
  },
];

export function CaseStudies() {
  return (
    <section id="work" className="py-24 bg-gradient-to-br from-gray-900 via-black to-gray-900 relative overflow-hidden">
      {/* Background grid */}
      <div className="absolute inset-0 opacity-10">
        <div 
          className="absolute inset-0" 
          style={{
            backgroundImage: `
              linear-gradient(to right, rgba(6, 182, 212, 0.1) 1px, transparent 1px),
              linear-gradient(to bottom, rgba(6, 182, 212, 0.1) 1px, transparent 1px)
            `,
            backgroundSize: '80px 80px',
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
            <span className="bg-gradient-to-r from-purple-400 via-pink-400 to-cyan-400 bg-clip-text text-transparent">
              Case Studies
            </span>
          </h2>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            Real problems. Real solutions. Real results. Here's what shipped looks like:
          </p>
        </motion.div>

        <div className="max-w-6xl mx-auto space-y-8">
          {caseStudies.map((study, index) => (
            <motion.div
              key={study.title}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="group"
            >
              <div className="relative p-8 md:p-10 rounded-3xl bg-gray-900/50 border border-gray-800 hover:border-transparent transition-all duration-300 overflow-hidden">
                {/* Gradient border on hover */}
                <div className={`absolute inset-0 rounded-3xl bg-gradient-to-br ${study.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-300 blur-xl`} />
                <div className="absolute inset-[1px] rounded-3xl bg-gray-900" />

                <div className="relative z-10">
                  {/* Header */}
                  <div className="flex items-start justify-between gap-4 mb-6">
                    <div className="flex items-center gap-4">
                      <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${study.gradient} flex items-center justify-center shrink-0`}>
                        <study.icon className="w-7 h-7 text-white" />
                      </div>
                      <div>
                        <div className={`inline-block px-3 py-1 rounded-full bg-gradient-to-r ${study.gradient} text-white text-sm mb-2`}>
                          {study.tag}
                        </div>
                        <h3 className="text-3xl text-white">{study.title}</h3>
                      </div>
                    </div>
                    <ArrowUpRight className="w-6 h-6 text-gray-600 group-hover:text-cyan-400 group-hover:rotate-45 transition-all duration-300" />
                  </div>

                  {/* Content grid */}
                  <div className="grid md:grid-cols-3 gap-6 mb-6">
                    <div>
                      <p className="text-sm text-gray-500 mb-2">Challenge</p>
                      <p className="text-gray-300">{study.challenge}</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-500 mb-2">Solution</p>
                      <p className="text-gray-300">{study.solution}</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-500 mb-2">Result</p>
                      <p className={`bg-gradient-to-r ${study.gradient} bg-clip-text text-transparent`}>
                        {study.result}
                      </p>
                    </div>
                  </div>

                  {/* Metrics */}
                  <div className="flex flex-wrap gap-3 pt-6 border-t border-gray-800">
                    {study.metrics.map((metric, i) => (
                      <div
                        key={i}
                        className="px-4 py-2 rounded-full bg-gray-800/50 text-gray-300 text-sm border border-gray-700"
                      >
                        {metric}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-16 text-center"
        >
          <p className="text-xl text-gray-400 mb-6">
            Want to hear more war stories? Let's chat.
          </p>
          <a
            href="#contact"
            className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-gradient-to-r from-purple-600 to-cyan-500 text-white hover:shadow-lg hover:shadow-purple-500/50 transition-all duration-300 hover:scale-105"
          >
            Get in Touch
            <ArrowUpRight className="w-5 h-5" />
          </a>
        </motion.div>
      </div>
    </section>
  );
}
