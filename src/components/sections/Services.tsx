import { motion } from "framer-motion";
import { BrainCircuit, Code2, Cloud, Database, Network, ShieldCheck } from "lucide-react";

const SERVICES = [
  {
    id: 1,
    title: "AI / GenAI Development",
    description: "Leverage large language models and machine learning to build intelligent applications that automate workflows and generate insights.",
    icon: BrainCircuit,
    color: "from-blue-500 to-cyan-400"
  },
  {
    id: 2,
    title: "Application Development",
    description: "End-to-end custom software development with scalable microservices architectures and modern frontend frameworks.",
    icon: Code2,
    color: "from-purple-500 to-pink-400"
  },
  {
    id: 3,
    title: "Cloud Engineering",
    description: "Seamless cloud migrations, cloud-native application modernization, and optimized infrastructure on AWS, Azure, or GCP.",
    icon: Cloud,
    color: "from-emerald-500 to-teal-400"
  },
  {
    id: 4,
    title: "Data Engineering",
    description: "Robust data pipelines, data warehouses, and analytics platforms to turn your siloed data into actionable intelligence.",
    icon: Database,
    color: "from-orange-500 to-amber-400"
  },
  {
    id: 5,
    title: "DevOps & SRE",
    description: "Automated CI/CD pipelines, infrastructure as code, and continuous monitoring to accelerate delivery and ensure uptime.",
    icon: Network,
    color: "from-indigo-500 to-blue-400"
  },
  {
    id: 6,
    title: "Quality Engineering",
    description: "Shift-left testing, test automation frameworks, and performance testing to ensure flawless user experiences.",
    icon: ShieldCheck,
    color: "from-rose-500 to-red-400"
  }
];

export function Services() {
  return (
    <section id="services" className="py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-6">Our Core Capabilities</h2>
            <p className="text-lg text-slate-600 dark:text-slate-400">
              We offer comprehensive digital engineering services to help you build the systems of tomorrow, today.
            </p>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {SERVICES.map((service, index) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group relative"
            >
              <div className="absolute inset-0 bg-gradient-to-br opacity-0 group-hover:opacity-10 dark:group-hover:opacity-20 transition-opacity duration-300 rounded-2xl blur-xl" style={{ backgroundImage: `linear-gradient(to bottom right, var(--tw-gradient-stops))` }}></div>
              <div className="relative h-full glass border border-slate-200 dark:border-white/10 p-8 rounded-2xl hover:-translate-y-2 transition-transform duration-300">
                <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${service.color} p-0.5 mb-6 shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                  <div className="w-full h-full bg-white dark:bg-slate-900 rounded-[10px] flex items-center justify-center">
                    <service.icon className="w-6 h-6 text-slate-900 dark:text-white" />
                  </div>
                </div>
                <h3 className="text-xl font-bold mb-4">{service.title}</h3>
                <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed">
                  {service.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
