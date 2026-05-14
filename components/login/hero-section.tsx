"use client";

import { motion } from "framer-motion";
import { Briefcase, Mail, Sparkles, BarChart3, CheckCircle, Zap, Shield } from "lucide-react";
import Link from "next/link";

const features = [
  {
    icon: Mail,
    title: "Gmail Integration",
    description: "Automatically sync and parse job emails from your inbox",
  },
  {
    icon: Sparkles,
    title: "AI-Powered Sorting",
    description: "Smart categorization by role, company, and status",
  },
  {
    icon: BarChart3,
    title: "Application Tracking",
    description: "Visual dashboard to track your entire job hunt",
  },
  {
    icon: Zap,
    title: "Instant Alerts",
    description: "Never miss deadlines or follow-up reminders",
  },
];

const stats = [
  { value: "10K+", label: "Jobs Tracked" },
  { value: "500+", label: "Active Users" },
  { value: "95%", label: "Time Saved" },
];

export function HeroSection() {
  return (
    <div className="flex flex-col justify-center h-full p-8 lg:p-12 xl:p-16">
      {/* Logo */}
      <motion.div
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.5 }}
      >
        <Link href="/" className="flex items-center gap-3 mb-10 group">
          <div className="relative">
            <div className="absolute inset-0 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-xl blur-lg opacity-50" />
            <div className="relative flex items-center justify-center w-12 h-12 rounded-xl bg-gradient-to-br from-blue-500 to-cyan-500">
              <Briefcase className="w-6 h-6 text-white" />
            </div>
          </div>
          <span className="text-xl font-semibold text-foreground">Job Lelo</span>
        </Link>
      </motion.div>

      {/* Main heading */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.1 }}
      >
        <h1 className="mb-6 text-balance text-4xl font-bold leading-tight tracking-tight text-foreground md:text-5xl lg:text-6xl">
          Your AI-Powered
          <br />
          <span className="bg-gradient-to-r from-blue-500 via-cyan-500 to-indigo-500 bg-clip-text text-transparent dark:from-blue-400 dark:via-cyan-400 dark:to-indigo-400">
            Job Hunt Assistant
          </span>
        </h1>
        <p className="mb-10 max-w-lg text-lg leading-relaxed text-muted-foreground md:text-xl">
          Connect your Gmail and let our AI automatically organize, categorize, and track 
          every job opportunity. Focus on landing your dream job, not managing spreadsheets.
        </p>
      </motion.div>

      {/* Features grid */}
      <motion.div
        className="grid grid-cols-1 lg:grid-cols-2 gap-4 mb-10"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6, delay: 0.3 }}
      >
        {features.map((feature, index) => (
          <motion.div
            key={feature.title}
            className="flex items-start gap-3 rounded-xl border border-border bg-muted/40 p-4 transition-colors hover:bg-muted/60 dark:border-white/[0.06] dark:bg-white/[0.03] dark:hover:bg-white/[0.05]"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.4 + index * 0.1 }}
          >
            <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-gradient-to-br from-blue-500/20 to-cyan-500/20 flex items-center justify-center">
              <feature.icon className="w-5 h-5 text-blue-400" />
            </div>
            <div className="min-w-0">
              <h3 className="mb-1 text-sm font-semibold text-foreground">{feature.title}</h3>
              <p className="text-xs leading-relaxed text-muted-foreground">{feature.description}</p>
            </div>
          </motion.div>
        ))}
      </motion.div>

      {/* Dashboard preview */}
      <motion.div
        className="relative overflow-hidden rounded-xl border border-border bg-card/80 p-4 dark:border-white/[0.08] dark:bg-white/[0.02]"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.6 }}
      >
        <div className="absolute inset-0 bg-gradient-to-br from-blue-500/10 to-cyan-500/10 dark:from-blue-500/5 dark:to-cyan-500/5" />
        <div className="relative">
          {/* Mini dashboard header */}
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-green-400" />
              <span className="text-xs text-muted-foreground">Live Dashboard Preview</span>
            </div>
            <div className="flex gap-1">
              <div className="h-2 w-2 rounded-full bg-muted-foreground/30 dark:bg-zinc-700" />
              <div className="h-2 w-2 rounded-full bg-muted-foreground/30 dark:bg-zinc-700" />
              <div className="h-2 w-2 rounded-full bg-muted-foreground/30 dark:bg-zinc-700" />
            </div>
          </div>

          {/* Job cards preview */}
          <div className="space-y-2">
            {[
              { company: "Google", role: "Senior Frontend Engineer", status: "Interview", statusColor: "bg-blue-500" },
              { company: "Stripe", role: "Full Stack Developer", status: "Applied", statusColor: "bg-yellow-500" },
              { company: "Vercel", role: "Software Engineer", status: "Offer", statusColor: "bg-green-500" },
            ].map((job, index) => (
              <motion.div
                key={job.company}
                className="flex items-center justify-between gap-3 rounded-lg border border-border bg-muted/30 p-3 dark:border-white/[0.05] dark:bg-white/[0.03]"
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.3, delay: 0.8 + index * 0.1 }}
              >
                <div className="flex min-w-0 items-center gap-3">
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br from-muted to-muted-foreground/30 text-xs font-bold text-foreground dark:from-zinc-700 dark:to-zinc-800 dark:text-white">
                    {job.company[0]}
                  </div>
                  <div className="min-w-0">
                    <p className="truncate text-sm font-medium text-foreground">{job.company}</p>
                    <p className="truncate text-xs text-muted-foreground">{job.role}</p>
                  </div>
                </div>
                <span
                  className={`shrink-0 px-2 py-1 rounded-full text-[10px] sm:text-xs font-medium text-white ${job.statusColor}`}
                >
                  {job.status}
                </span>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.div>

      {/* Stats */}
      <motion.div
        className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-4 border-t border-border pt-8 dark:border-white/[0.06]"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6, delay: 1 }}
      >
        {stats.map((stat) => (
          <div key={stat.label}>
            <p className="text-2xl font-bold text-foreground">{stat.value}</p>
            <p className="text-xs text-muted-foreground">{stat.label}</p>
          </div>
        ))}
      </motion.div>

      {/* Trust line — factual, not compliance claims */}
      <motion.div
        className="flex flex-wrap items-center gap-x-4 gap-y-2 mt-6"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6, delay: 1.1 }}
      >
        <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
          <Shield className="h-3.5 w-3.5 shrink-0 text-green-600 dark:text-green-400" />
          <span>Encryption in transit (TLS)</span>
        </div>
        <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
          <CheckCircle className="h-3.5 w-3.5 shrink-0 text-green-600 dark:text-green-400" />
          <span>You control connected accounts</span>
        </div>
      </motion.div>
    </div>
  );
}
