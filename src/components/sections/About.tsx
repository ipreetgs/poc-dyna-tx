import { motion } from "framer-motion";
import { Users, Globe2, Trophy, Target } from "lucide-react";

export function About() {
  const stats = [
    { label: "Engineers", value: "500+", icon: Users },
    { label: "Global Presence", value: "4 Offices", icon: Globe2 },
    { label: "Projects Delivered", value: "200+", icon: Trophy },
    { label: "Client Retention", value: "98%", icon: Target },
  ];

  return (
    <section id="about" className="py-24 relative overflow-hidden">
      <div className="absolute right-0 top-0 w-1/3 h-full bg-gradient-to-l from-primary/5 to-transparent skew-x-12 transform origin-top hidden lg:block"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-8"
          >
            <div>
              <h2 className="text-3xl md:text-4xl font-bold mb-6">Pioneering the Next Era of Digital Engineering</h2>
              <p className="text-lg text-slate-600 dark:text-slate-400 mb-4">
                We are a collective of visionaries, engineers, and data scientists committed to pushing the boundaries of what's possible. Our mission is to accelerate digital transformation through an AI-first approach.
              </p>
              <p className="text-lg text-slate-600 dark:text-slate-400">
                With a deep focus on scalable architecture and continuous innovation, we partner with enterprises to turn complex challenges into competitive advantages.
              </p>
            </div>

            <div className="flex gap-4">
              <a href="#contact" className="px-6 py-3 rounded-full bg-primary text-white font-medium hover:bg-blue-600 transition-colors">
                Our Story
              </a>
              <a href="#careers" className="px-6 py-3 rounded-full border border-slate-200 dark:border-white/10 font-medium hover:bg-slate-50 dark:hover:bg-white/5 transition-colors">
                Join Us
              </a>
            </div>
          </motion.div>

          <div className="grid grid-cols-2 gap-6">
            {stats.map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="glass p-8 rounded-2xl border border-slate-200 dark:border-white/10 flex flex-col items-center text-center hover:bg-primary/5 transition-colors"
              >
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mb-4">
                  <stat.icon className="w-6 h-6 text-primary" />
                </div>
                <h4 className="text-3xl font-bold text-slate-900 dark:text-white mb-2">{stat.value}</h4>
                <span className="text-sm font-medium text-slate-500 uppercase tracking-wider">{stat.label}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
