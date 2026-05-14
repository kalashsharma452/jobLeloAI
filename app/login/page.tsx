"use client";

import { ArrowLeft, Briefcase, Moon, Sun } from "lucide-react";
import Link from "next/link";
import { AnimatedBackground } from "@/components/login/animated-background";
import { LoginCard } from "@/components/login/login-card";
import { HeroSection } from "@/components/login/hero-section";
import { useTheme } from "@/lib/theme-context";

export default function LoginPage() {
  const { theme, toggleTheme } = useTheme();

  return (
    <main className="relative min-h-screen overflow-x-hidden bg-background">
      <AnimatedBackground />

      <div className="fixed top-0 left-0 right-0 z-50 px-4 py-3 sm:py-4 pt-[max(0.75rem,env(safe-area-inset-top))]">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center justify-between gap-2">
            <Link
              href="/"
              className="flex min-h-11 items-center gap-2 rounded-xl border border-border bg-card/90 px-3 py-2 transition-colors hover:bg-muted/80 dark:border-white/10 dark:bg-white/5 dark:hover:bg-white/10 sm:px-4"
            >
              <ArrowLeft className="h-4 w-4 shrink-0 text-muted-foreground" aria-hidden />
              <span className="text-sm font-medium text-foreground">
                <span className="sm:hidden">Home</span>
                <span className="hidden sm:inline">Back to Home</span>
              </span>
            </Link>

            <Link href="/" className="group flex min-h-11 items-center gap-2 rounded-xl px-2 py-1">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-blue-500 to-cyan-400 shadow-lg shadow-blue-500/25 transition-shadow group-hover:shadow-blue-500/40">
                <Briefcase className="h-5 w-5 text-white" aria-hidden />
              </div>
              <span className="hidden text-lg font-semibold text-foreground sm:inline">Job Lelo</span>
            </Link>

            <button
              type="button"
              onClick={toggleTheme}
              className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-xl border border-border bg-card/90 text-foreground transition-colors hover:bg-muted/80 dark:border-white/10 dark:bg-white/5 dark:hover:bg-white/10"
              aria-label={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
            >
              {theme === "dark" ? (
                <Sun className="h-4 w-4 text-amber-400" aria-hidden />
              ) : (
                <Moon className="h-4 w-4 text-blue-600" aria-hidden />
              )}
            </button>
          </div>
        </div>
      </div>

      <div className="relative z-10 flex min-h-screen flex-col pt-[4.5rem] lg:flex-row lg:pt-0">
        <div className="hidden min-h-0 flex-1 border-r border-border dark:border-white/[0.06] lg:flex lg:w-1/2 xl:w-[55%]">
          <div className="max-h-screen min-h-0 flex-1 overflow-y-auto">
            <HeroSection />
          </div>
        </div>

        <div className="flex flex-1 items-center justify-center px-4 py-8 sm:p-6 md:p-10 lg:p-12">
          <LoginCard />
        </div>
      </div>
    </main>
  );
}
