"use client";

import React from "react";
import { motion } from "framer-motion";
import { MotionButton } from "../ui/button";
import { ArrowRight, Terminal } from "lucide-react";
import Link from "next/link";
import Image from "next/image";

export function HeroSection() {
  // Animation variants for staggered text reveal
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5, ease: "easeOut" },
    },
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden">
      {/* Background Grid & Gradient */}
      <div className="absolute inset-0 bg-grid z-0 opacity-40"></div>
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-primary/20 blur-[120px] rounded-full z-0 pointer-events-none"></div>

      <div className="container mx-auto px-4 z-10">
        <div className="grid grid-cols-1 lg:grid-cols-[1.2fr_0.8fr] gap-8 items-center max-w-7xl mx-auto">
          
          {/* Left Column: Text */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="text-center lg:text-left order-2 lg:order-1"
          >
            <motion.div variants={itemVariants} className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-card text-sm font-medium mb-8">
              <span className="relative flex h-3 w-3">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                <span className="relative inline-flex rounded-full h-3 w-3 bg-primary"></span>
              </span>
              Award-Winning AI Builder & Full-Stack Developer
            </motion.div>

            <motion.h1 variants={itemVariants} className="text-5xl md:text-7xl font-extrabold tracking-tight mb-6 leading-tight whitespace-nowrap">
              I build <span className="text-glow text-primary">products</span>,
              <br className="hidden md:block" /> not just projects.
            </motion.h1>

            <motion.p variants={itemVariants} className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto lg:mx-0 mb-10 leading-relaxed">
              Hi, I&apos;m <strong className="text-foreground">Sarika Jivrajika</strong>. I architect sophisticated AI agents and scalable full-stack applications. Secured 3rd Place at India&apos;s First AI Agent Builders Award 2026.
            </motion.p>

            <motion.div variants={itemVariants} className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
              <MotionButton 
                variant="glow" 
                size="lg" 
                className="w-full sm:w-auto text-lg group"
                asChild
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Link href="#projects">
                  View My Work
                  <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
                </Link>
              </MotionButton>
              <MotionButton 
                variant="glass" 
                size="lg" 
                className="w-full sm:w-auto text-lg"
                asChild
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Link href="#contact">
                  <Terminal className="ml-2 h-5 w-5 mr-2" />
                  Let&apos;s Talk
                </Link>
              </MotionButton>
            </motion.div>
          </motion.div>

          {/* Right Column: Animated Photo */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.5, ease: "easeOut" }}
            className="order-1 lg:order-2 flex justify-center lg:justify-end relative"
          >
            {/* Outer Glow / Halo */}
            <motion.div 
              animate={{ 
                rotate: [0, 5, -5, 0],
              }}
              transition={{ repeat: Infinity, duration: 10, ease: "linear" }}
              className="absolute inset-0 bg-gradient-to-tr from-primary/40 to-purple-500/40 rounded-full blur-3xl w-72 h-72 lg:w-[400px] lg:h-[400px] mx-auto z-0"
            />
            
            {/* Floating Photo Container - Changed to Circle and Zoomed */}
            <motion.div 
              animate={{ y: [0, -15, 0] }}
              transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
              className="relative z-10 w-72 h-72 lg:w-[400px] lg:h-[400px]"
            >
              <div className="absolute inset-0 rounded-full overflow-hidden glass-card border-[4px] border-primary/40 shadow-[0_0_50px_rgba(var(--primary),0.3)]">
                <Image 
                  src="/portfolio.png" 
                  alt="Sarika Jivrajika" 
                  fill 
                  className="object-cover scale-[1.25] origin-top hover:scale-[1.35] transition-transform duration-700 ease-out"
                  priority
                />
              </div>

              {/* Floating Badges */}
              <motion.div 
                initial={{ opacity: 0, scale: 0 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 1, duration: 0.5, type: "spring" }}
                className="absolute top-12 -right-4 lg:-right-12 glass-card px-4 py-3 rounded-2xl border border-primary/30 shadow-[0_0_20px_rgba(var(--primary),0.2)] flex items-center gap-3"
              >
                <div className="bg-yellow-500/20 p-2 rounded-full">
                  <span className="text-xl">🏆</span>
                </div>
                <div className="flex flex-col">
                  <span className="text-xs text-muted-foreground uppercase tracking-wider">Achievement</span>
                  <span className="text-sm font-bold">3rd Place AI Award</span>
                </div>
              </motion.div>

              <motion.div 
                initial={{ opacity: 0, scale: 0 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 1.2, duration: 0.5, type: "spring" }}
                className="absolute bottom-12 -left-4 lg:-left-12 glass-card px-4 py-3 rounded-2xl border border-primary/30 shadow-[0_0_20px_rgba(var(--primary),0.2)] flex items-center gap-3"
              >
                <div className="bg-blue-500/20 p-2 rounded-full">
                  <span className="text-xl">💻</span>
                </div>
                <div className="flex flex-col">
                  <span className="text-xs text-muted-foreground uppercase tracking-wider">Skill</span>
                  <span className="text-sm font-bold">Full-Stack Dev</span>
                </div>
              </motion.div>
            </motion.div>
          </motion.div>
          
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div 
        className="absolute bottom-10 left-1/2 -translate-x-1/2 hidden md:block"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 1 }}
      >
        <div className="w-[30px] h-[50px] border-2 border-muted-foreground rounded-full p-1">
          <motion.div 
            className="w-full h-[8px] bg-primary rounded-full"
            animate={{ y: [0, 24, 0] }}
            transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
          />
        </div>
      </motion.div>
    </section>
  );
}
