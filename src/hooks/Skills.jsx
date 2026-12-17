import React from "react";

function Skills() {
  const skillCategories = [
    { title: "Programming Languages", icon: "💻", skills: ["Python (Intermediate)", "JavaScript (Intermediate)", "SQL", "HTML", "CSS"] },
    { title: "Backend Development", icon: "⚙️", skills: ["FastAPI (Learning and building projects)", "REST APIs", "asyncpg", "Pydantic"] },
    { title: "Frontend Development", icon: "🎨", skills: ["React", "Tailwind CSS"] },
    { title: "Databases & Storage", icon: "🗄️", skills: ["PostgreSQL", "Supabase"] },
    { title: "AI Integration", icon: "🤖", skills: ["Existing AI APIs", "API integration"] },
    { title: "Tools & Deployment", icon: "🛠️", skills: ["Git", "GitHub", "Vercel", "Render"] },
  ];

  return (
    <section id="skills" className="w-full bg-slate-950 py-14 sm:py-16 px-4 sm:px-6 border-t border-slate-800">
      <div className="max-w-6xl mx-auto space-y-8 sm:space-y-10">
        <div className="text-center space-y-3">
          <span className="text-indigo-400 font-medium text-xs sm:text-sm tracking-widest uppercase">My Tech Stack</span>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-white">Skills & Technologies</h2>
          <p className="text-slate-400 max-w-xl mx-auto text-sm sm:text-base px-2">Tools and technologies I&apos;ve used while learning and building software projects.</p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
          {skillCategories.map((category) => (
            <div key={category.title} className="bg-slate-900 border border-slate-800 rounded-2xl p-5 sm:p-6 hover:border-indigo-500/50 transition-all duration-300 shadow-lg group">
              <div className="flex items-center gap-3 mb-4 sm:mb-5">
                <span className="text-xl sm:text-2xl p-2 sm:p-2.5 bg-slate-800 rounded-xl group-hover:scale-110 transition-transform duration-200">{category.icon}</span>
                <h3 className="text-base sm:text-lg font-bold text-slate-100">{category.title}</h3>
              </div>
              <div className="flex flex-wrap gap-2">
                {category.skills.map((skill) => <span key={skill} className="px-2.5 sm:px-3 py-1 sm:py-1.5 bg-slate-800/80 text-slate-300 border border-slate-700/60 rounded-lg text-xs font-medium">{skill}</span>)}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Skills;
