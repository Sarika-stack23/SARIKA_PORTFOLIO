"use client";

import React from "react";
import { motion } from "framer-motion";
import { SectionHeading } from "../ui/SectionHeading";
import { Calendar, MapPin } from "lucide-react";

const experiences = [
  {
    id: 1,
    role: "Full-Stack Developer Intern",
    company: "Unified Mentor",
    period: "Apr 2024 – Jul 2024",
    location: "Remote",
    description: [
      "Designed and delivered 2 industry-level full-stack MERN applications, covering frontend, backend, database, authentication, and live deployment on Vercel.",
      "Built CoWorkSpace — a real-time co-working booking platform with JWT role-based access and an admin analytics dashboard.",
      "Built LegacyCare — an end-of-life and funeral pre-planning platform with multi-role access and secure document upload."
    ],
  },
  {
    id: 2,
    role: "Generative AI Developer Intern",
    company: "HiDevs",
    period: "Feb 2024 – Apr 2024",
    location: "Remote",
    description: [
      "Worked on a daily prompt-driven development cycle, completing 4 end-to-end Generative AI projects over 4 sprints.",
      "Designed 3 multi-stage LLM-powered workflows using LangChain and Groq APIs with prompt engineering.",
      "Built 2 AI coding agents integrating ChromaDB and Hugging Face embeddings for semantic search to improve RAG precision."
    ],
  },
  {
    id: 3,
    role: "Python Programming Intern",
    company: "MotionCut",
    period: "Jan 2024 – Mar 2024",
    location: "Remote",
    description: [
      "Shipped 3 Python automation scripts on a rolling 10-day cycle (all approved without revision).",
      "Automated manual data-processing workflows using OOP design patterns, structured exception handling, and debugging."
    ],
  },
  {
    id: 4,
    role: "Machine Learning Intern",
    company: "1Stop.ai",
    period: "Jan 2024 – Apr 2024",
    location: "Remote",
    description: [
      "Built 5 supervised learning classification models using Scikit-learn (feature engineering, cross-validation, hyperparameter tuning).",
      "Led full-cycle delivery — preprocessing, training, evaluation, and reporting — within strict deadlines."
    ],
  }
];

export function ExperienceSection() {
  return (
    <section id="experience" className="py-24 relative">
      <div className="container mx-auto px-4 max-w-4xl">
        <SectionHeading 
          title="Experience" 
          subtitle="Building products and leading engineering initiatives across multiple internships." 
        />

        <div className="relative mt-16 pl-4 md:pl-0">
          {/* Vertical Line on the left for desktop, left for mobile */}
          <div className="absolute left-4 md:left-8 top-0 bottom-0 w-px bg-gradient-to-b from-primary/50 via-primary/20 to-transparent"></div>

          <div className="space-y-12 relative">
            {experiences.map((exp, index) => (
              <motion.div
                key={exp.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="relative flex flex-col md:flex-row gap-8 items-start md:pl-24"
              >
                {/* Timeline Dot */}
                <div className="absolute left-0 md:left-8 transform -translate-x-1/2 mt-8 w-4 h-4 rounded-full bg-primary border-4 border-background shadow-[0_0_15px_rgba(var(--primary),0.8)] z-10 hidden md:block"></div>
                <div className="absolute left-0 transform -translate-x-1/2 mt-8 w-3 h-3 rounded-full bg-primary border-2 border-background shadow-[0_0_10px_rgba(var(--primary),0.8)] z-10 md:hidden"></div>

                {/* Full-width Content Card */}
                <div className="w-full pl-6 md:pl-0">
                  <div className="glass-card p-8 md:p-10 rounded-2xl relative group hover:border-primary/50 transition-all duration-500 hover:shadow-[0_0_30px_rgba(var(--primary),0.1)] overflow-hidden">
                    {/* Glowing background gradient on hover */}
                    <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-secondary/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-2xl pointer-events-none"></div>
                    
                    <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6 pb-6 border-b border-border/50">
                      <div>
                        <h3 className="text-2xl md:text-3xl font-bold text-foreground mb-2 group-hover:text-primary transition-colors">{exp.role}</h3>
                        <h4 className="text-xl text-muted-foreground font-medium">{exp.company}</h4>
                      </div>
                      
                      <div className="flex flex-col md:items-end gap-2 text-sm font-mono text-muted-foreground bg-secondary/10 p-3 rounded-lg border border-secondary/20">
                        <div className="flex items-center gap-2">
                          <Calendar className="w-4 h-4 text-primary" /> 
                          <span className="text-primary">{exp.period}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <MapPin className="w-4 h-4" /> {exp.location}
                        </div>
                      </div>
                    </div>

                    <ul className="space-y-4 relative z-10">
                      {exp.description.map((item, i) => (
                        <li key={i} className="text-lg text-muted-foreground leading-relaxed flex items-start gap-3">
                          <span className="text-primary mt-1.5">•</span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
