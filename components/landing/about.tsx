"use client";

import { motion } from "framer-motion";
import { Heart, Rocket, Target, Users } from "lucide-react";

const values = [
  {
    icon: Target,
    title: "Mission Driven",
    description: "We believe job hunting should be stress-free. Our mission is to help every job seeker stay organized and confident.",
  },
  {
    icon: Heart,
    title: "User First",
    description: "Every feature we build starts with understanding what job seekers actually need, not what looks fancy.",
  },
  {
    icon: Rocket,
    title: "Always Improving",
    description: "We continuously learn from our users and improve the platform to make job tracking even smoother.",
  },
  {
    icon: Users,
    title: "Community",
    description: "Join thousands of job seekers who trust Job Lelo to organize their career journey.",
  },
];

export function About() {
  return (
    <section id="about" className="relative py-24 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span className="inline-block px-4 py-1.5 rounded-full bg-purple-500/10 border border-purple-500/20 text-purple-400 text-sm font-medium mb-4">
              About Us
            </span>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-6 text-balance">
              Humara Goal?
              <br />
              <span className="bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
                Apka Success
              </span>
            </h2>
            <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
              Job Lelo was born from a simple frustration — searching through hundreds of emails 
              to track job applications is painful. We built this platform to solve that exact problem.
            </p>
            <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
              Whether you&apos;re a fresh graduate or an experienced professional, 
              our AI-powered system keeps your job hunt <span className="text-foreground font-medium">organized and stress-free</span>. 
              Connect your Gmail, and let us handle the rest.
            </p>
            
            {/* Quick Stats */}
            <div className="flex flex-wrap gap-8">
              <div>
                <div className="text-3xl font-bold text-foreground">2024</div>
                <div className="text-sm text-muted-foreground">Founded</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-foreground">India</div>
                <div className="text-sm text-muted-foreground">Based In</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-foreground">100%</div>
                <div className="text-sm text-muted-foreground">Free to Use</div>
              </div>
            </div>
          </motion.div>

          {/* Right - Values Grid */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="grid grid-cols-1 sm:grid-cols-2 gap-4"
          >
            {values.map((value, index) => (
              <motion.div
                key={value.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="p-6 rounded-2xl bg-white/[0.02] border border-white/10 hover:border-white/20 transition-all group"
              >
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-purple-500/20 to-pink-500/20 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                  <value.icon className="w-5 h-5 text-purple-400" />
                </div>
                <h3 className="text-lg font-semibold text-foreground mb-2">{value.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{value.description}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
