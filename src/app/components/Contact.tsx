import { motion } from "motion/react";
import { Mail, Linkedin, X, Github, Send, MapPin } from "lucide-react";

export function Contact() {
  return (
    <section
      id="contact"
      className="py-24 bg-gradient-to-br from-black via-purple-950 to-black relative overflow-hidden"
    >
      {/* Animated background */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-purple-600 rounded-full blur-3xl animate-pulse" />
        <div
          className="absolute bottom-0 right-1/4 w-96 h-96 bg-cyan-400 rounded-full blur-3xl animate-pulse"
          style={{ animationDelay: "1s" }}
        />
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-5xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-5xl md:text-7xl mb-6">
              <span className="bg-gradient-to-r from-purple-400 via-pink-400 to-cyan-400 bg-clip-text text-transparent">
                Let's Build Something
              </span>
            </h2>
            <p className="text-xl text-gray-300 max-w-2xl mx-auto">
              Have a project that needs structure? A team that needs direction?
              Or just want to chat about product strategy over virtual coffee?
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-8 mb-12">
            {/* Contact Info */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="space-y-6"
            >
              <div className="p-8 rounded-3xl bg-gray-900/50 border border-gray-800 backdrop-blur-sm">
                <h3 className="text-2xl text-white mb-6">Get In Touch</h3>

                <div className="space-y-4">
                  <a
                    href="mailto:ayushilenin23@gmail.com"
                    className="group flex items-center gap-4 p-4 rounded-2xl bg-gray-800/50 hover:bg-gradient-to-r hover:from-purple-900/30 hover:to-cyan-900/30 border border-gray-700 hover:border-purple-500/50 transition-all duration-300"
                  >
                    <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center shrink-0">
                      <Mail className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <p className="text-sm text-gray-400">Email</p>
                      <p className="text-white group-hover:text-cyan-400 transition-colors">
                        ayushilenin23@gmail.com
                      </p>
                    </div>
                  </a>

                  <div className="flex items-center gap-4 p-4 rounded-2xl bg-gray-800/50 border border-gray-700">
                    <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-cyan-500 to-blue-500 flex items-center justify-center shrink-0">
                      <MapPin className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <p className="text-sm text-gray-400">Location</p>
                      <p className="text-white">Hyderabad</p>
                    </div>
                  </div>
                </div>

                <div className="mt-6 pt-6 border-t border-gray-800">
                  <p className="text-sm text-gray-400 mb-4">Connect on social</p>
                  <div className="flex gap-3">
                    {[
                      {
                        icon: Linkedin,
                        href: "https://www.linkedin.com/in/ayushiie",
                        color: "from-blue-600 to-blue-500",
                      },
                      {
                        icon: X,
                        href: "https://x.com/ayushhie",
                        color: "from-cyan-500 to-blue-500",
                      },
                      {
                        icon: Github,
                        href: "https://github.com/ayushieee",
                        color: "from-gray-700 to-gray-600",
                      },
                    ].map((social, index) => (
                      <motion.a
                        key={index}
                        href={social.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        whileHover={{ scale: 1.1, rotate: 5 }}
                        whileTap={{ scale: 0.95 }}
                        className={`w-12 h-12 rounded-xl bg-gradient-to-br ${social.color} flex items-center justify-center hover:shadow-lg transition-all duration-300`}
                      >
                        <social.icon className="w-5 h-5 text-white" />
                      </motion.a>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Contact Form */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <div className="p-8 rounded-3xl bg-gradient-to-br from-gray-900/50 to-gray-900/30 border border-gray-800 backdrop-blur-sm">
                <h3 className="text-2xl text-white mb-6">Quick Message</h3>

                <form
                  action="https://formspree.io/f/xqeznlve"
                  method="POST"
                  className="space-y-4"
                >
                  <input
                    type="text"
                    name="name"
                    placeholder="Your Name"
                    required
                    className="w-full px-4 py-3 rounded-xl bg-gray-800/50 border border-gray-700 text-white placeholder-gray-500 focus:border-purple-500 focus:outline-none transition-colors"
                  />

                  <input
                    type="email"
                    name="email"
                    placeholder="Your Email"
                    required
                    className="w-full px-4 py-3 rounded-xl bg-gray-800/50 border border-gray-700 text-white placeholder-gray-500 focus:border-purple-500 focus:outline-none transition-colors"
                  />

                  <textarea
                    rows={4}
                    name="message"
                    placeholder="What's on your mind?"
                    required
                    className="w-full px-4 py-3 rounded-xl bg-gray-800/50 border border-gray-700 text-white placeholder-gray-500 focus:border-purple-500 focus:outline-none transition-colors resize-none"
                  />

                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    type="submit"
                    className="w-full flex items-center justify-center gap-2 px-6 py-4 rounded-xl bg-gradient-to-r from-purple-600 to-cyan-500 text-white hover:shadow-lg hover:shadow-purple-500/50 transition-all duration-300"
                  >
                    Send Message
                    <Send className="w-5 h-5" />
                  </motion.button>
                </form>
              </div>
            </motion.div>
          </div>

          {/* Final CTA */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="text-center"
          >
            <div className="inline-block p-8 rounded-3xl bg-gradient-to-r from-purple-900/40 to-cyan-900/40 border border-purple-500/40 backdrop-blur-sm">
              <p className="text-2xl text-white mb-2">
                Ready to turn chaos into shipped features?
              </p>
              <p className="text-lg text-cyan-400">
                Let's make it happen. 🚀
              </p>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Footer */}
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay: 0.4 }}
        className="mt-20 pt-8 border-t border-gray-800 text-center"
      >
        <p className="text-gray-500">
          © 2026 Ayushi Kaushik. Built with React, Tailwind, and excessive
          amounts of coffee.
        </p>
      </motion.div>
    </section>
  );
}
