import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

const CASE_STUDIES = [
  {
    title: "Global Bank Core Modernization",
    category: "BFSI",
    image: "https://images.unsplash.com/photo-1501167786227-4cba60f6d58f?auto=format&fit=crop&q=80&w=800",
    problem: "Legacy monolithic architecture preventing rapid feature rollout and scaling.",
    solution: "Migrated to a cloud-native microservices architecture on AWS with automated CI/CD.",
    impact: "60% faster time-to-market, 99.999% uptime, and 40% reduction in infra costs."
  },
  {
    title: "AI-Powered Claims Processing",
    category: "Insurance",
    image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&q=80&w=800",
    problem: "Manual, slow claims processing leading to low customer satisfaction.",
    solution: "Implemented an LLM-based document extraction and automated decision engine.",
    impact: "Reduced processing time from 3 days to under 5 minutes; 85% straight-through processing."
  }
];

export function CaseStudies() {
  return (
    <section id="case-studies" className="py-24 bg-slate-50 dark:bg-slate-900/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="max-w-2xl"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-6">Proven Impact</h2>
            <p className="text-lg text-slate-600 dark:text-slate-400">
              Transforming complex engineering challenges into measurable business success.
            </p>
          </motion.div>
          <motion.a
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            href="#"
            className="flex items-center gap-2 text-primary font-medium hover:text-blue-600 transition-colors"
          >
            View All Case Studies
            <ArrowRight className="w-4 h-4" />
          </motion.a>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {CASE_STUDIES.map((study, index) => (
            <motion.div
              key={study.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.2 }}
              className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-white/10 overflow-hidden hover:shadow-xl dark:hover:shadow-primary/5 transition-all duration-300 group"
            >
              <div className="h-48 overflow-hidden relative">
                <div className="absolute top-4 left-4 z-10 px-3 py-1 bg-white/90 dark:bg-black/50 backdrop-blur-md rounded-full text-xs font-semibold tracking-wide uppercase">
                  {study.category}
                </div>
                <img 
                  src={study.image} 
                  alt={study.title} 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="p-8">
                <h3 className="text-2xl font-bold mb-6">{study.title}</h3>
                
                <div className="space-y-4">
                  <div>
                    <h4 className="text-sm font-semibold text-rose-500 mb-1 uppercase tracking-wider">Problem</h4>
                    <p className="text-slate-600 dark:text-slate-400 text-sm">{study.problem}</p>
                  </div>
                  <div>
                    <h4 className="text-sm font-semibold text-primary mb-1 uppercase tracking-wider">Solution</h4>
                    <p className="text-slate-600 dark:text-slate-400 text-sm">{study.solution}</p>
                  </div>
                  <div className="bg-emerald-50 dark:bg-emerald-500/10 p-4 rounded-xl mt-6">
                    <h4 className="text-sm font-semibold text-emerald-600 dark:text-emerald-400 mb-1 uppercase tracking-wider">Impact</h4>
                    <p className="text-emerald-800 dark:text-emerald-200 font-medium">{study.impact}</p>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
