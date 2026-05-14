"use client";

import { motion } from "framer-motion";
import {
  User,
  Mail,
  Briefcase,
  Shield,
  Bell,
  LogOut,
  ChevronRight,
  CheckCircle2,
  Clock,
  TrendingUp,
  Calendar,
  Settings,
  Link as LinkIcon,
  Edit2,
  KeyRound,
} from "lucide-react";
import Link from "next/link";
import { Navbar } from "@/components/landing/navbar";
import { Footer } from "@/components/landing/footer";
import { mockProfileUser } from "@/lib/mock-user";

function GoogleIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <path
        d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
        fill="#4285F4"
      />
      <path
        d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
        fill="#34A853"
      />
      <path
        d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
        fill="#FBBC05"
      />
      <path
        d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
        fill="#EA4335"
      />
    </svg>
  );
}

function GitHubIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
    </svg>
  );
}

export default function ProfilePage() {
  const user = mockProfileUser;

  return (
    <main className="min-h-screen bg-background">
        <Navbar />

        <div className="px-4 pb-16 pt-24 sm:pt-28">
          <div className="mx-auto max-w-4xl min-w-0">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="relative mb-8"
            >
              <div className="flex flex-col gap-6 sm:flex-row sm:items-start sm:justify-between">
                <div className="flex flex-col gap-6 sm:flex-row sm:items-center">
                  <div className="relative shrink-0">
                    <div className="flex h-24 w-24 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-500 to-cyan-400 text-3xl font-bold text-white shadow-lg shadow-blue-500/25">
                      {user.initials}
                    </div>
                    <button
                      type="button"
                      className="absolute -bottom-2 -right-2 inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/20 bg-white/10 hover:bg-white/20 transition-colors"
                      aria-label="Edit avatar"
                    >
                      <Edit2 className="h-4 w-4 text-white" />
                    </button>
                  </div>

                  <div className="min-w-0 flex-1">
                    <h1 className="text-2xl font-bold text-foreground sm:text-3xl">{user.name}</h1>
                    <p className="mt-1 flex items-start gap-2 text-muted-foreground">
                      <Mail className="mt-0.5 h-4 w-4 shrink-0" aria-hidden />
                      <span className="min-w-0 break-all">{user.email}</span>
                    </p>
                    <p className="mt-1 text-sm text-muted-foreground">Member since {user.joinedDate}</p>
                  </div>
                </div>

                <div className="flex w-full flex-col gap-2 sm:w-auto sm:shrink-0">
                  <Link
                    href="/dashboard"
                    className="inline-flex min-h-11 items-center justify-center rounded-xl bg-gradient-to-r from-blue-500 to-cyan-400 px-5 py-2.5 text-sm font-medium text-white transition-opacity hover:opacity-90"
                  >
                    View dashboard
                  </Link>
                  <Link
                    href="/login"
                    className="inline-flex min-h-11 items-center justify-center rounded-xl border border-white/10 bg-white/5 px-5 py-2.5 text-sm font-medium text-foreground transition-colors hover:bg-white/10"
                  >
                    Switch account
                  </Link>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="mb-8 grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-5"
            >
              {[
                { label: "Applications", value: user.stats.totalApplications, icon: Briefcase },
                { label: "Active", value: user.stats.activeApplications, icon: Clock },
                { label: "Interviews", value: user.stats.interviews, icon: Calendar },
                { label: "Offers", value: user.stats.offers, icon: CheckCircle2 },
                { label: "Response %", value: `${user.stats.responseRate}%`, icon: TrendingUp },
              ].map((stat) => (
                <div
                  key={stat.label}
                  className="rounded-xl border border-white/10 bg-white/[0.02] p-3 sm:p-4"
                >
                  <stat.icon className="mb-2 h-5 w-5 text-muted-foreground" />
                  <div className="text-xl font-bold text-foreground sm:text-2xl">{stat.value}</div>
                  <div className="text-[11px] text-muted-foreground sm:text-xs">{stat.label}</div>
                </div>
              ))}
            </motion.div>

            <div className="grid gap-6 lg:grid-cols-2">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="rounded-2xl border border-white/10 bg-white/[0.02] p-5 sm:p-6"
              >
                <h2 className="mb-4 flex items-center gap-2 text-lg font-semibold text-foreground">
                  <LinkIcon className="h-5 w-5" />
                  Connected accounts
                </h2>

                <div className="space-y-3">
                  <div className="flex flex-col gap-3 rounded-xl border border-white/10 bg-white/[0.02] p-4 sm:flex-row sm:items-center sm:justify-between">
                    <div className="flex min-w-0 items-center gap-3">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-white">
                        <GoogleIcon className="h-5 w-5" />
                      </div>
                      <div className="min-w-0">
                        <p className="font-medium text-foreground">Google (Gmail)</p>
                        <p className="truncate text-sm text-muted-foreground">
                          {user.connectedAccounts.google.email}
                        </p>
                      </div>
                    </div>
                    <span className="shrink-0 self-start rounded-full bg-green-500/20 px-2.5 py-1 text-xs font-medium text-green-400 sm:self-center">
                      Connected
                    </span>
                  </div>

                  <div className="flex flex-col gap-3 rounded-xl border border-white/10 bg-white/[0.02] p-4 sm:flex-row sm:items-center sm:justify-between">
                    <div className="flex min-w-0 items-center gap-3">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-zinc-800">
                        <GitHubIcon className="h-5 w-5 text-white" />
                      </div>
                      <div className="min-w-0">
                        <p className="font-medium text-foreground">GitHub</p>
                        <p className="truncate text-sm text-muted-foreground">
                          @{user.connectedAccounts.github.username}
                        </p>
                      </div>
                    </div>
                    <span className="shrink-0 self-start rounded-full bg-green-500/20 px-2.5 py-1 text-xs font-medium text-green-400 sm:self-center">
                      Connected
                    </span>
                  </div>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.3 }}
                className="rounded-2xl border border-white/10 bg-white/[0.02] p-5 sm:p-6"
              >
                <div className="mb-4 flex items-center justify-between gap-2">
                  <h2 className="flex items-center gap-2 text-lg font-semibold text-foreground">
                    <Briefcase className="h-5 w-5 shrink-0" />
                    Job preferences
                  </h2>
                  <button
                    type="button"
                    className="shrink-0 text-sm text-blue-400 hover:text-blue-300 transition-colors"
                  >
                    Edit
                  </button>
                </div>

                <div className="space-y-4">
                  <div>
                    <p className="mb-2 text-sm text-muted-foreground">Preferred domains</p>
                    <div className="flex flex-wrap gap-2">
                      {user.preferences.domains.map((domain) => (
                        <span
                          key={domain}
                          className="rounded-full border border-blue-500/20 bg-blue-500/10 px-3 py-1 text-xs text-blue-400"
                        >
                          {domain}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div>
                    <p className="mb-2 text-sm text-muted-foreground">Locations</p>
                    <div className="flex flex-wrap gap-2">
                      {user.preferences.locations.map((location) => (
                        <span
                          key={location}
                          className="rounded-full border border-cyan-500/20 bg-cyan-500/10 px-3 py-1 text-xs text-cyan-400"
                        >
                          {location}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="flex flex-col gap-4 border-t border-white/10 pt-4 sm:flex-row sm:gap-8">
                    <div>
                      <p className="mb-1 text-sm text-muted-foreground">Experience</p>
                      <p className="font-medium text-foreground">{user.preferences.experience}</p>
                    </div>
                    <div>
                      <p className="mb-1 text-sm text-muted-foreground">Expected salary</p>
                      <p className="font-medium text-foreground">{user.preferences.salary}</p>
                    </div>
                  </div>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.4 }}
                className="rounded-2xl border border-white/10 bg-white/[0.02] p-5 sm:p-6"
              >
                <h2 className="mb-4 flex items-center gap-2 text-lg font-semibold text-foreground">
                  <Clock className="h-5 w-5" />
                  Recent activity
                </h2>

                <div className="space-y-3">
                  {user.recentActivity.map((activity, index) => (
                    <div
                      key={`${activity.action}-${index}`}
                      className="flex items-start gap-3 rounded-lg p-3 transition-colors hover:bg-white/[0.02]"
                    >
                      <div
                        className={`mt-2 h-2 w-2 shrink-0 rounded-full ${
                          activity.type === "offer"
                            ? "bg-green-400"
                            : activity.type === "interview"
                              ? "bg-yellow-400"
                              : "bg-blue-400"
                        }`}
                      />
                      <div className="min-w-0 flex-1">
                        <p className="text-sm text-foreground">{activity.action}</p>
                        <p className="text-xs text-muted-foreground">{activity.time}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.5 }}
                className="rounded-2xl border border-white/10 bg-white/[0.02] p-5 sm:p-6"
              >
                <h2 className="mb-4 flex items-center gap-2 text-lg font-semibold text-foreground">
                  <Settings className="h-5 w-5" />
                  Account &amp; security
                </h2>

                <div className="space-y-2">
                  {[
                    { icon: Bell, label: "Notification preferences" },
                    { icon: Shield, label: "Privacy & data" },
                    { icon: User, label: "Edit profile" },
                    { icon: KeyRound, label: "Two-factor authentication (coming soon)" },
                  ].map((item) => (
                    <button
                      key={item.label}
                      type="button"
                      className="flex w-full min-h-11 items-center justify-between rounded-lg p-3 text-left transition-colors hover:bg-white/[0.03]"
                    >
                      <div className="flex min-w-0 items-center gap-3">
                        <item.icon className="h-5 w-5 shrink-0 text-muted-foreground" />
                        <span className="text-foreground">{item.label}</span>
                      </div>
                      <ChevronRight className="h-5 w-5 shrink-0 text-muted-foreground" />
                    </button>
                  ))}

                  <div className="mt-2 border-t border-white/10 pt-2">
                    <button
                      type="button"
                      className="flex w-full min-h-11 items-center gap-3 rounded-lg p-3 text-red-400 transition-colors hover:bg-red-500/10"
                    >
                      <LogOut className="h-5 w-5 shrink-0" />
                      <span>Sign out</span>
                    </button>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </div>

      <Footer />
    </main>
  );
}
