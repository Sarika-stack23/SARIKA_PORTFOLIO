"use client";

import React from "react";
import { motion } from "framer-motion";
import { SectionHeading } from "../ui/SectionHeading";
import { Code, Lightbulb, Target, GraduationCap, Rocket, Brain } from "lucide-react";

export function AboutSection() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
  };

  const stats = [
    { value: "8+", label: "Projects Built" },
    { value: "3rd", label: "AI Award India" },
    { value: "4+", label: "Internships" },
    { value: "💡", label: "DSA & Problem Solving" },
  ];

  const highlights = [
    {
      icon: Code,
      title: "Clean Architecture",
      description: "Writing maintainable, SOLID-principled code with strong OOP foundations and design patterns.",
      color: "blue",
    },
    {
      icon: Brain,
      title: "AI & GenAI",
      description: "Building intelligent systems using LangGraph, MCP servers, and multi-agent orchestration.",
      color: "purple",
    },
    {
      icon: Rocket,
      title: "Full-Stack Engineering",
      description: "End-to-end product development from robust backends to polished, responsive frontends.",
      color: "orange",
    },
    {
      icon: Target,
      title: "Problem Solver",
      description: "Turning complex requirements into elegant, scalable solutions that deliver real impact.",
      color: "green",
    },
  ];

  const colorMap: Record<string, { bg: string; text: string; border: string }> = {
    blue: { bg: "bg-blue-500/10", text: "text-blue-400", border: "border-blue-500/20" },
    purple: { bg: "bg-purple-500/10", text: "text-purple-400", border: "border-purple-500/20" },
    orange: { bg: "bg-orange-500/10", text: "text-orange-400", border: "border-orange-500/20" },
    green: { bg: "bg-green-500/10", text: "text-green-400", border: "border-green-500/20" },
  };

  return (
    <section id="about" className="py-24 relative overflow-hidden">
      {/* Background glows */}
      <div className="absolute left-0 top-1/4 w-[500px] h-[500px] bg-primary/5 blur-[120px] rounded-full z-0 pointer-events-none"></div>
      <div className="absolute right-0 bottom-1/4 w-[400px] h-[400px] bg-secondary/5 blur-[100px] rounded-full z-0 pointer-events-none"></div>

      <div className="container mx-auto px-4 relative z-10">
        <SectionHeading 
          title="About Me" 
          subtitle="Software Development Engineer · AI Builder · Problem Solver" 
        />

        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="max-w-5xl mx-auto mt-16 space-y-12"
        >
          {/* Bio Card */}
          <motion.div variants={itemVariants} className="glass-card p-8 md:p-10 rounded-2xl relative overflow-hidden group border border-white/5">
            <div className="absolute top-0 left-0 w-1 h-full bg-gradient-to-b from-primary via-purple-500 to-secondary transform origin-bottom scale-y-0 group-hover:scale-y-100 transition-transform duration-500"></div>
            
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
                <GraduationCap className="w-5 h-5 text-primary" />
              </div>
              <span className="text-sm font-medium text-primary uppercase tracking-wider">Who I Am</span>
            </div>

            <p className="text-lg md:text-xl text-muted-foreground leading-relaxed">
              Hello! I&apos;m <strong className="text-foreground">Sarika Jivrajika</strong>, a highly motivated Software Development Engineer currently pursuing my B.Tech in Computer Science Engineering at Jain University (2027). 
            </p>
            <p className="text-lg md:text-xl text-muted-foreground leading-relaxed mt-4">
              My journey in tech is driven by a deep curiosity for building scalable systems and crafting elegant user experiences. I specialize in problem-solving, data structures &amp; algorithms, and building end-to-end software products.
            </p>
            <p className="text-lg md:text-xl text-muted-foreground leading-relaxed mt-4">
              I don&apos;t just write code—I focus on solving real-world problems, shipping products that make an impact, and continuously pushing the boundaries of what&apos;s possible with modern software engineering.
            </p>
          </motion.div>

          {/* Stats Row */}
          <motion.div variants={itemVariants} className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {stats.map((stat, index) => (
              <motion.div
                key={stat.label}
                whileHover={{ scale: 1.05, y: -5 }}
                className="glass-card p-5 rounded-2xl text-center border border-white/5 cursor-default"
              >
                <div className="text-3xl md:text-4xl font-extrabold text-glow text-primary mb-1">{stat.value}</div>
                <div className="text-sm text-muted-foreground font-medium">{stat.label}</div>
              </motion.div>
            ))}
          </motion.div>

          {/* Highlight Cards */}
          <div className="grid md:grid-cols-2 gap-6">
            {highlights.map((item) => {
              const colors = colorMap[item.color];
              return (
                <motion.div 
                  key={item.title}
                  variants={itemVariants} 
                  whileHover={{ y: -5 }}
                  className={`glass-card p-6 rounded-2xl flex gap-5 items-start border ${colors.border} hover:border-opacity-50 transition-all duration-300 cursor-default group`}
                >
                  <div className={`w-12 h-12 rounded-xl ${colors.bg} flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform duration-300`}>
                    <item.icon className={`w-6 h-6 ${colors.text}`} />
                  </div>
                  <div>
                    <h3 className="font-bold text-lg mb-1">{item.title}</h3>
                    <p className="text-muted-foreground text-sm leading-relaxed">{item.description}</p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
