"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowLeft, Plus, Check, Loader2 } from "lucide-react";
import { GoogleIcon } from "./social-button";

interface GoogleAccount {
  id: string;
  name: string;
  email: string;
  avatar: string;
}

interface GoogleAccountPickerProps {
  onBack: () => void;
  onSelect: (account: GoogleAccount) => void;
}

const mockAccounts: GoogleAccount[] = [
  {
    id: "1",
    name: "John Doe",
    email: "john.doe@gmail.com",
    avatar: "JD",
  },
  {
    id: "2",
    name: "John Work",
    email: "john.work@company.com",
    avatar: "JW",
  },
  {
    id: "3",
    name: "Personal Account",
    email: "johndoe.personal@gmail.com",
    avatar: "PA",
  },
];

export function GoogleAccountPicker({ onBack, onSelect }: GoogleAccountPickerProps) {
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const handleAccountSelect = async (account: GoogleAccount) => {
    setSelectedId(account.id);
    setIsLoading(true);
    // Simulate OAuth flow
    await new Promise((resolve) => setTimeout(resolve, 1500));
    setIsLoading(false);
    onSelect(account);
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

      {/* Google branding header */}
      <div className="flex items-center gap-3 mb-6">
        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-muted">
          <GoogleIcon />
        </div>
        <div>
          <h2 className="text-xl font-semibold text-foreground">Choose an account</h2>
          <p className="text-sm text-muted-foreground">to continue to Job Lelo</p>
        </div>
      </div>

      {/* Account list */}
      <div className="space-y-2 mb-4">
        <AnimatePresence>
          {mockAccounts.map((account, index) => (
            <motion.button
              key={account.id}
              onClick={() => handleAccountSelect(account)}
              disabled={isLoading}
              className={`flex w-full cursor-pointer items-center gap-4 rounded-xl border p-4 transition-all disabled:cursor-not-allowed ${
                selectedId === account.id
                  ? "border-primary/50 bg-primary/10"
                  : "border-border bg-muted/40 hover:border-border hover:bg-muted/70 dark:border-white/10 dark:bg-white/5 dark:hover:border-white/20 dark:hover:bg-white/10"
              }`}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ scale: isLoading ? 1 : 1.01 }}
              whileTap={{ scale: isLoading ? 1 : 0.99 }}
            >
              {/* Avatar */}
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-500 to-purple-500 flex items-center justify-center text-white font-medium text-sm shrink-0">
                {account.avatar}
              </div>

              {/* Account info */}
              <div className="min-w-0 flex-1 text-left">
                <p className="truncate font-medium text-foreground">{account.name}</p>
                <p className="text-sm text-muted-foreground truncate">{account.email}</p>
              </div>

              {/* Selection indicator */}
              {selectedId === account.id && (
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  className="w-6 h-6 rounded-full bg-blue-500 flex items-center justify-center"
                >
                  {isLoading ? (
                    <Loader2 className="w-4 h-4 text-white animate-spin" />
                  ) : (
                    <Check className="w-4 h-4 text-white" />
                  )}
                </motion.div>
              )}
            </motion.button>
          ))}
        </AnimatePresence>
      </div>

      {/* Use another account */}
      <motion.button
        disabled={isLoading}
        className="flex w-full cursor-pointer items-center gap-4 rounded-xl border border-border bg-muted/40 p-4 transition-all hover:bg-muted/70 disabled:cursor-not-allowed disabled:opacity-50 dark:border-white/10 dark:bg-white/5 dark:hover:bg-white/10 dark:hover:border-white/20"
        whileHover={{ scale: isLoading ? 1 : 1.01 }}
        whileTap={{ scale: isLoading ? 1 : 0.99 }}
      >
        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-muted dark:bg-white/10">
          <Plus className="h-5 w-5 text-muted-foreground" />
        </div>
        <span className="text-muted-foreground">Use another account</span>
      </motion.button>

      {/* Privacy note */}
      <p className="text-xs text-muted-foreground mt-6 text-center leading-relaxed">
        To continue, Google will share your name, email address, and profile picture with Job Lelo.{" "}
        <a href="#" className="text-blue-400 hover:underline">
          Privacy Policy
        </a>
      </p>
    </motion.div>
  );
}
