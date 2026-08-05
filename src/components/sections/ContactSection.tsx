"use client";

import React from "react";
import { motion } from "framer-motion";
import { SectionHeading } from "../ui/SectionHeading";
import { Button } from "../ui/button";
import { Mail, FileText, ArrowUpRight } from "lucide-react";
import { FaGithub, FaLinkedin, FaWhatsapp, FaInstagram } from "react-icons/fa";
import Link from "next/link";

export function ContactSection() {
  return (
    <section id="contact" className="py-24 relative overflow-hidden">
      {/* Background elements */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] bg-primary/10 blur-[120px] rounded-full z-0 pointer-events-none"></div>

      <div className="container mx-auto px-4 relative z-10">
        <SectionHeading 
          title="Let's Build Something Great" 
          subtitle="I'm currently looking for SDE Internships or Full-Time SDE roles. If you're building ambitious products, I'd love to talk." 
        />

        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="max-w-2xl mx-auto glass-card rounded-3xl p-8 md:p-12 text-center border-t border-primary/30 shadow-[0_-10px_40px_rgba(var(--primary),0.1)]"
        >
          <div className="w-20 h-20 bg-background rounded-full flex items-center justify-center mx-auto mb-8 shadow-inner border border-border">
            <Mail className="w-8 h-8 text-primary" />
          </div>
          
          <h3 className="text-3xl font-bold mb-4">Get In Touch</h3>
          <p className="text-muted-foreground text-lg mb-8">
            Whether you have a question, an opportunity, or just want to say hi, my inbox is always open.
          </p>
          
          <Button variant="glow" size="lg" className="text-lg px-8 py-6 rounded-full group" asChild>
            <a href="mailto:jivrajikasarika2005@gmail.com">
              Say Hello
              <ArrowUpRight className="ml-2 w-5 h-5 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
            </a>
          </Button>

          <div className="mt-12 pt-8 border-t border-border flex justify-center gap-6 flex-wrap">
            <Link href="https://www.linkedin.com/in/sarika-jivrajika-69b86228a/" target="_blank" className="text-muted-foreground hover:text-primary transition-colors">
              <span className="sr-only">LinkedIn</span>
              <FaLinkedin className="w-6 h-6" />
            </Link>
            <Link href="https://github.com/Sarika-stack23" target="_blank" className="text-muted-foreground hover:text-foreground transition-colors">
              <span className="sr-only">GitHub</span>
              <FaGithub className="w-6 h-6" />
            </Link>
            <Link href="https://wa.me/9102643832" target="_blank" className="text-muted-foreground hover:text-green-500 transition-colors">
              <span className="sr-only">WhatsApp</span>
              <FaWhatsapp className="w-6 h-6" />
            </Link>
            <Link href="https://www.instagram.com/jivrajika_sarika/?hl=en" target="_blank" className="text-muted-foreground hover:text-pink-500 transition-colors">
              <span className="sr-only">Instagram</span>
              <FaInstagram className="w-6 h-6" />
            </Link>
            <Link href="/resume.pdf" target="_blank" className="text-muted-foreground hover:text-secondary transition-colors">
              <span className="sr-only">Resume</span>
              <FileText className="w-6 h-6" />
            </Link>
          </div>
        </motion.div>
      </div>

      <footer className="container mx-auto px-4 mt-24 pt-8 border-t border-border text-center text-muted-foreground text-sm">
        <p>Designed and built by Sarika Jivrajika &copy; {new Date().getFullYear()}</p>
        <p className="mt-2 text-xs">Built with Next.js, Tailwind CSS, and Framer Motion.</p>
      </footer>
    </section>
  );
}
