import { Navbar } from "@/components/ui/Navbar";
import { HeroSection } from "@/components/sections/HeroSection";
import { CenterpieceSection } from "@/components/sections/CenterpieceSection";
import { CaseStudiesSection } from "@/components/sections/CaseStudiesSection";
import { ExperienceSection } from "@/components/sections/ExperienceSection";
import { SkillsSection } from "@/components/sections/SkillsSection";
import { ContactSection } from "@/components/sections/ContactSection";

export default function Home() {
  return (
    <main className="min-h-screen">
      <Navbar />
      <HeroSection />
      
      {/* 
        This is an anchor target for the "About/Work" links. 
        We use an invisible div slightly offset to account for the fixed navbar.
      */}
      <div id="about" className="h-0" />
      <CenterpieceSection />
      <CaseStudiesSection />
      <ExperienceSection />
      <SkillsSection />
      <ContactSection />
    </main>
  );
}
