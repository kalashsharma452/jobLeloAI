"use client";

import { Navbar } from "@/components/landing/navbar";
import { DashboardPreview } from "@/components/landing/dashboard-preview";
import { Footer } from "@/components/landing/footer";

export default function DashboardPage() {
  return (
    <main className="min-h-screen bg-background">
      <Navbar />
      <div className="pt-24">
        <DashboardPreview />
      </div>
      <Footer />
    </main>
  );
}
