import { ArrowUpRight, Code2, Briefcase, FileText } from 'lucide-react';
import { profile } from '../data/portfolioData';

export default function Hero() {
  return (
    <section className="mx-auto max-w-5xl px-6 pt-20 pb-24 md:pt-28 md:pb-32">
      <div className="inline-flex items-center gap-2 rounded-full border border-zinc-800 bg-zinc-900/60 px-3 py-1 text-xs text-zinc-400">
        <span className="h-2 w-2 rounded-full bg-emerald-400"></span>
        Available for Full-Stack Internships & Projects
      </div>

      <h1 className="mt-6 text-4xl font-bold tracking-tight text-white sm:text-6xl">
        Hi, I’m {profile.name}.
        <span className="mt-2 block text-zinc-400">{profile.role}.</span>
      </h1>

      <p className="mt-6 max-w-2xl text-base leading-relaxed text-zinc-400 sm:text-lg">
        {profile.tagline}
      </p>

      <div className="mt-8 flex flex-wrap items-center gap-4">
        <a
          href="#projects"
          className="inline-flex items-center gap-2 rounded-md bg-emerald-500 px-5 py-2.5 text-sm font-semibold text-zinc-950 transition hover:bg-emerald-400"
        >
          View Projects
          <ArrowUpRight className="h-4 w-4" />
        </a>

        <a
          href={profile.resumeUrl}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-2 rounded-md border border-zinc-800 bg-zinc-900/80 px-5 py-2.5 text-sm font-medium text-zinc-200 transition hover:border-zinc-700 hover:bg-zinc-800"
        >
          <FileText className="h-4 w-4 text-zinc-400" />
          Download CV
        </a>

        <div className="ml-auto flex items-center gap-3 sm:ml-2">
          <a
            href={profile.Code2}
            target="_blank"
            rel="noreferrer"
            aria-label="Code2"
            className="rounded-md border border-zinc-800 p-2.5 text-zinc-400 transition hover:border-zinc-700 hover:text-white"
          >
            <Code2 className="h-4 w-4" />
          </a>
          <a
            href={profile.Briefcase}
            target="_blank"
            rel="noreferrer"
            aria-label="Briefcase"
            className="rounded-md border border-zinc-800 p-2.5 text-zinc-400 transition hover:border-zinc-700 hover:text-white"
          >
            <Briefcase className="h-4 w-4" />
          </a>
        </div>
      </div>
    </section>
  );
}