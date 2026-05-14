"use client";

import { Navbar } from "@/components/landing/navbar";
import { About } from "@/components/landing/about";
import { Footer } from "@/components/landing/footer";

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-background">
      <Navbar />
      <div className="pt-24">
        <About />
      </div>
      <Footer />
    </main>
  );
}
