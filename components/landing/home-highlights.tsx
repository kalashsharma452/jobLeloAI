"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { LayoutDashboard, Sparkles, Users } from "lucide-react";

const links = [
  {
    href: "/features",
    title: "Features",
    description: "Gmail sync, AI sorting, alerts, and more.",
    icon: Sparkles,
  },
  {
    href: "/dashboard",
    title: "Dashboard",
    description: "Track applications and stages in one place.",
    icon: LayoutDashboard,
  },
  {
    href: "/about",
    title: "About us",
    description: "Why we built Job Lelo for job seekers.",
    icon: Users,
  },
] as const;

export function HomeHighlights() {
  return (
    <section className="relative border-t border-white/10 bg-background/80 py-16 sm:py-20 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-12">
          <h2 className="text-2xl sm:text-3xl font-bold text-foreground text-balance mb-3">
            Explore Job Lelo
          </h2>
          <p className="text-muted-foreground text-sm sm:text-base text-pretty">
            Everything below lives on its own page - same design system, less scrolling on the home screen.
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6">
          {links.map((item, index) => (
            <motion.div
              key={item.href}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.05 }}
            >
              <Link
                href={item.href}
                className="group flex h-full flex-col rounded-2xl border border-white/10 bg-white/[0.02] p-5 sm:p-6 transition-colors hover:border-white/20 hover:bg-white/[0.04] min-h-[140px]"
              >
                <div className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-blue-500/20 to-cyan-500/20 text-blue-400 ring-1 ring-white/10">
                  <item.icon className="h-5 w-5" aria-hidden />
                </div>
                <h3 className="text-lg font-semibold text-foreground group-hover:text-blue-300 transition-colors">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm text-muted-foreground leading-relaxed flex-1">
                  {item.description}
                </p>
                <span className="mt-4 text-sm font-medium text-blue-400">
                  Open page -&gt;
                </span>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
