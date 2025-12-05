import React from "react";
import { 
  ArrowUp, 
  Code2, 
  Linkedin, 
  Mail 
} from "lucide-react";

export const Footer = () => {
  
  // Function to scroll smoothly to the top
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <footer className="bg-secondary/20 border-t border-border pt-16 pb-8 relative">
      <div className="container mx-auto px-4 max-w-6xl">
        
        {/* Top Section: Grid Layout */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
          
          {/* Column 1: Brand & Tagline */}
          <div className="space-y-4">
            <h3 className="text-2xl font-bold text-primary">Pavan Kumar PC</h3>
            <p className="text-muted-foreground text-sm leading-relaxed max-w-xs">
              Full Stack Java Developer passionate about building scalable, 
              user-centric applications with Spring Boot and React.
            </p>
          </div>

          {/* Column 2: Quick Links */}
          <div className="space-y-4">
            <h4 className="font-semibold text-lg">Quick Links</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>
                <a href="#about" className="hover:text-primary transition-colors">About Me</a>
              </li>
              <li>
                <a href="#skills" className="hover:text-primary transition-colors">Skills</a>
              </li>
              <li>
                <a href="#projects" className="hover:text-primary transition-colors">Projects</a>
              </li>
              <li>
                <a href="#contact" className="hover:text-primary transition-colors">Contact</a>
              </li>
            </ul>
          </div>

          {/* Column 3: Social & Contact */}
          <div className="space-y-4">
            <h4 className="font-semibold text-lg">Connect</h4>
            <div className="flex space-x-4">
              <a 
                href="https://www.linkedin.com/in/pavankumarpc14/" 
                target="_blank" 
                rel="noreferrer"
                aria-label="LinkedIn"
                className="p-2 bg-background border border-border rounded-full hover:bg-primary hover:text-white transition-all duration-300"
              >
                <Linkedin size={18} />
              </a>
              <a 
                href="https://leetcode.com/u/pavansait/" 
                target="_blank" 
                rel="noreferrer"
                aria-label="LeetCode"
                className="p-2 bg-background border border-border rounded-full hover:bg-primary hover:text-white transition-all duration-300"
              >
                {/* Fixed: Changed Code2Icon to Code2 */}
                <Code2 size={18} />
              </a>
              <a 
                href="mailto:pavankumarpc14@gmail.com"
                aria-label="Email"
                className="p-2 bg-background border border-border rounded-full hover:bg-primary hover:text-white transition-all duration-300"
              >
                <Mail size={18} />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Section: Copyright & Back to Top */}
        <div className="border-t border-border/50 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm text-muted-foreground text-center md:text-left">
            &copy; {new Date().getFullYear()} Pavan Kumar PC. All rights reserved.
          </p>
          
          <button 
            onClick={scrollToTop}
            className="flex items-center gap-2 text-sm font-medium hover:text-primary transition-colors group"
          >
            Back to Top
            <span className="p-2 bg-primary/10 rounded-full group-hover:-translate-y-1 transition-transform duration-300">
              <ArrowUp size={16} className="text-primary" />
            </span>
          </button>
        </div>
      </div>
    </footer>
  );
}