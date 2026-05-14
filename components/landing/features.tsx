"use client";

import { motion } from "framer-motion";
import { 
  Mail, 
  BarChart3, 
  FolderKanban, 
  Shield, 
  Bell, 
  Zap,
  Search,
  Clock
} from "lucide-react";

const features = [
  {
    icon: Mail,
    title: "Gmail Integration",
    description: "Automatically sync job-related emails from your inbox. No manual entry required.",
    color: "from-red-500 to-orange-400",
    shadowColor: "shadow-red-500/20",
  },
  {
    icon: FolderKanban,
    title: "Smart Categorization",
    description: "AI sorts opportunities by domain — Software, Data Science, Marketing, Design, and more.",
    color: "from-blue-500 to-cyan-400",
    shadowColor: "shadow-blue-500/20",
  },
  {
    icon: BarChart3,
    title: "Application Tracking",
    description: "Track every application stage from applied to offer. Visualize your job hunt progress.",
    color: "from-green-500 to-emerald-400",
    shadowColor: "shadow-green-500/20",
  },
  {
    icon: Bell,
    title: "Smart Alerts",
    description: "Get notified about interview schedules, follow-ups, and important deadlines.",
    color: "from-yellow-500 to-amber-400",
    shadowColor: "shadow-yellow-500/20",
  },
  {
    icon: Search,
    title: "Powerful Search",
    description: "Find any job opportunity instantly with advanced filters and search capabilities.",
    color: "from-purple-500 to-pink-400",
    shadowColor: "shadow-purple-500/20",
  },
  {
    icon: Shield,
    title: "Secure & Private",
    description: "Your data is encrypted and never shared. We only read job-related emails.",
    color: "from-cyan-500 to-blue-400",
    shadowColor: "shadow-cyan-500/20",
  },
  {
    icon: Clock,
    title: "Activity Timeline",
    description: "See a complete history of all your applications and interactions in one place.",
    color: "from-pink-500 to-rose-400",
    shadowColor: "shadow-pink-500/20",
  },
  {
    icon: Zap,
    title: "Lightning Fast",
    description: "Built for speed. Access your job dashboard instantly from any device.",
    color: "from-amber-500 to-yellow-400",
    shadowColor: "shadow-amber-500/20",
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5 },
  },
};

export function Features() {
  return (
    <section id="features" className="relative py-24 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-1.5 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-sm font-medium mb-4">
            Features
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4 text-balance">
            Sab Kuch Ek Jagah,
            <br />
            <span className="bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
              Bilkul Sorted
            </span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Everything you need to organize your job search, powered by AI and designed for simplicity.
          </p>
        </motion.div>

        {/* Features Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 xl:grid-cols-4 gap-6"
        >
          {features.map((feature) => (
            <motion.div
              key={feature.title}
              variants={itemVariants}
              className="group relative p-6 rounded-2xl bg-white/[0.02] border border-white/10 hover:border-white/20 transition-all duration-300 hover:-translate-y-1"
            >
              {/* Icon */}
              <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${feature.color} flex items-center justify-center mb-4 shadow-lg ${feature.shadowColor} group-hover:scale-110 transition-transform`}>
                <feature.icon className="w-6 h-6 text-white" />
              </div>

              {/* Content */}
              <h3 className="text-lg font-semibold text-foreground mb-2">
                {feature.title}
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                {feature.description}
              </p>

              {/* Hover Glow */}
              <div className={`absolute inset-0 rounded-2xl bg-gradient-to-br ${feature.color} opacity-0 group-hover:opacity-5 transition-opacity -z-10`} />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
