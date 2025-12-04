import { ArrowDown } from "lucide-react"
import heroimg from "../assets/images/Hero.jpg"

export const HeroSection = () =>{
    return <section 
    id="hero" 
    className="relative min-h-screen flex flex-col items-center justify-center px-4"
    >
        <div className="container max-w-4xl mx-auto text-center z-10">
            <div className="space-y-6">
                {/* Circular Photo Frame */}
                <div className="mx-auto w-42 h-42 rounded-full overflow-hidden border-4 border-primary shadow-lg">
                    <img
                    src={heroimg} 
                    alt="Pavan"
                    className="w-full object-cover"
                    style={{ objectPosition: "10% 70%" }}
                    />
                </div>
                <h1 className="text-4xl md:text-6xl font-bold tracking-tight">
                    <span className="opacity-0 animate-fade-in">hi, I'm</span>
                    <span className="opacity-0 text-primary animate-fade-in-delay-1"> Pavan</span>
                    <span className="text-gradient ml-2 animate-fade-in-delay-2"> Java Developer</span>
                </h1>
                <p className="text-lg md:text-xl text-muted-foreground max-2-2xl mx-auto opacity-0 animate-fade-in-delay-3">
                    Motivated Computer Science graduate with strong software development and problem-solving skills, eager to contribute expertise in programming and collaborative innovation to a Software Engineer role.
                </p>
                <div className="pt-4 opacity-0 animate-fade-in-delay-4">
                    <a id="#" className="cosmic-button cursor-pointer">
                        View My Work
                    </a>
                </div>
            </div>
        </div>

        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex flex-col items-center animate-bounce">
            <span className="text-sm text-muted-forefround"> Scroll</span>
            <ArrowDown className="h-5 w-10 text-primary" />
        </div>
    </section>
}