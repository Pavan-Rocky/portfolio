import React from 'react';
import p_logo from "../assets/images/p_logo.jpeg";
import udemy from "../assets/images/udemy.png"
// NOTE: Update these paths to point to your actual image files in your 'public' or 'assets' folder.
// Example: "/assets/hackerrank-logo.png" or an external URL.
const certifications = [
  {
    id: 1,
    title: "Java (Basic)",
    issuer: "HackerRank",
    date: "Aug 2024",
    credentialId: "OE568F42A327",
    credentialUrl: "https://www.hackerrank.com/certificates/82ea677cf1e7",
    logo: "https://upload.wikimedia.org/wikipedia/commons/4/40/HackerRank_Icon-1000px.png", 
    skills: ["Core Java", "OOP", "Collections"],
  },
  {
    id: 2,
    title: "Java Full Stack Development",
    issuer: "Pentagon Space",
    date: "Nov 2024",
    credentialId: "P_JFS-2024-PS1694",
    credentialUrl: "https://drive.google.com/file/d/19if3FE4Yi7fwzO0_UcOlQ7q1CdULKhKI/view?usp=sharing",
    logo: p_logo, 
    skills: ["Spring Boot", "REST APIs", "React.js", "MySQL"],
  },
  {
    id: 3,
    title: "SQL (Intermediate)",
    issuer: "HackerRank",
    date: "Sep 2024",
    credentialId: "OE568F42A327",
    credentialUrl: "https://www.hackerrank.com/certificates/0e568f42a327",
    logo: "https://upload.wikimedia.org/wikipedia/commons/4/40/HackerRank_Icon-1000px.png", 
    skills: ["Joins", "Indexes", "Query Optimization"],
  },
  {
    id: 4,
    title: " Modern Front-End Web Development",
    issuer: "Udemy",
    date: "Sep 2023",
    credentialId: "UC-9b82d695-13e7-454c-aa73-707bcb832e3f",
    credentialUrl: "https://www.udemy.com/certificate/UC-9b82d695-13e7-454c-aa73-707bcb832e3f/",
    logo: udemy, 
    skills: ["Javascript", "React js", "HTML & CSS"],
  },
];

export const CertificationSection = () => {
  return (
    <section id="certifications" className="py-24 px-4 relative bg-secondary/30">
      <div className="container mx-auto max-w-5xl">
        {/* Title */}
        <h2 className="text-3xl md:text-4xl font-bold mb-4 text-center">
          Certifications <span className="text-primary">& Achievements</span>
        </h2>
        
        <p className="text-center text-muted-foreground mb-12 max-w-2xl mx-auto">
          Here are some of my verified certifications that validate my skills in Java,
          backend development, and related technologies.
        </p>

        {/* Grid for Certification Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {certifications.map((cert) => (
            <div
              key={cert.id}
              // LAYOUT CHANGE: Added 'flex' to align image and text side-by-side
              // 'flex-col' for mobile, 'sm:flex-row' for tablet/desktop
              className="bg-card border border-border rounded-lg p-6 card-hover transition-shadow duration-300 hover:shadow-lg flex flex-col sm:flex-row gap-6 items-center sm:items-start text-center sm:text-left"
            >
              {/* --- IMAGE CONTAINER --- */}
              {/* Added flex-shrink-0 to prevent image from squishing */}
              <div className="flex-shrink-0">
                <div className="w-[100px] h-[100px] bg-white rounded-md p-2 flex items-center justify-center border border-border/50 shadow-sm">
                  <img 
                    src={cert.logo} 
                    alt={`${cert.issuer} logo`} 
                    // 'object-contain' ensures the whole logo is visible without distortion
                    className="w-full h-full object-contain"
                  />
                </div>
              </div>

              {/* --- TEXT CONTENT --- */}
              <div className="flex-grow">
                <h3 className="text-xl font-semibold mb-1">{cert.title}</h3>
                
                <p className="text-sm text-muted-foreground mb-2">
                  {cert.issuer} &middot; {cert.date}
                </p>

                {cert.credentialId && (
                  <p className="text-xs text-muted-foreground mb-3">
                    Credential ID: <span className="font-mono">{cert.credentialId}</span>
                  </p>
                )}

                {cert.skills && cert.skills.length > 0 && (
                  // 'justify-center sm:justify-start' keeps tags aligned with the text
                  <div className="flex flex-wrap gap-2 mb-4 justify-center sm:justify-start">
                    {cert.skills.map((skill) => (
                      <span
                        key={skill}
                        className="px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-medium"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                )}

                {cert.credentialUrl && (
                  <a
                    href={cert.credentialUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="text-primary text-sm font-medium hover:underline inline-flex items-center"
                  >
                    View credential
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 ml-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                    </svg>
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};