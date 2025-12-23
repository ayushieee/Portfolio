import { motion } from "motion/react";
import { Calendar, Rocket, TrendingUp, Sparkles, Award } from "lucide-react";

const timeline = [
  {
    year: "2024",
    icon: Award,
    title: "Senior PM & Growth Strategist",
    company: "Leading SaaS Company",
    description: "Orchestrating product roadmaps that actually ship. Turned data dashboards into revenue growth engines.",
    color: "from-purple-500 to-pink-500",
  },
  {
    year: "2022-2023",
    icon: Rocket,
    title: "Digital Project Manager",
    company: "Tech Startup",
    description: "Led cross-functional teams through the chaos of rapid growth. Automated workflows that saved 100+ hours/month.",
    color: "from-cyan-500 to-blue-500",
  },
  {
    year: "2020-2022",
    icon: TrendingUp,
    title: "Product Operations Lead",
    company: "Digital Agency",
    description: "Built processes from scratch. Took delivery timelines from 'eventually' to 'on time, every time'.",
    color: "from-pink-500 to-purple-500",
  },
  {
    year: "2018-2020",
    icon: Sparkles,
    title: "Junior PM & Analyst",
    company: "Consulting Firm",
    description: "Learned to love spreadsheets, Gantt charts, and stakeholder management. Started turning coffee into features.",
    color: "from-blue-500 to-cyan-500",
  },
];

export function Timeline() {
  return (
    <section className="py-24 bg-gradient-to-br from-gray-900 via-black to-gray-900 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute top-1/4 left-0 w-72 h-72 bg-purple-600 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-0 w-72 h-72 bg-cyan-400 rounded-full blur-3xl" />
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-purple-900/30 border border-purple-500/30 text-purple-400 mb-6">
            <Calendar className="w-4 h-4" />
            <span>The Journey</span>
          </div>
          <h2 className="text-5xl md:text-6xl mb-6">
            <span className="bg-gradient-to-r from-purple-400 via-pink-400 to-cyan-400 bg-clip-text text-transparent">
              Career Timeline
            </span>
          </h2>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            From "what's a sprint?" to "let me optimize that workflow" — here's the story:
          </p>
        </motion.div>

        <div className="max-w-4xl mx-auto relative">
          {/* Vertical line */}
          <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-purple-500 via-cyan-500 to-pink-500 opacity-30" />

          <div className="space-y-12">
            {timeline.map((item, index) => (
              <motion.div
                key={item.year}
                initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className={`relative flex items-center gap-8 ${
                  index % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
                }`}
              >
                {/* Timeline node */}
                <div className="absolute left-8 md:left-1/2 -ml-4 md:-ml-6 z-10">
                  <div className={`w-8 h-8 md:w-12 md:h-12 rounded-full bg-gradient-to-br ${item.color} flex items-center justify-center border-4 border-gray-900`}>
                    <item.icon className="w-4 h-4 md:w-6 md:h-6 text-white" />
                  </div>
                </div>

                {/* Content card */}
                <div className={`w-full md:w-[calc(50%-3rem)] ml-20 md:ml-0 ${index % 2 === 0 ? "md:mr-auto" : "md:ml-auto"}`}>
                  <motion.div
                    whileHover={{ scale: 1.02, y: -4 }}
                    className="group p-6 rounded-3xl bg-gray-900/50 border border-gray-800 hover:border-purple-500/50 backdrop-blur-sm transition-all duration-300"
                  >
                    <div className={`inline-block px-3 py-1 rounded-full bg-gradient-to-r ${item.color} text-white text-sm mb-3`}>
                      {item.year}
                    </div>
                    
                    <h3 className="text-2xl text-white mb-1">{item.title}</h3>
                    <p className="text-cyan-400 mb-3">{item.company}</p>
                    <p className="text-gray-400">{item.description}</p>

                    {/* Decorative corner */}
                    <div className="absolute top-4 right-4 w-2 h-2 rounded-full bg-cyan-400 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  </motion.div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Fun ending */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-16 text-center"
        >
          <div className="inline-block p-6 rounded-3xl bg-gradient-to-r from-purple-900/30 to-cyan-900/30 border border-purple-500/30 backdrop-blur-sm">
            <p className="text-lg text-purple-400">
              Plot twist: I've been caffeinated this entire time ☕
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
