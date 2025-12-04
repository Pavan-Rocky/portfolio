import { Code, Code2, Code2Icon, LayoutDashboard, Server, User } from "lucide-react";
import resume from "../assets/files/Test7.1.pdf";

export const AboutSection =()=>{
    return (
    <section id="about" className="py-24 px-4 relative">
        <div className="container mx-auto max-w-5xl">
            <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center">
                About <span className="text-primary"> Me</span>
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
                <div className="space-y-6">
                    <h3 className="text-2xl font-semibold">Passinate Web Developer & Java Developer</h3>
                    <p className="text-muted-foreground">
                        Full Stack Java Developer with 3+ full-stack projects and 8 months of intensive professional training specializing in Spring Boot, Microservices, SQL, and React.js.</p>
                    <p className="text-muted-foreground">
                        Achieved a 95% API test pass rate and optimized SQL queries to improve backend performance by 20%. Skilled at architecting scalable REST APIs,
                    </p>
                    <p className="text-muted-foreground">
                        Developing responsive frontends, and solving complex algorithmic challenges. Certified in Java & SQL (HackerRank).
                    </p>

                    <div className="flex flex-col sm:flex-row gap-4 pt-4 justify-center">
                        <a href="#contact" className="cosmic-button">
                            Get In Touch
                        </a>
                        <a href={resume} className="px-6 py-2 rounded-full border border-primary text-primary hover:bg-primary/10 transition-colors duration-300">
                            Download
                        </a>
                    </div>
                </div>
                <div className="grid grid-cols-1 gap-6">
                    <div className="gradient-border p-6 card-hover">
                        <div className="flex items-start gap-4">
                            <div className="p-3 rounded-full bg-primary/10">
                                <Code className="h-6 w-6" />
                            </div>
                            <div className="text-left">
                                <h4 className="font-semibold text-lg">Java SpringBoot+ React.js Development</h4>
                                <p className="text-muted-foreground">
                                    Skilled Full Stack Developer specializing in Spring Boot and React.js, delivering scalable REST APIs and responsive user interfaces.
                                </p>
                            </div>
                        </div>
                    </div>
                    <div className="gradient-border p-6 card-hover">
                        <div className="flex items-start gap-4">
                            <div className="p-3 rounded-full bg-primary/10">
                                <Server className="h-6 w-6" />
                            </div>
                            <div className="text-left">
                                <h4 className="font-semibold text-lg">DSA + LeetCode</h4>
                                <p className="text-muted-foreground">
                                    Solved 100+ LeetCode problems to sharpen algorithm and data structure skills for tackling complex coding challenges.
                                </p>
                            </div>
                        </div>
                    </div>
                    <div className="gradient-border p-6 card-hover">
                        <div className="flex items-start gap-4">
                            <div className="p-3 rounded-full bg-primary/10">
                                <User className="h-6 w-6" />
                            </div>
                            <div className="text-left">
                                <h4 className="font-semibold text-lg"></h4>
                                <p className="text-muted-foreground">
                                Strong teamwork and communication skills contributing to successful collaborative project outcomes.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </section>
    );
};