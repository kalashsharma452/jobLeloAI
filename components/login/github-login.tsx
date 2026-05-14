"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowLeft, Eye, EyeOff, Loader2, ShieldCheck } from "lucide-react";
import { GitHubIcon } from "./social-button";

interface GitHubLoginProps {
  onBack: () => void;
  /** Mock sign-in — password is not sent upstream. */
  onSubmit: (username: string) => void;
}

export function GitHubLogin({ onBack, onSubmit }: GitHubLoginProps) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [errors, setErrors] = useState<{ username?: string; password?: string }>({});

  const validateForm = () => {
    const newErrors: { username?: string; password?: string } = {};
    
    if (!username) {
      newErrors.username = "Username or email is required";
    }
    
    if (!password) {
      newErrors.password = "Password is required";
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) return;
    
    setIsLoading(true);
    // Simulate OAuth flow
    await new Promise((resolve) => setTimeout(resolve, 1500));
    setIsLoading(false);
    onSubmit(username);
  };

  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      transition={{ duration: 0.3 }}
    >
      {/* Back button */}
      <motion.button
        onClick={onBack}
        disabled={isLoading}
        className="mb-6 flex cursor-pointer items-center gap-2 text-muted-foreground transition-colors hover:text-foreground disabled:opacity-50"
        whileHover={{ x: -4 }}
      >
        <ArrowLeft className="w-4 h-4" />
        <span className="text-sm">Back to login options</span>
      </motion.button>

      {/* GitHub branding header */}
      <div className="flex items-center justify-center mb-6">
        <div className="w-16 h-16 rounded-full bg-white/10 flex items-center justify-center">
          <GitHubIcon />
        </div>
      </div>

      <h2 className="mb-2 text-center text-2xl font-bold text-foreground">Sign in to GitHub</h2>
      <p className="text-muted-foreground text-sm text-center mb-6">to continue to Job Lelo</p>

      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Username field */}
        <div>
          <label className="mb-2 block text-sm font-medium text-foreground">
            Username or email address
          </label>
          <input
            type="text"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            className={`w-full rounded-lg border bg-background px-4 py-3 text-foreground placeholder:text-muted-foreground transition-all focus:outline-none focus:ring-1 focus:ring-ring ${
              errors.username ? "border-destructive/50" : "border-border"
            }`}
          />
          {errors.username && (
            <p className="text-red-400 text-xs mt-1.5">{errors.username}</p>
          )}
        </div>

        {/* Password field */}
        <div>
          <div className="flex items-center justify-between mb-2">
            <label className="text-sm font-medium text-foreground">Password</label>
            <button
              type="button"
              className="text-xs text-blue-400 hover:text-blue-300 transition-colors cursor-pointer"
            >
              Forgot password?
            </button>
          </div>
          <div className="relative">
            <input
              type={showPassword ? "text" : "password"}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className={`w-full rounded-lg border bg-background px-4 py-3 pr-12 text-foreground placeholder:text-muted-foreground transition-all focus:outline-none focus:ring-1 focus:ring-ring ${
                errors.password ? "border-destructive/50" : "border-border"
              }`}
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-4 top-1/2 -translate-y-1/2 cursor-pointer text-muted-foreground transition-colors hover:text-foreground"
            >
              {showPassword ? (
                <EyeOff className="w-5 h-5" />
              ) : (
                <Eye className="w-5 h-5" />
              )}
            </button>
          </div>
          {errors.password && (
            <p className="text-red-400 text-xs mt-1.5">{errors.password}</p>
          )}
        </div>

        {/* Submit button */}
        <motion.button
          type="submit"
          disabled={isLoading}
          className="w-full py-3 rounded-lg bg-[#238636] text-white font-medium hover:bg-[#2ea043] transition-all disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer flex items-center justify-center gap-2"
          whileHover={{ scale: isLoading ? 1 : 1.02 }}
          whileTap={{ scale: isLoading ? 1 : 0.98 }}
        >
          {isLoading ? (
            <>
              <Loader2 className="w-5 h-5 animate-spin" />
              Signing in...
            </>
          ) : (
            "Sign in"
          )}
        </motion.button>
      </form>

      {/* Passkey option */}
      <div className="mt-4 rounded-lg border border-border bg-muted/40 p-4 dark:bg-white/5">
        <button
          type="button"
          className="flex w-full cursor-pointer items-center justify-center gap-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
        >
          <ShieldCheck className="w-4 h-4 text-blue-400" />
          Sign in with a passkey
        </button>
      </div>

      {/* Sign up link */}
      <p className="mt-6 border-t border-border pt-4 text-center text-sm text-muted-foreground">
        New to GitHub?{" "}
        <a
          href="https://github.com/signup"
          target="_blank"
          rel="noopener noreferrer"
          className="text-blue-400 hover:text-blue-300 transition-colors"
        >
          Create an account
        </a>
      </p>
    </motion.div>
  );
}
