import { ArrowDown } from "lucide-react";
import heroimg from "../assets/images/Hero.jpg";

export const HeroSection = () => {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center px-4 overflow-hidden"
    >
      {/* Background Glow Effect (Optional dynamic touch) */}
      <div className="absolute top-1/4 left-1/4 w-72 h-72 bg-primary/20 rounded-full blur-3xl -z-10 animate-pulse"></div>

      <div className="container max-w-6xl mx-auto z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 items-center">
          
          {/* --- LEFT SIDE: IMAGE --- */}
          {/* order-1 ensures image is first on mobile, and naturally first on desktop */}
          <div className="order-1 flex justify-center md:justify-center opacity-0 animate-fade-in">
            <div className="relative">
              {/* The Image Frame */}
              <div className="w-48 h-48 md:w-80 md:h-80 rounded-full overflow-hidden border-4 border-primary shadow-2xl shadow-primary/20 transition-transform duration-500 hover:scale-105">
                <img
                  src={heroimg}
                  alt="Pavan"
                  className="w-full h-full object-cover"
                  // Adjust objectPosition if needed to center your face
                  style={{ objectPosition: "center top" }}
                />
              </div>
              
              {/* Decorative Circle behind image */}
              <div className="absolute -inset-4 border border-primary/30 rounded-full -z-10 animate-[spin_10s_linear_infinite]"></div>
            </div>
          </div>

          {/* --- RIGHT SIDE: TEXT --- */}
          {/* order-2 puts text below image on mobile */}
          {/* text-center for mobile, md:text-left for desktop */}
          <div className="order-2 space-y-6 text-center md:text-left">
            <h1 className="text-4xl md:text-6xl font-bold tracking-tight leading-tight">
              <span className="block opacity-0 animate-fade-in">Hi, I'm</span>
              <span className="block opacity-0 text-primary animate-fade-in-delay-1">
                Pavan Kumar P C
              </span>
              <span className="block text-2xl md:text-4xl text-transparent bg-clip-text bg-gradient-to-r from-primary to-purple-400 opacity-0 animate-fade-in-delay-2 mt-2">
                Full Stack Java Developer
              </span>
            </h1>

            <p className="text-lg text-muted-foreground max-w-lg mx-auto md:mx-0 opacity-0 animate-fade-in-delay-3">
              Motivated Computer Science graduate (2024) with strong expertise in Java, 
              Spring Boot, and React.js. Eager to contribute to innovative software solutions.
            </p>

            <div className="pt-2 opacity-0 animate-fade-in-delay-4 flex flex-col sm:flex-row justify-center md:justify-start gap-4">
                {/* Primary Button */}
                <a 
                href="#projects" 
                className="cosmic-button w-full sm:w-auto min-w-[160px] flex items-center justify-center px-6 py-3 text-center"
                >
                View My Work
                </a>

                {/* Secondary Button */}
                <a 
                href="#contact" 
                className="w-full sm:w-auto min-w-[160px] flex items-center justify-center px-6 py-3 rounded-full border border-primary/30 hover:bg-primary/10 hover:border-primary transition-all duration-300 text-center backdrop-blur-sm"
                >
                Contact Me
                </a>
            </div>
          </div>

        </div>
      </div>

      {/* Scroll Down Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex flex-col items-center animate-bounce">
        <span className="text-xs text-muted-foreground mb-2">Scroll</span>
        <ArrowDown className="h-5 w-5 text-primary" />
      </div>
    </section>
  );
};