"use client";

import React from "react";
import { motion } from "framer-motion";
import { SectionHeading } from "../ui/SectionHeading";
import { Button } from "../ui/button";
import { ExternalLink, Cpu, Database, Network, Trophy } from "lucide-react";
import { FaGithub } from "react-icons/fa";
import Link from "next/link";
import Image from "next/image";

export function CenterpieceSection() {
  return (
    <section id="work" className="py-24 relative overflow-hidden">
      <div className="absolute right-0 top-1/4 w-[500px] h-[500px] bg-secondary/10 blur-[100px] rounded-full z-0 pointer-events-none"></div>

      <div className="container mx-auto px-4 relative z-10">
        <SectionHeading 
          title="The Masterpiece" 
          subtitle="India's First AI Agent Builders Award 2026 Winner (3rd Place, Best Solo Builder)" 
        />

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Side - Narrative */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7 }}
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-accent text-accent-foreground text-sm font-medium mb-6">
              <Trophy className="w-4 h-4" />
              Award-Winning Architecture
            </div>
            
            <h3 className="text-4xl md:text-5xl font-bold mb-6 tracking-tight">
              Agentic Math Solver
            </h3>
            
            <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
              I built a multi-agent AI mathematics tutor that actually solves math instead of hallucinating it. By orchestrating a LangGraph state machine with specialized Model Context Protocol (MCP) servers, the system reasons, computes, and verifies before answering.
            </p>

            <div className="space-y-6 mb-8">
              <div className="flex gap-4">
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
                  <Network className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h4 className="text-xl font-bold mb-1">LangGraph Orchestration</h4>
                  <p className="text-muted-foreground">Stateful multi-agent pipeline with Plan → RAG → Solve → Verify → Format stages.</p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="w-12 h-12 rounded-xl bg-secondary/10 flex items-center justify-center shrink-0">
                  <Cpu className="w-6 h-6 text-secondary" />
                </div>
                <div>
                  <h4 className="text-xl font-bold mb-1">6 Sandboxed MCP Tools</h4>
                  <p className="text-muted-foreground">Equipped the AI with real computation power: SymPy, Python Exec, Graph Plotter, and Gemini Vision.</p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center shrink-0">
                  <Database className="w-6 h-6 text-accent-foreground" />
                </div>
                <div>
                  <h4 className="text-xl font-bold mb-1">Qdrant Vector DB & RAG</h4>
                  <p className="text-muted-foreground">Built an interactive NCERT Quiz Engine with Retrieval-Augmented Generation for Class 9-10 students.</p>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap gap-4">
              <Button variant="glow" asChild>
                <Link href="https://advanced-math-ai.vercel.app" target="_blank">
                  <ExternalLink className="mr-2 h-4 w-4" /> Live Demo
                </Link>
              </Button>
              <Button variant="outline" className="glass-card" asChild>
                <Link href="https://github.com/Sarika-stack23/Advanced-Mathematics-Assistant" target="_blank">
                  <FaGithub className="mr-2 h-4 w-4" /> View Source
                </Link>
              </Button>
            </div>
          </motion.div>

          {/* Right Side - Interactive / Visual Representation */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="relative h-[600px] rounded-2xl glass-card overflow-hidden border border-border/50 group"
          >
            <div className="absolute inset-0 bg-primary/5 group-hover:bg-transparent transition-colors duration-500 z-10 pointer-events-none"></div>
            <Image 
              src="/images/math_solver.png"
              alt="Agentic Math Solver Dashboard"
              fill
              className="object-cover transition-transform duration-700 group-hover:scale-105"
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
