"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { SocialButton, GoogleIcon, GitHubIcon } from "./social-button";
import { GoogleAccountPicker } from "./google-account-picker";
import { GitHubLogin } from "./github-login";
import { Briefcase, CheckCircle2 } from "lucide-react";
import Link from "next/link";

type LoginView = "main" | "google" | "github" | "success";

interface SuccessInfo {
  provider: string;
  name?: string;
  email?: string;
}

export function LoginCard() {
  const [currentView, setCurrentView] = useState<LoginView>("main");
  const [successInfo, setSuccessInfo] = useState<SuccessInfo | null>(null);

  const handleGoogleLogin = () => {
    setCurrentView("google");
  };

  const handleGitHubLogin = () => {
    setCurrentView("github");
  };

  const handleGoogleSelect = (account: { name: string; email: string }) => {
    setSuccessInfo({
      provider: "Google",
      name: account.name,
      email: account.email,
    });
    setCurrentView("success");
  };

  const handleGitHubSubmit = (username: string) => {
    setSuccessInfo({
      provider: "GitHub",
      name: username,
    });
    setCurrentView("success");
  };

  const handleBack = () => {
    setCurrentView("main");
  };

  const handleSignOut = () => {
    setSuccessInfo(null);
    setCurrentView("main");
  };

  return (
    <motion.div
      className="relative mx-auto w-full max-w-lg min-w-0"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
    >
      {/* Glow effect behind card */}
      <div className="absolute -inset-2 bg-gradient-to-r from-blue-600/20 via-cyan-500/20 to-indigo-600/20 rounded-3xl blur-2xl opacity-50" />

      {/* Main card */}
      <div className="relative glass max-h-[calc(100dvh-8rem)] overflow-y-auto rounded-2xl p-5 sm:p-8 md:p-10 lg:max-h-none lg:overflow-visible">
        <AnimatePresence mode="wait">
          {currentView === "main" && (
            <MainLoginView
              key="main"
              onGoogleLogin={handleGoogleLogin}
              onGitHubLogin={handleGitHubLogin}
            />
          )}

          {currentView === "google" && (
            <GoogleAccountPicker
              key="google"
              onBack={handleBack}
              onSelect={handleGoogleSelect}
            />
          )}
          {currentView === "github" && (
            <GitHubLogin
              key="github"
              onBack={handleBack}
              onSubmit={handleGitHubSubmit}
            />
          )}
          {currentView === "success" && successInfo && (
            <SuccessView
              key="success"
              info={successInfo}
              onSignOut={handleSignOut}
            />
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
}

interface MainLoginViewProps {
  onGoogleLogin: () => void;
  onGitHubLogin: () => void;
}

function MainLoginView({ onGoogleLogin, onGitHubLogin }: MainLoginViewProps) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
    >
      {/* Logo / Brand - Only visible on mobile */}
      <motion.div
        className="flex items-center justify-center mb-6 sm:mb-8 lg:hidden"
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.2, duration: 0.5 }}
      >
        <div className="relative">
          <div className="absolute inset-0 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-xl blur-lg opacity-50" />
          <div className="relative flex items-center justify-center w-14 h-14 sm:w-16 sm:h-16 rounded-xl bg-gradient-to-br from-blue-500 to-cyan-500">
            <Briefcase className="w-7 h-7 sm:w-8 sm:h-8 text-white" />
          </div>
        </div>
      </motion.div>

      {/* Heading */}
      <motion.div
        className="text-center mb-8 sm:mb-10"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3, duration: 0.5 }}
      >
        <h1 className="mb-3 text-2xl font-bold tracking-tight text-foreground sm:mb-4 sm:text-3xl md:text-4xl">
          Welcome back
        </h1>
        <p className="text-base leading-relaxed text-muted-foreground sm:text-lg">
          Sign in to continue tracking your job applications
        </p>
      </motion.div>

      {/* Social login buttons */}
      <motion.div
        className="space-y-3 sm:space-y-4"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4, duration: 0.5 }}
      >
        <SocialButton
          icon={<GoogleIcon />}
          label="Continue with Google"
          onClick={onGoogleLogin}
          variant="google"
        />
        <SocialButton
          icon={<GitHubIcon />}
          label="Continue with GitHub"
          onClick={onGitHubLogin}
          variant="github"
        />
      </motion.div>

      {/* Terms */}
      <motion.p
        className="text-center text-xs leading-relaxed text-muted-foreground sm:text-sm sm:mt-10 mt-8"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.6, duration: 0.5 }}
      >
        By continuing, you agree to our{" "}
        <a
          href="#"
          className="text-blue-400 hover:text-blue-300 transition-colors underline-offset-2 hover:underline"
        >
          Terms of Service
        </a>{" "}
        and{" "}
        <a
          href="#"
          className="text-blue-400 hover:text-blue-300 transition-colors underline-offset-2 hover:underline"
        >
          Privacy Policy
        </a>
      </motion.p>
    </motion.div>
  );
}

interface SuccessViewProps {
  info: SuccessInfo;
  onSignOut: () => void;
}

function SuccessView({ info, onSignOut }: SuccessViewProps) {
  const router = useRouter();

  useEffect(() => {
    const id = window.setTimeout(() => {
      router.push("/dashboard");
    }, 2200);
    return () => window.clearTimeout(id);
  }, [router]);

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ duration: 0.3 }}
      className="text-center py-4 sm:py-6"
    >
      {/* Success icon */}
      <motion.div
        className="flex items-center justify-center mb-6 sm:mb-8"
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
      >
        <div className="relative">
          <div className="absolute inset-0 bg-green-500 rounded-full blur-xl opacity-30" />
          <div className="relative w-20 h-20 sm:w-24 sm:h-24 rounded-full bg-gradient-to-br from-green-400 to-emerald-500 flex items-center justify-center">
            <CheckCircle2 className="w-10 h-10 sm:w-12 sm:h-12 text-white" />
          </div>
        </div>
      </motion.div>

      {/* Success message */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
      >
        <h2 className="mb-2 text-2xl font-bold text-foreground sm:mb-3 sm:text-3xl">Welcome!</h2>
        <p className="mb-2 text-base text-muted-foreground sm:text-lg">
          Successfully signed in with {info.provider}
        </p>
        <p className="text-sm text-muted-foreground">Opening your dashboard in a moment…</p>
        {info.name && (
          <p className="text-lg font-medium text-foreground sm:text-xl">{info.name}</p>
        )}
        {info.email && (
          <p className="text-sm text-muted-foreground sm:text-base">{info.email}</p>
        )}
      </motion.div>

      {/* Navigation buttons */}
      <motion.div
        className="mt-8 sm:mt-10 space-y-3"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
      >
        <Link
          href="/dashboard"
          className="block min-h-12 w-full px-6 py-3.5 text-center text-base font-medium text-white rounded-xl bg-gradient-to-r from-blue-500 to-cyan-400 hover:opacity-90 transition-opacity sm:py-4"
        >
          Go to dashboard now
        </Link>
        <Link
          href="/profile"
          className="block min-h-12 w-full rounded-xl border border-border bg-muted/60 px-6 py-3.5 text-center text-base font-medium text-foreground transition-colors hover:bg-muted sm:py-4"
        >
          View profile
        </Link>
      </motion.div>

      {/* Sign out option */}
      <motion.button
        onClick={onSignOut}
        className="mt-6 cursor-pointer text-sm text-muted-foreground transition-colors hover:text-foreground sm:text-base"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.7 }}
      >
        Sign in with a different account
      </motion.button>
    </motion.div>
  );
}
