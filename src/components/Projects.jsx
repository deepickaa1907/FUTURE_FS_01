import { ExternalLink, Github } from 'lucide-react';
import { projects } from '../data/portfolioData';

export default function Projects() {
  return (
    <section id="projects" className="border-t border-zinc-800/80 py-20">
      <div className="mx-auto max-w-5xl px-6">
        <div className="mb-12">
          <h2 className="text-2xl font-bold tracking-tight text-white sm:text-3xl">Selected Work</h2>
          <p className="mt-2 text-sm text-zinc-400">
            Full-stack applications, security tools, and software engineering builds.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((project) => (
            <article
              key={project.title}
              className="flex flex-col justify-between rounded-xl border border-zinc-800/90 bg-[#0b0c0f] p-6 transition hover:border-zinc-700"
            >
              <div>
                <span className="font-mono text-xs text-emerald-400">{project.category}</span>
                <h3 className="mt-2 text-lg font-semibold text-white">{project.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-zinc-400">{project.description}</p>
              </div>

              <div className="mt-6">
                <div className="flex flex-wrap gap-2">
                  {project.tech.map((item) => (
                    <span
                      key={item}
                      className="rounded bg-zinc-900 px-2.5 py-1 font-mono text-xs text-zinc-300 border border-zinc-800"
                    >
                      {item}
                    </span>
                  ))}
                </div>

                <div className="mt-5 flex items-center gap-4 border-t border-zinc-800/80 pt-4 text-sm">
                  {project.github && (
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 text-zinc-400 transition hover:text-white"
                    >
                      <Github className="h-4 w-4" />
                      Source
                    </a>
                  )}
                  {project.live && (
                    <a
                      href={project.live}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 text-emerald-400 transition hover:text-emerald-300"
                    >
                      <ExternalLink className="h-4 w-4" />
                      Live Demo
                    </a>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}