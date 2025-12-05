import { ArrowRight, ExternalLink, Github } from "lucide-react";

const projects=[
    {
    id:1,
    title: "Shop-Style E-Commerse ",
    description : "Built a scalable microservices e-commerce platform using Spring Boot and React.js, featuring secure authentication, dynamic product categories, and integrated payment processing.",
    image : "/Projects/shop-style.jpg",
    tags: ["React js","java","microservices"],
    demoUrl : "#",
    githubUrl : "https://github.com/Pavan-Rocky/E-commerce-"
    },
    {
    id:2,
    title: "Secure Rating System Application",
    description : "Engineered a secure, high-performance full-stack application by integrating Spring Boot & Spring Security, featuring optimized MySQL schemas and automated CI/CD pipelines.",
    image : "/Projects/ratingservice.jpg",
    tags: ["Java","Spring boot","Microservices"],
    demoUrl : "#",
    githubUrl : "https://github.com/Pavan-Rocky/MovieRating-Service"
    },
    {
    id:3,
    title: "Mediforsight Preductive Anayzing tool",
    description : "Developed a predictive health analysis tool using Python and Django, implementing secure REST APIs with 100% data validation and a responsive visualization dashboard.",
    image : "/Projects/campus.jpg",
    tags: ["python","javascript","sql-lite","html"],
    demoUrl : "#",
    githubUrl : "https://github.com/Pavan-Rocky/-Mediforesight-Predictive-Health-Analysis-Tool"
    },
    // {
    // id:4,
    // title: " Recipe Management System",
    // description : "Developed a full-stack Recipe Management System using Spring Boot and React.js, improving UI responsiveness by 30% and reducing system errors by 25% through API optimizations.",
    // image : "/Projects/bank.png",
    // tags: ["Java","J2EE","Mysql","Servlets"],
    // demoUrl : "#",
    // githubUrl : "https://github.com/Pavan-Rocky/StudentDAOApp"
    // },
];

export const ProjectSection = ()=>{
    return( 
    <section id="projects" className="py-24 px-4 relative">
        <div className="container mx-auto max-w-5xl">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-center">{" "}
                Feature <span className="text-primary">Projects</span>
            </h2>
            <p className="text-center text-muted-foreground mb-12 max-w-2xl mx-auto">
                Here are some of my recent projects. Each project was carefully 
                 crafted with attention to details, performance, and User Experience.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {projects.map((project, key) => {
                    return (
                    <div key={key} className="group bg-card rounded-lg overflow-hidden shadow-xs card-hover">
                        <div className="h-48 overflow-hidden">
                        <img src={project.image} alt={project.title} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
                        </div>

                        <div className="p-6 ">
                            <div className="flex flex-wrap gap-2 mb-4">
                                {project.tags.map((tag)=>(
                                    <span className="px-2 py-1 text-xs font-medium rounded-full bg-secondary text-secondary-foreground">
                                        {tag}
                                    </span>
                                ))}
                            </div>
                        

                            <h3 className="text-xl font-semibold mb-1">{project.title}</h3>
                            <p className="text-muted-foreground text-sm mb-4">{project.description}</p>
                            <div className="flex justify-between items-center">
                                <div className="flex space-x-3">
                                    <a href={project.demoUrl} target="_blank" className="text-foreground/80 hover:text-primary transition-colors duration-300">
                                        <ExternalLink size={20}/>
                                    </a>
                                    <a href={project.githubUrl} target="_blank" className="text-foreground/80 hover:text-primary transition-colors duration-300">
                                        <Github size={20}/>
                                    </a>
                                </div>
                            </div>
                        </div>
                    </div>
                    );
                })}
            </div>
            <div className="text-center mt-12">
                <a href="https://github.com/Pavan-Rocky" target="_blank" className="cosmic-button w-fit flex items-center mx-auto gap-2">
                    Check My GitHub <ArrowRight size={16} />
                </a>
            </div>
        </div>
        
    </section>
    )
};