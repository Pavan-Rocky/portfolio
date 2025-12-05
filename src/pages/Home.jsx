import { AboutSection } from "../Component/AboutSection";
import { Academics } from "../Component/Academics";
import { CertificationSection } from "../Component/Certifications";
import { ContactSection } from "../Component/ContactSection";
import { Footer } from "../Component/Footer";
import { HeroSection } from "../Component/HeroSection";
import { Navbar } from "../Component/Navbar";
import { ProjectSection } from "../Component/ProjectSection";
import { SkillSection } from "../Component/SkillSection";
import { StarBackground } from "../Component/StarBackground";
import { ThemeToggle } from "../Component/ThemeToggle";

export const Home = ()=>{
   return <div className="min-h-screen bg-background text-foreground overflow-x-hidden">

    {/* Background Effect */}
    <StarBackground />
    {/* Navigation and im imported themetoggle in this thing */}
    <Navbar/>
    {/* Main Content */}
      <main>
         <HeroSection />
         <AboutSection />
         <SkillSection />
         <ProjectSection />
         <CertificationSection />
         <Academics />
         <ContactSection />
         
      </main>
    {/* Footer  */}
      <Footer />
   </div>
};