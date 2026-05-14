"use client";

import { motion } from "framer-motion";
import { Briefcase, Menu, Moon, Sun, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { useTheme } from "@/lib/theme-context";

const navLinks = [
  { name: "Home", href: "/" },
  { name: "Features", href: "/features" },
  { name: "Dashboard", href: "/dashboard" },
  { name: "About", href: "/about" },
  { name: "Profile", href: "/profile" },
];

export function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { theme, toggleTheme } = useTheme();
  const pathname = usePathname();

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  const linkClass = (href: string) =>
    `px-4 py-2 text-sm font-medium transition-colors rounded-lg ${
      isActive(href)
        ? "bg-primary/12 text-foreground ring-1 ring-primary/25 dark:bg-white/10 dark:ring-white/15"
        : "text-muted-foreground hover:bg-muted/80 hover:text-foreground dark:hover:bg-white/5"
    }`;

  return (
    <motion.nav
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="fixed top-0 left-0 right-0 z-50 px-4 py-4 pt-[max(1rem,env(safe-area-inset-top))]"
    >
      <div className="max-w-7xl mx-auto">
        <div className="rounded-2xl border border-border bg-card/85 px-4 py-3 shadow-sm backdrop-blur-xl dark:bg-white/5 sm:px-6">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <Link href="/" className="flex items-center gap-2 group flex-shrink-0">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-blue-500 to-cyan-400 flex items-center justify-center shadow-lg shadow-blue-500/25 group-hover:shadow-blue-500/40 transition-shadow">
                <Briefcase className="w-5 h-5 text-white" />
              </div>
              <span className="text-lg font-semibold text-foreground hidden sm:inline">Job Lelo</span>
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center gap-1">
              {navLinks.map((link) => (
                <Link key={link.name} href={link.href} className={linkClass(link.href)}>
                  {link.name}
                </Link>
              ))}
            </div>

            {/* Right Side Actions */}
            <div className="hidden md:flex items-center gap-3">
              <button
                onClick={toggleTheme}
                className="rounded-xl border border-border bg-muted/50 p-2.5 transition-all hover:bg-muted hover:scale-105 dark:border-white/10 dark:bg-white/5 dark:hover:bg-white/10"
                aria-label="Toggle theme"
              >
                {theme === "dark" ? (
                  <Sun className="w-4 h-4 text-yellow-400" />
                ) : (
                  <Moon className="w-4 h-4 text-blue-500" />
                )}
              </button>
              
              <Link
                href="/login"
                className={`px-4 py-2 text-sm font-medium rounded-lg transition-colors ${
                  pathname === "/login"
                    ? "bg-primary/12 text-foreground ring-1 ring-primary/25 dark:bg-white/10 dark:ring-white/15"
                    : "text-muted-foreground hover:bg-muted/80 hover:text-foreground dark:hover:bg-white/5"
                }`}
              >
                Login
              </Link>
              
              <Link
                href="/login"
                className="px-5 py-2.5 text-sm font-medium bg-gradient-to-r from-blue-500 to-cyan-400 text-white rounded-xl hover:opacity-90 transition-all hover:scale-105 shadow-lg shadow-blue-500/25"
              >
                Get Started
              </Link>
            </div>

            {/* Mobile Menu Button */}
            <div className="flex md:hidden items-center gap-2">
              <button
                onClick={toggleTheme}
                className="rounded-xl border border-border bg-muted/50 p-2.5 transition-all hover:bg-muted dark:border-white/10 dark:bg-white/5 dark:hover:bg-white/10"
                aria-label="Toggle theme"
              >
                {theme === "dark" ? (
                  <Sun className="w-4 h-4 text-yellow-400" />
                ) : (
                  <Moon className="w-4 h-4 text-blue-500" />
                )}
              </button>

              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="rounded-xl border border-border bg-muted/50 p-2.5 transition-all hover:bg-muted dark:border-white/10 dark:bg-white/5 dark:hover:bg-white/10"
                aria-label="Toggle menu"
              >
                {mobileMenuOpen ? (
                  <X className="w-5 h-5 text-foreground" />
                ) : (
                  <Menu className="w-5 h-5 text-foreground" />
                )}
              </button>
            </div>
          </div>

          {/* Mobile Menu */}
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden mt-4 border-t border-border pt-4"
            >
              <div className="flex flex-col gap-2">
                {navLinks.map((link) => (
                  <Link
                    key={link.name}
                    href={link.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className={`rounded-lg px-4 py-3 text-sm font-medium transition-colors ${
                      isActive(link.href)
                        ? "bg-primary/12 text-foreground ring-1 ring-primary/25 dark:bg-white/10 dark:ring-white/15"
                        : "text-muted-foreground hover:bg-muted/80 hover:text-foreground dark:hover:bg-white/5"
                    }`}
                  >
                    {link.name}
                  </Link>
                ))}
                <div className="mt-2 flex flex-col gap-2 border-t border-border pt-2">
                  <Link
                    href="/login"
                    onClick={() => setMobileMenuOpen(false)}
                    className={`rounded-lg px-4 py-3 text-center text-sm font-medium transition-colors ${
                      pathname === "/login"
                        ? "bg-primary/12 text-foreground ring-1 ring-primary/25 dark:bg-white/10 dark:ring-white/15"
                        : "text-muted-foreground hover:bg-muted/80 hover:text-foreground dark:hover:bg-white/5"
                    }`}
                  >
                    Login
                  </Link>
                  <Link
                    href="/login"
                    onClick={() => setMobileMenuOpen(false)}
                    className="px-4 py-3 text-sm font-medium bg-gradient-to-r from-blue-500 to-cyan-400 text-white rounded-xl hover:opacity-90 transition-all text-center"
                  >
                    Get Started
                  </Link>
                </div>
              </div>
            </motion.div>
          )}
        </div>
      </div>
    </motion.nav>
  );
}
