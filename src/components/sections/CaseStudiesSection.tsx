"use client";

import React from "react";
import { motion } from "framer-motion";
import { SectionHeading } from "../ui/SectionHeading";
import { Button } from "../ui/button";
import { ExternalLink, Database, Activity, Lock } from "lucide-react";
import { FaGithub } from "react-icons/fa";
import Link from "next/link";
import Image from "next/image";

const projects = [
  {
    id: "medailockr",
    title: "MedAILockr",
    subtitle: "Healthcare Appointment Booking Platform",
    description:
      "A production-grade healthcare platform built with TypeScript strict mode end-to-end. Architected a conflict-detection engine using Mongoose partial unique indexing that absolutely prevents overlapping appointments. Implemented comprehensive RBAC for Doctors, Patients, and Admins. Features secure authentication, dynamic availability slots calculation, and real-time appointment status tracking.",
    tech: ["TypeScript", "React 19", "Node.js", "Express", "MongoDB", "Tailwind CSS"],
    features: [
      {
        icon: <Lock className="w-5 h-5 text-primary" />,
        title: "Conflict Detection Engine",
        desc: "Database-level blocking of overlapping slots using (doctorId, date, time) unique indexes.",
      },
      {
        icon: <Database className="w-5 h-5 text-secondary" />,
        title: "TTL-Indexed Audit Logs",
        desc: "Full transparency with auto-expiring audit trails for all booking actions.",
      },
    ],
    demoUrl: "https://healthcare-booking-platform-ten.vercel.app",
    githubUrl: "https://github.com/Sarika-stack23/Healthcare-booking-platform",
    color: "from-blue-500/20 to-purple-500/20",
    image: "/images/medailockr.png",
  },
  {
    id: "fintrack",
    title: "FinTrack",
    subtitle: "Personal Finance Dashboard",
    description:
      "A modern, responsive fintech dashboard. Features include budget tracking, interactive analytics via Recharts, goal tracking, and one-click PDF report generation.",
    tech: ["React.js", "TypeScript", "Tailwind CSS", "Framer Motion", "Recharts", "Vercel"],
    features: [
      {
        icon: <Activity className="w-5 h-5 text-green-500" />,
        title: "Reactive Architecture",
        desc: "Context-based state management ensures navbar, sidebar, and dashboard update instantly without reload.",
      },
      {
        icon: <Database className="w-5 h-5 text-blue-500" />,
        title: "Advanced Data Visualization",
        desc: "Custom area, radar, and bar charts for intuitive financial insights.",
      },
    ],
    demoUrl: "https://fintrack-dashboard-tau.vercel.app",
    githubUrl: "https://github.com/Sarika-stack23/fintrack",
    color: "from-green-500/20 to-teal-500/20",
    image: "/images/fintrack.png",
  },
  {
    id: "coworkspace",
    title: "CoWorkSpace",
    subtitle: "Smart Co-Working Space Management",
    description:
      "A full-stack MERN application for discovering, booking, and managing co-working spaces with real-time availability updates via Socket.io.",
    tech: ["React 19", "Node.js", "Express.js", "MongoDB", "Socket.io", "Tailwind CSS"],
    features: [
      {
        icon: <Activity className="w-5 h-5 text-orange-500" />,
        title: "Real-Time Availability",
        desc: "Live booking synchronization across all clients using Socket.io WebSockets.",
      },
      {
        icon: <Lock className="w-5 h-5 text-indigo-500" />,
        title: "RBAC System",
        desc: "Secure JWT-based role-based access for Users, Space Owners, and Administrators.",
      },
    ],
    demoUrl: "https://coworking-space-azy9.vercel.app",
    githubUrl: "https://github.com/Sarika-stack23/coworking-space",
    color: "from-orange-500/20 to-red-500/20",
    image: "/images/coworkspace.png",
  }
];

export function CaseStudiesSection() {
  return (
    <section id="projects" className="py-24 bg-card/30 relative">
      <div className="container mx-auto px-4">
        <SectionHeading 
          title="Case Studies" 
          subtitle="Deep dives into production-grade applications highlighting architecture and problem-solving." 
        />

        <div className="space-y-24 mt-16">
          {projects.map((project, index) => (
            <motion.div 
              key={project.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.7 }}
              className={`flex flex-col ${index % 2 === 1 ? 'lg:flex-row-reverse' : 'lg:flex-row'} gap-12 items-center`}
            >
              {/* Project Content */}
              <div className="w-full lg:w-1/2 space-y-6">
                <div>
                  <h3 className="text-3xl font-bold mb-2">{project.title}</h3>
                  <p className="text-xl text-primary font-medium">{project.subtitle}</p>
                </div>
                
                <p className="text-muted-foreground text-lg leading-relaxed">
                  {project.description}
                </p>
                
                <div className="flex flex-wrap gap-2 mb-6">
                  {project.tech.map((tech) => (
                    <span key={tech} className="px-3 py-1 bg-secondary/20 text-secondary border border-secondary/30 rounded-full text-sm font-medium">
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="space-y-4 pt-4 border-t border-border/50">
                  {project.features.map((feature, i) => (
                    <div key={i} className="flex gap-4">
                      <div className="mt-1 glass p-2 rounded-lg h-fit">
                        {feature.icon}
                      </div>
                      <div>
                        <h4 className="font-bold text-foreground">{feature.title}</h4>
                        <p className="text-sm text-muted-foreground">{feature.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="flex flex-wrap gap-4 pt-4">
                  <Button variant="glow" asChild>
                    <Link href={project.demoUrl} target="_blank">
                      <ExternalLink className="mr-2 h-4 w-4" /> Live Demo
                    </Link>
                  </Button>
                  <Button variant="glass" asChild>
                    <Link href={project.githubUrl} target="_blank">
                      <FaGithub className="mr-2 h-4 w-4" /> Source Code
                    </Link>
                  </Button>
                </div>
              </div>

              {/* Project Visual Presentation */}
              <div className="w-full lg:w-1/2">
                <div className={`relative w-full aspect-[4/3] rounded-2xl glass-card overflow-hidden bg-gradient-to-br ${project.color} flex items-center justify-center group`}>
                  <div className="absolute inset-0 bg-grid opacity-20 group-hover:opacity-30 transition-opacity duration-500"></div>
                  
                  {/* Abstract UI Representation */}
                  <motion.div 
                    className="relative z-10 w-[80%] h-[70%] glass rounded-xl border border-white/20 shadow-2xl overflow-hidden flex flex-col"
                    whileHover={{ y: -10, rotateX: 5 }}
                    transition={{ type: "spring", stiffness: 100 }}
                  >
                    <div className="h-8 border-b border-white/10 flex items-center px-4 gap-2 bg-background/50">
                      <div className="w-3 h-3 rounded-full bg-red-500/80"></div>
                      <div className="w-3 h-3 rounded-full bg-yellow-500/80"></div>
                      <div className="w-3 h-3 rounded-full bg-green-500/80"></div>
                    </div>
                    <div className="flex-1 p-6 flex flex-col gap-4">
                      <div className="w-1/3 h-6 bg-primary/20 rounded-md"></div>
                      <div className="w-full h-24 glass rounded-lg border border-white/5"></div>
                      <div className="flex gap-4">
                        <div className="w-1/2 h-24 glass rounded-lg border border-white/5"></div>
                        <div className="w-1/2 h-24 glass rounded-lg border border-white/5"></div>
                      </div>
                    </div>
                  </motion.div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
