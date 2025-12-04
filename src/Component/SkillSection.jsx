import { useState } from "react";
import { cn } from "../lib/utils";

const skills=[
    // BackEnd
    {name:"Java" , level:90, category:"BackEnd"},
    {name:"Spring Boot" , level:95, category:"BackEnd"},
    {name:"Spring MVC" , level:92, category:"BackEnd"},
    {name:"Spring Data JPA" , level:96, category:"BackEnd"},
    {name:"Spring Security" , level:92, category:"BackEnd"},
    {name:"Hibernate" , level:92, category:"BackEnd"},
    {name:"J2EE" , level:90, category:"BackEnd"},

    // DataBase
    {name:"MySql" , level:90, category:"Databases"},

    // FrontEnd
    {name:"HTML/CSS" , level:90, category:"FrontEnd"},
    {name:"JavaScript" , level:85, category:"FrontEnd"},
    {name:"React.js" , level:86, category:"FrontEnd"},
    {name:"Tilewind CSS" , level:75, category:"FrontEnd"},

    // Tools
    {name:"Git" , level:90, category:"Tools"},
    {name:"Eclipse" , level:90, category:"Tools"},
    {name:"IntelliJ" , level:90, category:"Tools"},
    {name:"Maven" , level:90, category:"Tools"},
    {name:"Postman" , level:90, category:"Tools"},
    {name:"Docker" , level:90, category:"Tools"},

];

const categories=["all","FrontEnd","BackEnd","Databases","Tools"]

export const SkillSection = () =>{
    const [activeCategory ,setActiveCategory] =useState("all");
    const filteredSkills = skills.filter((skill)=> 
                                                activeCategory ==="all" || skill.category ===activeCategory);
    return (
        <section
        id="skills"
        className="py-24 px-4 relative bg-secondary/30"
        >
            <div className="container mx-auto max-w-5xl">
                <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center">
                    My <span className="text-primary"> Skills</span>
                </h2>

                <div className="flex flex-wrap justify-center gap-4 mb-12">
                    {categories.map((category,key)=>(
                        <button 
                        key={key} 
                        onClick={()=>setActiveCategory(category)}
                        className={cn("px-5 py-2 rounded-full transition-colors duration-300 capitalize",
                                       activeCategory === category ? "bg-primary" : "bg-secondary/70 text-forefround hover:bd-secondary"
                        )}>
                            {category}
                        </button>
                    ))}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
                    {filteredSkills.map((skill,key)=>(
                        <div 
                        key={key}
                        className="bg-card p-3 rounded-lg shadow-xs card-hover"
                        >
                            <div className="text-left mb-4">
                                <h3 className="font-semibold text-lg text-center">{skill.name}</h3>
                            </div>
                            <div className="w-full bg-secondary/50 h-2 rounded-full overflow-hidden">
                                <div className="bg-primary h-2 rounded-full origin-left animate-[grow_1.5s_ease-out" 
                                style={{width:skill.level+"%"}} />
                            </div>
                            <div className="text-right">
                                <span className="text-sm text-muted-foreground">{skill.level}%</span>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

        </section>
    )
};