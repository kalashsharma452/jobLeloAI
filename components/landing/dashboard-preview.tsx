"use client";

import { motion } from "framer-motion";
import { 
  Search, 
  Bell, 
  Settings, 
  Plus,
  MoreHorizontal,
  TrendingUp,
  Users,
  Briefcase,
  Clock,
  CheckCircle2,
  XCircle,
  AlertCircle
} from "lucide-react";

const jobApplications = [
  {
    company: "Google",
    role: "Software Engineer",
    logo: "G",
    logoColor: "from-blue-500 to-green-500",
    status: "Interview",
    statusColor:
      "bg-yellow-500/15 text-yellow-800 dark:bg-yellow-500/20 dark:text-yellow-400",
    date: "2 days ago",
    domain: "Software Development",
  },
  {
    company: "Microsoft",
    role: "Product Manager",
    logo: "M",
    logoColor: "from-blue-600 to-cyan-500",
    status: "Applied",
    statusColor: "bg-blue-500/15 text-blue-800 dark:bg-blue-500/20 dark:text-blue-400",
    date: "5 days ago",
    domain: "Product",
  },
  {
    company: "Amazon",
    role: "Data Scientist",
    logo: "A",
    logoColor: "from-orange-500 to-yellow-500",
    status: "Offer",
    statusColor: "bg-green-500/15 text-green-800 dark:bg-green-500/20 dark:text-green-400",
    date: "1 week ago",
    domain: "Data Science",
  },
  {
    company: "Meta",
    role: "UX Designer",
    logo: "M",
    logoColor: "from-blue-500 to-purple-500",
    status: "Rejected",
    statusColor: "bg-red-500/15 text-red-800 dark:bg-red-500/20 dark:text-red-400",
    date: "2 weeks ago",
    domain: "Design",
  },
];

const stats = [
  { label: "Total Applications", value: "47", icon: Briefcase, change: "+12 this week" },
  { label: "Interviews Scheduled", value: "8", icon: Users, change: "+3 upcoming" },
  { label: "Response Rate", value: "34%", icon: TrendingUp, change: "+5% vs last month" },
  { label: "Avg. Response Time", value: "4.2d", icon: Clock, change: "-0.8d improvement" },
];

