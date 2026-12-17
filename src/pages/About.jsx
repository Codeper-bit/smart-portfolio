import React from "react";

function About() {
  return (
    <section id="about" className="w-full bg-slate-950 py-14 sm:py-20 px-4 sm:px-6 border-t border-slate-800">
      <div className="max-w-5xl mx-auto space-y-12 sm:space-y-16">
        <div className="text-center space-y-3">
          <span className="text-indigo-400 font-medium text-xs sm:text-sm tracking-widest uppercase">Get To Know Me</span>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-white">About Me</h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-10 items-start">
          <div className="lg:col-span-7 space-y-4 sm:space-y-5 text-slate-300 leading-relaxed text-sm sm:text-base md:text-lg">
            <h3 className="text-xl sm:text-2xl font-bold text-white">Hi, I&apos;m <span className="text-indigo-400">Daniel</span>.</h3>
            <p>
              I&apos;m a Software Engineer, currently building my skills
              in software development. I enjoy turning ideas into useful
              applications and learning how the systems behind them work.
            </p>
            <p>
              I work with Python and JavaScript, build user interfaces with React, and am learning to
              develop backend applications and APIs with FastAPI. I have also integrated existing AI
              APIs into projects, including tools that explore practical ways to use AI in web applications.
            </p>
            <p>
              I&apos;m particularly interested in backend development, databases, and understanding the
              fundamentals behind reliable software. I&apos;m looking for entry-level opportunities where
              I can contribute, learn from other developers, and keep improving through real work.
            </p>
          </div>

          <div className="lg:col-span-5 bg-slate-900 border border-slate-800 rounded-2xl p-5 sm:p-6 md:p-8 space-y-5 sm:space-y-6">
            <h4 className="text-lg font-bold text-white border-b border-slate-800 pb-3">Quick Highlights</h4>
            <div className="space-y-3 sm:space-y-4 text-sm">
              <div className="flex justify-between items-center py-2 border-b border-slate-800/60 gap-2"><span className="text-slate-400">Education:</span><span className="text-slate-100 font-semibold text-right">200-Level, FUTA</span></div>
              <div className="flex justify-between items-center py-2 border-b border-slate-800/60 gap-2"><span className="text-slate-400">Main Interest:</span><span className="text-indigo-400 font-semibold text-right">Software Development</span></div>
              <div className="flex justify-between items-center py-2 border-b border-slate-800/60 gap-2"><span className="text-slate-400">Languages:</span><span className="text-slate-100 font-semibold text-right">Python, JavaScript</span></div>
              <div className="flex justify-between items-center py-2 gap-2"><span className="text-slate-400">Looking For:</span><span className="text-emerald-400 font-semibold text-right">Entry-Level Roles</span></div>
            </div>
          </div>
        </div>

        <div className="space-y-6 sm:space-y-8 pt-2 sm:pt-6">
          <h3 className="text-xl sm:text-2xl font-bold text-white text-center sm:text-left">Education</h3>
          <div className="border-l-2 border-slate-800 ml-3 sm:ml-6">
            <div className="relative pl-5 sm:pl-8">
              <span className="absolute -left-[9px] top-1.5 w-4 h-4 rounded-full bg-indigo-500 border-4 border-slate-950" />
              <div className="bg-slate-900 border border-slate-800 rounded-xl p-4 sm:p-5">
                <h4 className="text-base sm:text-lg font-bold text-white">Software Engineer <span className="text-indigo-400">@ Federal University of Technology, Akure</span></h4>
                <p className="text-slate-400 text-sm leading-relaxed mt-2">Undergraduate student</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;
