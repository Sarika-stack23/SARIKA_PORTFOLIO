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
    period: "Apr 2026 – Jul 2026",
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
    period: "Feb 2026 – Present",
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
    period: "Jan 2025 – Mar 2025",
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

        <div className="relative mt-16">
          {/* Vertical Line */}
          <div className="absolute left-0 md:left-1/2 transform md:-translate-x-1/2 top-0 bottom-0 w-px bg-border/50"></div>

          <div className="space-y-12 relative">
            {experiences.map((exp, index) => (
              <motion.div
                key={exp.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className={`flex flex-col md:flex-row gap-8 items-center ${
                  index % 2 === 0 ? "md:flex-row-reverse" : ""
                }`}
              >
                {/* Timeline Dot */}
                <div className="absolute left-0 md:left-1/2 transform -translate-x-1/2 w-4 h-4 rounded-full bg-primary border-4 border-background shadow-[0_0_10px_rgba(var(--primary),0.5)] z-10"></div>

                {/* Content */}
                <div className={`w-full md:w-1/2 pl-8 md:pl-0 ${index % 2 === 0 ? "md:pl-12" : "md:pr-12 md:text-right"}`}>
                  <div className="glass-card p-6 rounded-2xl relative group hover:border-primary/50 transition-colors duration-300">
                    <div className="absolute inset-0 bg-gradient-to-r from-primary/5 to-secondary/5 opacity-0 group-hover:opacity-100 transition-opacity rounded-2xl pointer-events-none"></div>
                    
                    <h3 className="text-2xl font-bold text-foreground mb-1">{exp.role}</h3>
                    <h4 className="text-xl text-primary font-medium mb-4">{exp.company}</h4>
                    
                    <div className={`flex flex-wrap gap-4 text-sm text-muted-foreground mb-6 ${index % 2 !== 0 ? "md:justify-end" : ""}`}>
                      <div className="flex items-center gap-1">
                        <Calendar className="w-4 h-4" /> {exp.period}
                      </div>
                      <div className="flex items-center gap-1">
                        <MapPin className="w-4 h-4" /> {exp.location}
                      </div>
                    </div>

                    <ul className={`space-y-3 ${index % 2 !== 0 ? "md:text-right" : "text-left"}`}>
                      {exp.description.map((item, i) => (
                        <li key={i} className="text-muted-foreground">
                          {item}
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
