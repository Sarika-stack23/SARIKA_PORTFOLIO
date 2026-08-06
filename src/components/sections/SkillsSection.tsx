"use client";

import React from "react";
import { motion } from "framer-motion";
import { SectionHeading } from "../ui/SectionHeading";
import { Code2, Database, Layout, Server, Trophy, Award, BookOpen } from "lucide-react";

const skillCategories = [
  {
    title: "Languages & Core",
    icon: <Code2 className="w-5 h-5" />,
    skills: ["Java", "Python", "JavaScript", "TypeScript", "Data Structures", "Core OOPS", "DBMS"],
    color: "text-blue-500",
    bg: "bg-blue-500/10"
  },
  {
    title: "Frontend",
    icon: <Layout className="w-5 h-5" />,
    skills: ["React.js", "Tailwind CSS", "Framer Motion", "HTML5", "CSS3"],
    color: "text-purple-500",
    bg: "bg-purple-500/10"
  },
  {
    title: "Backend & Database",
    icon: <Server className="w-5 h-5" />,
    skills: ["Node.js", "Express.js", "REST APIs", "JWT", "MongoDB", "SQL", "ChromaDB"],
    color: "text-green-500",
    bg: "bg-green-500/10"
  },
  {
    title: "Tools & Cloud",
    icon: <Database className="w-5 h-5" />,
    skills: ["Git", "GitHub", "Postman", "Vercel", "Render", "Railway", "Streamlit"],
    color: "text-orange-500",
    bg: "bg-orange-500/10"
  }
];

const achievements = [
  {
    title: "India's First AI Agent Builders Award 2026",
    desc: "3rd Place, Best Solo Builder | AI House x OJone (May 2026), for Advanced Mathematics AI Tutor.",
    icon: <Trophy className="w-6 h-6 text-yellow-500" />
  },
  {
    title: "Hackathons",
    desc: "Meta PyTorch OpenEnv Hackathon x Scaler – Round 1 Qualified; Adobe, RIFT, IISc Bengaluru Hackathons.",
    icon: <Award className="w-6 h-6 text-blue-500" />
  },
  {
    title: "Certifications",
    desc: "IBM Cloud Computing, SQL for Data Science, MongoDB for Developers, GenAI Apps with Gemini.",
    icon: <BookOpen className="w-6 h-6 text-green-500" />
  }
];

export function SkillsSection() {
  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const item = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0 }
  };

  return (
    <section id="skills" className="py-24 bg-card/30">
      <div className="container mx-auto px-4">
        <SectionHeading 
          title="Skills & Achievements" 
          subtitle="The technical foundation and recognition behind the products." 
        />

        <div className="grid lg:grid-cols-2 gap-16 mt-16">
          {/* Skills */}
          <div>
            <h3 className="text-2xl font-bold mb-8 flex items-center gap-2">
              <Code2 className="text-primary" /> Technical Arsenal
            </h3>
            
            <div className="space-y-8">
              {skillCategories.map((category, idx) => (
                <motion.div 
                  key={idx}
                  initial={{ opacity: 0, x: -30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1 }}
                  className="glass-card p-6 rounded-2xl"
                >
                  <div className="flex items-center gap-3 mb-4">
                    <div className={`p-2 rounded-lg ${category.bg} ${category.color}`}>
                      {category.icon}
                    </div>
                    <h4 className="text-lg font-bold">{category.title}</h4>
                  </div>
                  
                  <div className="flex flex-wrap gap-2">
                    {category.skills.map((skill, i) => (
                      <span 
                        key={i} 
                        className="px-3 py-1.5 rounded-full bg-secondary/10 border border-secondary/20 text-sm font-medium hover:bg-secondary/20 hover:border-secondary/40 transition-colors cursor-default"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Achievements */}
          <div>
            <h3 className="text-2xl font-bold mb-8 flex items-center gap-2">
              <Trophy className="text-secondary" /> Recognition
            </h3>
            
            <motion.div 
              variants={container}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true }}
              className="space-y-6"
            >
              {achievements.map((achievement, idx) => (
                <motion.div 
                  key={idx} 
                  variants={item}
                  className="glass-card p-6 rounded-2xl relative overflow-hidden group"
                >
                  <div className="absolute top-0 left-0 w-1 h-full bg-primary transform origin-bottom scale-y-0 group-hover:scale-y-100 transition-transform duration-300"></div>
                  
                  <div className="flex gap-4 items-start">
                    <div className="mt-1 bg-background p-3 rounded-xl border border-border shadow-sm">
                      {achievement.icon}
                    </div>
                    <div>
                      <h4 className="text-xl font-bold mb-2">{achievement.title}</h4>
                      <p className="text-muted-foreground leading-relaxed">
                        {achievement.desc}
                      </p>
                    </div>
                  </div>
                </motion.div>
              ))}

              <motion.div variants={item} className="glass-card p-6 rounded-2xl mt-8">
                <h4 className="text-lg font-bold mb-2 text-primary">Education</h4>
                <div className="flex justify-between items-start">
                  <div>
                    <p className="font-semibold">B.Tech, Computer Science Engineering</p>
                    <p className="text-muted-foreground">Jain University, Bengaluru</p>
                  </div>
                  <div className="text-right">
                    <p className="font-bold text-secondary">CGPA: 8.89/10</p>
                    <p className="text-sm text-muted-foreground">May 2027 (Expected)</p>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
