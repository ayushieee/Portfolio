import { motion } from "motion/react";
import { Lightbulb, MessageCircle, Rocket, Coffee, Target, Smile } from "lucide-react";

const vibes = [
  {
    icon: Lightbulb,
    title: "I ask 'why' a lot",
    description: "Not to annoy you. But because understanding the problem is half the solution.",
    color: "from-yellow-500 to-orange-500",
  },
  {
    icon: MessageCircle,
    title: "Over-communicate, intentionally",
    description: "No black holes here. You'll always know what's happening, what's blocked, and what's next.",
    color: "from-blue-500 to-cyan-500",
  },
  {
    icon: Rocket,
    title: "Ship fast, iterate faster",
    description: "Perfect is the enemy of done. Let's launch the MVP and improve based on real data.",
    color: "from-purple-500 to-pink-500",
  },
  {
    icon: Target,
    title: "Data over opinions",
    description: "I love a good gut feeling, but I trust numbers more. Let's A/B test that hypothesis.",
    color: "from-green-500 to-emerald-500",
  },
  {
    icon: Coffee,
    title: "Fueled by caffeine & curiosity",
    description: "Always learning, always experimenting. Also, I make great coffee recommendations.",
    color: "from-amber-500 to-yellow-500",
  },
  {
    icon: Smile,
    title: "Work should be fun",
    description: "We're solving problems, not curing diseases. Let's keep it light, collaborative, and human.",
    color: "from-pink-500 to-rose-500",
  },
];

export function WorkingWithMe() {
  return (
    <section className="py-24 bg-black relative overflow-hidden">
      {/* Playful background */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-1/4 left-10 w-64 h-64 bg-purple-600 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-1/4 right-10 w-64 h-64 bg-cyan-400 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }} />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-pink-500 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '2s' }} />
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
              What Working With Me Feels Like
            </span>
          </h2>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            Think: structured chaos with a side of dad jokes and data-driven decisions.
          </p>
        </motion.div>

        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {vibes.map((vibe, index) => (
            <motion.div
              key={vibe.title}
              initial={{ opacity: 0, scale: 0.9, rotate: -5 }}
              whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
              viewport={{ once: true }}
              transition={{ 
                duration: 0.5, 
                delay: index * 0.1,
                type: "spring",
                stiffness: 100,
              }}
              whileHover={{ 
                scale: 1.05, 
                rotate: 2,
                transition: { duration: 0.2 }
              }}
              className="group"
            >
              <div className="relative p-6 rounded-3xl bg-gradient-to-br from-gray-900 to-gray-900/50 border border-gray-800 hover:border-transparent transition-all duration-300 overflow-hidden h-full">
                {/* Gradient glow on hover */}
                <div className={`absolute inset-0 rounded-3xl bg-gradient-to-br ${vibe.color} opacity-0 group-hover:opacity-20 transition-opacity duration-300`} />
                
                <div className="relative z-10">
                  <div className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${vibe.color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}>
                    <vibe.icon className="w-6 h-6 text-white" />
                  </div>
                  
                  <h3 className="text-xl text-white mb-3">{vibe.title}</h3>
                  <p className="text-gray-400 text-sm">{vibe.description}</p>
                </div>

                {/* Sparkle effect */}
                <div className="absolute top-3 right-3">
                  <div className={`w-1.5 h-1.5 rounded-full bg-gradient-to-r ${vibe.color} opacity-0 group-hover:opacity-100 transition-opacity duration-300`} />
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Personal quote */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-16 text-center"
        >
          <div className="inline-block p-8 rounded-3xl bg-gradient-to-r from-purple-900/40 to-cyan-900/40 border border-purple-500/40 backdrop-blur-sm">
            <p className="text-2xl text-white mb-3">
              "I don't have all the answers."
            </p>
            <p className="text-lg text-cyan-400 mb-2">
              "But I know how to find them, test them, and ship them."
            </p>
            <p className="text-gray-500">
              — My LinkedIn headline if it was honest
            </p>
          </div>
        </motion.div>

        {/* Fun facts grid */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="mt-16 max-w-4xl mx-auto"
        >
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-center">
            <div className="p-4 rounded-2xl bg-purple-900/20 border border-purple-500/20">
              <div className="text-3xl text-purple-400 mb-1">∞</div>
              <p className="text-sm text-gray-400">Slack messages sent</p>
            </div>
            <div className="p-4 rounded-2xl bg-cyan-900/20 border border-cyan-500/20">
              <div className="text-3xl text-cyan-400 mb-1">0</div>
              <p className="text-sm text-gray-400">Pointless meetings tolerated</p>
            </div>
            <div className="p-4 rounded-2xl bg-pink-900/20 border border-pink-500/20">
              <div className="text-3xl text-pink-400 mb-1">100%</div>
              <p className="text-sm text-gray-400">Commitment to shipping</p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