export function DashboardPreview() {
  return (
    <section id="dashboard" className="relative py-24 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-1.5 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 text-sm font-medium mb-4">
            Dashboard
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4 text-balance">
            Apna Job Dashboard,
            <br />
            <span className="bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent">
              Ekdum Clean
            </span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            A beautiful, intuitive dashboard to track all your job applications at a glance.
          </p>
        </motion.div>

        {/* Dashboard Preview */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="relative"
        >
          {/* Glow Effect */}
          <div className="absolute inset-0 bg-gradient-to-r from-blue-500/20 via-cyan-500/20 to-purple-500/20 rounded-3xl blur-3xl -z-10" />
          
          {/* Dashboard Container — theme-aware (light + dark) */}
          <div className="relative overflow-hidden rounded-2xl border border-border bg-card text-card-foreground shadow-xl backdrop-blur-xl dark:shadow-2xl">
            {/* Top Bar */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border px-3 py-3 sm:px-6 sm:py-4">
              <div className="flex min-w-0 items-center gap-2 sm:gap-4">
                <div className="flex min-w-0 items-center gap-2">
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br from-blue-500 to-cyan-400">
                    <Briefcase className="h-4 w-4 text-white" />
                  </div>
                  <span className="truncate font-semibold text-foreground">Job Lelo</span>
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-end gap-2 sm:gap-3">
                <div className="hidden min-w-0 items-center gap-2 rounded-xl border border-border bg-muted/60 px-3 py-2 sm:flex sm:px-4">
                  <Search className="h-4 w-4 shrink-0 text-muted-foreground" />
                  <span className="truncate text-sm text-muted-foreground">Search jobs…</span>
                </div>
                <button
                  type="button"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-transparent bg-muted/50 transition-colors hover:bg-muted dark:hover:bg-muted/80"
                  aria-label="Notifications"
                >
                  <Bell className="h-5 w-5 text-muted-foreground" />
                </button>
                <button
                  type="button"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-transparent bg-muted/50 transition-colors hover:bg-muted dark:hover:bg-muted/80"
                  aria-label="Settings"
                >
                  <Settings className="h-5 w-5 text-muted-foreground" />
                </button>
                <div className="h-10 w-10 shrink-0 rounded-full bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center text-white text-sm font-medium">
                  R
                </div>
              </div>
            </div>

            {/* Main Content */}
            <div className="p-3 sm:p-6">
              {/* Stats Grid */}
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 mb-6">
                {stats.map((stat) => (
                  <div
                    key={stat.label}
                    className="rounded-xl border border-border bg-muted/40 p-4 dark:bg-muted/20"
                  >
                    <div className="flex items-start justify-between gap-2 mb-2 sm:mb-3">
                      <stat.icon className="w-5 h-5 shrink-0 text-muted-foreground" />
                      <span className="text-right text-[10px] leading-tight text-emerald-600 dark:text-green-400 sm:text-xs">
                        {stat.change}
                      </span>
                    </div>
                    <div className="text-xl sm:text-2xl font-bold text-foreground mb-1">{stat.value}</div>
                    <div className="text-[11px] sm:text-xs text-muted-foreground leading-snug">{stat.label}</div>
                  </div>
                ))}
              </div>

              {/* Applications Header */}
              <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between mb-4">
                <h3 className="text-base sm:text-lg font-semibold text-foreground">Recent Applications</h3>
                <button
                  type="button"
                  className="inline-flex min-h-10 w-full sm:w-auto items-center justify-center gap-2 px-4 py-2 rounded-lg bg-gradient-to-r from-blue-500 to-cyan-400 text-white text-sm font-medium hover:opacity-90 transition-opacity"
                >
                  <Plus className="w-4 h-4 shrink-0" />
                  Add Job
                </button>
              </div>

              {/* Applications Table */}
              <div className="overflow-hidden rounded-xl border border-border">
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b border-border bg-muted/50">
                        <th className="text-left px-4 py-3 text-xs font-medium text-muted-foreground uppercase tracking-wider">Company</th>
                        <th className="text-left px-4 py-3 text-xs font-medium text-muted-foreground uppercase tracking-wider hidden sm:table-cell">Role</th>
                        <th className="text-left px-4 py-3 text-xs font-medium text-muted-foreground uppercase tracking-wider hidden md:table-cell">Domain</th>
                        <th className="text-left px-4 py-3 text-xs font-medium text-muted-foreground uppercase tracking-wider">Status</th>
                        <th className="text-left px-4 py-3 text-xs font-medium text-muted-foreground uppercase tracking-wider hidden lg:table-cell">Date</th>
                        <th className="px-4 py-3"></th>
                      </tr>
                    </thead>
                    <tbody>
                      {jobApplications.map((job, index) => (
                        <tr
                          key={index}
                          className="border-b border-border transition-colors hover:bg-muted/40 dark:hover:bg-muted/20"
                        >
                          <td className="px-4 py-4">
                            <div className="flex items-center gap-3">
                              <div className={`w-10 h-10 rounded-lg bg-gradient-to-br ${job.logoColor} flex items-center justify-center text-white font-bold text-sm`}>
                                {job.logo}
                              </div>
                              <div>
                                <div className="font-medium text-foreground">{job.company}</div>
                                <div className="text-xs text-muted-foreground sm:hidden">{job.role}</div>
                              </div>
                            </div>
                          </td>
                          <td className="px-4 py-4 text-sm text-foreground hidden sm:table-cell">{job.role}</td>
                          <td className="px-4 py-4 hidden md:table-cell">
                            <span className="text-xs text-muted-foreground">{job.domain}</span>
                          </td>
                          <td className="px-4 py-4">
                            <span className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-medium ${job.statusColor}`}>
                              {job.status === "Offer" && <CheckCircle2 className="w-3 h-3" />}
                              {job.status === "Rejected" && <XCircle className="w-3 h-3" />}
                              {job.status === "Interview" && <AlertCircle className="w-3 h-3" />}
                              {job.status}
                            </span>
                          </td>
                          <td className="px-4 py-4 text-sm text-muted-foreground hidden lg:table-cell">{job.date}</td>
                          <td className="px-4 py-4">
                            <button
                              type="button"
                              className="inline-flex h-9 w-9 items-center justify-center rounded-lg transition-colors hover:bg-muted"
                              aria-label="Row actions"
                            >
                              <MoreHorizontal className="w-4 h-4 text-muted-foreground" />
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
