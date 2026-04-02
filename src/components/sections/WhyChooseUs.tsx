import { motion } from "framer-motion";
import { CheckCircle2, Zap, Scaling, Lightbulb } from "lucide-react";

const REASONS = [
  {
    title: "AI-First Approach",
    description: "We don't just add AI; we build systems fundamentally designed around intelligent capabilities from day one.",
    icon: Zap
  },
  {
    title: "Scalable Architecture",
    description: "Future-proof microservices and cloud-native solutions that grow seamlessly with your enterprise.",
    icon: Scaling
  },
  {
    title: "Consulting-Led Model",
    description: "We partner with you to understand the business problem first, ensuring engineering aligns closely with strategy.",
    icon: CheckCircle2
  },
  {
    title: "Innovation-Driven",
    description: "Continuous R&D in emerging techs like GenAI, Web3, and advanced data analytics keep our clients ahead of the curve.",
    icon: Lightbulb
  }
];

export function WhyChooseUs() {
  return (
    <section className="py-24 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-6">Why Enterprises Choose Us</h2>
            <p className="text-lg text-slate-600 dark:text-slate-400">
              We go beyond writing code; we engineer competitive advantages.
            </p>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {REASONS.map((reason, index) => (
            <motion.div
              key={reason.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-white/50 dark:bg-slate-900/50 backdrop-blur-sm p-8 rounded-2xl border border-slate-200 dark:border-white/10 hover:bg-white dark:hover:bg-slate-800 transition-colors"
            >
              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-6 text-primary">
                <reason.icon className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold mb-3">{reason.title}</h3>
              <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed">
                {reason.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
