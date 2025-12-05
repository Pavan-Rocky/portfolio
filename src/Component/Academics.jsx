// src/Component/Academics.jsx
import React from 'react';
import { GraduationCap, BookOpen, School } from "lucide-react";

export const Academics = () => {
  // Data for Academics
  const education = [
    {
      id: 1,
      degree: "B.E. in Computer Science",
      institution: "Sambhram Institute of Technology",
      year: "2024 Passed Out",
      score: "CGPA: 7.02", 
      icon: <GraduationCap className="h-6 w-6" />,
      desc: "Graduated with a focus on core engineering, software development, and algorithms."
    },
    {
      id: 2,
      degree: "Pre-University (PUC)",
      institution: "Sri Vijayadri PU College", 
      year: "2020", 
      score: "Percentage: 74.16%", 
      icon: <BookOpen className="h-6 w-6" />,
      desc: "Completed PCMB stream with a focus on Mathematics and Physics."
    },
    {
      id: 3,
      degree: "SSLC (Secondary School)",
      institution: "Adarsha Vidyalaya [ RMSA ] , Kallur ", 
      year: "2018", 
      score: "Percentage: 75%", 
      icon: <School className="h-6 w-6" />,
      desc: "Completed secondary education with strong academic foundation."
    }
  ];

  return (
    <section id="academics" className="py-20 px-4 relative bg-secondary/20">
      <div className="container mx-auto max-w-6xl">
        {/* Section Title */}
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Academic <span className="text-primary">History</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            My educational background that laid the foundation for my technical career.
          </p>
        </div>

        {/* Timeline/Grid Layout */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
          {/* Connector Line */}
          <div className="hidden md:block absolute top-12 left-0 w-full h-0.5 bg-gradient-to-r from-transparent via-primary/50 to-transparent -z-10"></div>

          {/* FIX: Removed ', index' from the parameters below */}
          {education.map((edu) => (
            <div 
              key={edu.id} 
              className="relative flex flex-col items-center text-center group"
            >
              {/* ... rest of the card content ... */}
              <div className="w-16 h-16 rounded-full bg-background border-2 border-primary/50 flex items-center justify-center mb-6 shadow-lg shadow-primary/10 group-hover:scale-110 transition-transform duration-300 z-10">
                <div className="text-primary">
                  {edu.icon}
                </div>
              </div>

              <div className="w-full bg-card border border-border/50 p-6 rounded-xl hover:border-primary/50 transition-colors duration-300">
                <span className="inline-block px-3 py-1 bg-primary/10 text-primary text-xs font-bold rounded-full mb-3">
                  {edu.year}
                </span>
                <h3 className="text-lg font-bold mb-1">{edu.degree}</h3>
                <p className="text-sm font-medium text-foreground/80 mb-2">{edu.institution}</p>
                
                {edu.score && (
                   <p className="text-xs text-primary font-mono mb-3">{edu.score}</p>
                )}

                <p className="text-sm text-muted-foreground leading-relaxed">
                  {edu.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};