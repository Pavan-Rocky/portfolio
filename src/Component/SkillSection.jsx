import React from "react";

// Categorized Data with CDN Logo URLs
const skillCategories = [
  {
    title: "Backend Development",
    skills: [
      { name: "Java", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/java/java-original.svg" },
      { name: "Spring Boot", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/spring/spring-original.svg" },
      { name: "Spring Security", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/spring/spring-original-wordmark.svg" }, // Using Spring logo as generic
      { name: "Hibernate", logo: "https://hibernate.org/images/hibernate_icon_whitebkg.svg" },
      { name: "J2EE", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/java/java-plain.svg" }, // Fallback to Java icon
    ],
  },
  {
    title: "Frontend Development",
    skills: [
      { name: "React.js", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg" },
      { name: "JavaScript", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg" },
      { name: "HTML5", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg" },
      { name: "Tailwind CSS", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/tailwindcss/tailwindcss-original.svg" },
    ],
  },
  {
    title: "Database",
    skills: [
      { name: "MySQL", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original.svg" },
    ],
  },
  {
    title: "Tools & DevOps",
    skills: [
      { name: "Git", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg" },
      { name: "Docker", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/docker/docker-original.svg" },
      { name: "Maven", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/maven/maven-original.svg" },
      { name: "Postman", logo: "https://www.vectorlogo.zone/logos/getpostman/getpostman-icon.svg" },
      { name: "IntelliJ IDEA", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/intellij/intellij-original.svg" },
      { name: "Eclipse", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/eclipse/eclipse-original.svg" },
    ],
  },
];

export const SkillSection = () => {
  return (
    <section id="skills" className="py-24 px-4 relative bg-background">
      <div className="container mx-auto max-w-6xl">
        
        {/* Main Section Heading */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            My <span className="text-primary">Tech Stack</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            The technologies, frameworks, and tools I use to build robust full-stack applications.
          </p>
        </div>

        {/* Loop through the Categories (Backend, Frontend, etc.) */}
        <div className="space-y-16">
          {skillCategories.map((category, index) => (
            <div key={index} className="w-full">
              
              {/* Category Title with a little decoration line */}
              <div className="flex items-center gap-4 mb-8">
                <h3 className="text-2xl font-bold whitespace-nowrap">{category.title}</h3>
                <div className="h-[1px] w-full bg-border/60"></div>
              </div>

              {/* The Grid of Boxes */}
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-6">
                {category.skills.map((skill, skillIndex) => (
                  <div
                    key={skillIndex}
                    className="
                      group 
                      flex flex-col items-center justify-center 
                      p-6 
                      bg-card border border-border/50 rounded-xl 
                      shadow-sm 
                      transition-all duration-300 
                      hover:shadow-lg hover:border-primary/50 hover:-translate-y-2
                    "
                  >
                    {/* Image Box */}
                    <div className="h-16 w-16 mb-4 flex items-center justify-center transition-transform duration-300 group-hover:scale-110">
                      <img
                        src={skill.logo}
                        alt={`${skill.name} logo`}
                        className="h-full w-full object-contain drop-shadow-sm"
                      />
                    </div>
                    
                    {/* Skill Name */}
                    <span className="font-semibold text-sm text-center text-foreground/80 group-hover:text-primary transition-colors">
                      {skill.name}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};