import React from "react";
import roots from "../assets/roots.JPG";
import smart_portfolio from "../assets/smart_portfolio.JPG";
import ai_resume_analyser from "../assets/ai_resume_analyser.JPG";
import ProjectCard from "../components/ProjectCard";

function Projects() {
  const projectsList = [
    {
      id: "roots",
      title: "Roots",
      image: roots,
      description: "A storytelling project focused on helping people preserve stories and language. It supports audio uploads, transcription, translation, and storyteller review so the storyteller remains in control of the final content.",
      technologies: ["Python", "FastAPI", "React", "PostgreSQL", "Supabase", "Groq API"],
      github: "https://github.com/Codeper-bit/roots",
      demo: "https://roots-one-eta.vercel.app/",
    },

    {
      id: "smart-portfolio",
      title: "Smart Portfolio",
      image: smart_portfolio,
      description: "A personal portfolio project built to present my background, skills, and software projects in one place.",
      technologies: ["React", "JavaScript", "Tailwind CSS"],
      github: "https://github.com/Codeper-bit/smart-portfolio",
    },

    {
      id: "resume-analyzer",
      title: "AI Resume Analyzer",
      image: ai_resume_analyser,
      description: "A web application that uses an AI API to help analyze resume content and compare it with a target job description.",
      technologies: ["Python", "FastAPI", "React", "Tailwind CSS", "AI API integration"],
      github: "https://github.com/Codeper-bit/final-product-of-the-ai-resume-analyser",
      demo: "https://airesumeanalyser-psi.vercel.app/",
    },

  ];

  return (
    <section id="projects" className="w-full bg-slate-950 py-14 sm:py-20 px-4 sm:px-6 border-t border-slate-800">
      <div className="max-w-6xl mx-auto space-y-10 sm:space-y-12">
        <div className="text-center space-y-3">
          <span className="text-indigo-400 font-medium text-xs sm:text-sm tracking-widest uppercase">Portfolio Showcase</span>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-white">Projects I&apos;ve Built</h2>
          <p className="text-slate-400 max-w-xl mx-auto text-sm sm:text-base px-2">A selection of projects where I&apos;ve been learning, experimenting, and applying software development concepts.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
          {projectsList.map((project) => <ProjectCard key={project.id} project={project} />)}
        </div>
      </div>
    </section>
  );
}

export default Projects;
