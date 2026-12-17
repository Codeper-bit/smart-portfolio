import ProjectImage from "./ProjectImage";

function ProjectCard({ project }) {
  const {
    title,
    image,
    description,
    technologies = [],
    github,
    demo,
  } = project;

  return (
    <article className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden hover:border-slate-700 transition duration-300 flex flex-col group h-full">
      {/* Image */}
      <div className="relative overflow-hidden h-48 sm:h-52 bg-slate-800">
        <ProjectImage
          title={title}
          image={image}
          demo={demo}
          github={github}
          className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
          fallback={
            <div className="w-full h-full flex items-center justify-center text-slate-600 text-sm">
              No preview
            </div>
          }
        />
      </div>

      {/* Content */}
      <div className="p-5 sm:p-6 flex flex-col flex-grow space-y-3">
        <h3 className="text-lg sm:text-xl font-bold text-white group-hover:text-indigo-400 transition-colors">
          {title}
        </h3>

        <p className="text-slate-400 text-sm leading-relaxed flex-grow">
          {description}
        </p>

        {/* Tech badges */}
        {technologies.length > 0 && (
          <div className="flex flex-wrap gap-2 pt-1">
            {technologies.map((tech, index) => (
              <span
                key={index}
                className="px-2.5 py-1 bg-slate-800/80 border border-slate-700/60 text-indigo-300 text-xs rounded-md font-medium"
              >
                {tech}
              </span>
            ))}
          </div>
        )}

        {/* Links */}
        {(github || demo) && (
          <div className="flex items-center gap-4 pt-3 border-t border-slate-800/80 mt-auto">
            {github && (
              <a
                href={github}
                target="_blank"
                rel="noreferrer"
                className="text-xs font-semibold text-slate-300 hover:text-white transition"
              >
                GitHub Code
              </a>
            )}
            {demo && (
              <a
                href={demo}
                target="_blank"
                rel="noreferrer"
                className="text-xs font-semibold text-indigo-400 hover:text-indigo-300 transition ml-auto"
              >
                Live Demo →
              </a>
            )}
          </div>
        )}
      </div>
    </article>
  );
}

export default ProjectCard;
