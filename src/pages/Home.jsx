import React from "react";
import { Link } from "react-router-dom";
import ProjectImage from "../components/ProjectImage";
import roots from "../assets/roots.JPG";
import ai_resume_analyser from "../assets/ai_resume_analyser.JPG";

function Home() {
  const featured = [
    { title: "Roots", description: "A storytelling and language-preservation project with audio transcription and translation workflows.", href: "https://github.com/Codeper-bit/roots", demo: "https://roots-one-eta.vercel.app/", image: roots, label: "GitHub" },
    { title: "AI Resume Analyzer", description: "A project exploring how an existing AI API can help review resume content against a job description.", href: "https://github.com/Codeper-bit/final-product-of-the-ai-resume-analyser", image: ai_resume_analyser, label: "GitHub" },
    { title: "AI Portfolio Assistant", description: "A chatbot project that uses an AI API to answer questions about portfolio information.", href: "https://github.com/Codeper-bit/ai-portfolio-assistant", label: "GitHub" },
  ];

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-sans">
      <section className="relative flex flex-col justify-center items-center text-center w-full min-h-[75vh] px-4 sm:px-6 py-12 sm:py-16 bg-gradient-to-b from-slate-900 to-slate-950 border-b border-slate-800">
        <div className="max-w-4xl mx-auto space-y-5 sm:space-y-6">
          <span className="inline-block px-3 sm:px-4 py-1.5 rounded-full text-xs sm:text-sm font-medium bg-indigo-500/10 text-indigo-400 border border-indigo-500/20">Open to entry-level and Internship opportunities</span>
          <h1 className="text-3xl sm:text-5xl md:text-6xl font-extrabold tracking-tight leading-tight">Hi, I&apos;m <span className="text-yellow-500">Daniel</span></h1>
          <h2 className="text-lg sm:text-xl md:text-2xl font-semibold text-slate-300">Software Engineer</h2>
          <p className="text-sm sm:text-base md:text-lg text-slate-400 max-w-2xl mx-auto leading-relaxed px-2">I build web projects with Python, JavaScript, and React, and I&apos;m developing my backend skills with FastAPI. I enjoy learning how software works and turning ideas into practical applications.</p>
          <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-4 pt-2 sm:pt-4">
            <Link to="/projects" className="px-5 sm:px-6 py-2.5 sm:py-3 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white text-sm sm:text-base font-medium transition">View My Projects</Link>
            <Link to="/contact" className="px-5 sm:px-6 py-2.5 sm:py-3 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 text-sm sm:text-base font-medium border border-slate-700 transition">Get in Touch</Link>
          </div>
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-12 sm:py-16">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-8 sm:mb-10">
          <div><h2 className="text-2xl sm:text-3xl font-bold text-white">Selected Projects</h2><p className="text-slate-400 text-sm mt-1">Things I&apos;ve been building and learning from</p></div>
          <Link to="/projects" className="text-indigo-400 hover:text-indigo-300 font-medium text-sm">View All Projects →</Link>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {featured.map((project) => (
            <article key={project.title} className="bg-slate-900 rounded-xl border border-slate-800 overflow-hidden flex flex-col">
              <div className="h-44 sm:h-48 bg-slate-800 overflow-hidden"><ProjectImage title={project.title} image={project.image} demo={project.demo} github={project.href} className="w-full h-full object-cover object-top" fallback={<div className="w-full h-full bg-gradient-to-br from-indigo-950 to-slate-800 flex items-center justify-center"><span className="text-4xl">{project.title === "Roots" ? "🌱" : "💻"}</span></div>} /></div>
              <div className="p-5 sm:p-6 flex flex-col flex-grow"><h3 className="text-lg sm:text-xl font-bold text-white mb-2">{project.title}</h3><p className="text-slate-400 text-sm mb-4 flex-grow">{project.description}</p><a href={project.href} target="_blank" rel="noreferrer" className="text-indigo-400 hover:text-indigo-300 text-sm font-semibold">View on GitHub →</a></div>
            </article>
          ))}
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-12 sm:py-16 border-t border-slate-800/80">
        <h2 className="text-2xl sm:text-3xl font-bold text-white mb-6 sm:mb-8 text-center">Technologies I&apos;m Working With</h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4">
          {["Python", "JavaScript", "React", "FastAPI", "PostgreSQL", "Git", "GitHub", "Tailwind CSS"].map((skill) => <div key={skill} className="p-3 sm:p-4 rounded-xl bg-slate-900 border border-slate-800 text-center text-slate-200 text-sm sm:text-base font-medium">{skill}</div>)}
        </div>
      </section>

      <section id="contact" className="max-w-6xl mx-auto px-4 sm:px-6 py-14 sm:py-20 border-t border-slate-800/80 text-center">
        <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-white mb-3 sm:mb-4">Let&apos;s Connect</h2>
        <p className="text-slate-400 max-w-lg mx-auto mb-6 sm:mb-8 text-sm sm:text-base">I&apos;m open to entry-level in software opportunities, internships, and opportunities to learn and contribute.</p>
        <Link to="/contact" className="inline-block px-6 sm:px-8 py-3 sm:py-3.5 bg-indigo-600 hover:bg-indigo-500 text-white font-semibold rounded-xl transition text-sm sm:text-base">Contact Me</Link>
      </section>
    </div>
  );
}

export default Home;
