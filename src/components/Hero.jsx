import { ArrowUpRight, Code2, Briefcase, FileText } from 'lucide-react';
import { profile } from '../data/portfolioData';
import WavingCat from './WavingCat';

export default function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div className="pointer-events-none absolute left-1/4 top-1/4 -z-40 h-[350px] w-[350px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#eba0ec]/25 blur-[120px]" />
      <div className="pointer-events-none absolute right-1/4 top-1/3 -z-40 h-[300px] w-[300px] rounded-full bg-[#5c0e98]/15 blur-[100px]" />

      <div className="mx-auto flex max-w-5xl flex-col items-start justify-between gap-10 px-6 pt-20 pb-24 md:flex-row md:items-center md:pt-28 md:pb-32">
        {/* Left: Intro & Actions */}
        <div className="max-w-2xl">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#5c0e98]/35 bg-[#5c0e98]/10 px-3 py-1 text-xs text-[#5c0e98]">
            <span className="h-2 w-2 rounded-full bg-[#5c0e98]"></span>
            Available for Full-Stack Internships &amp; Projects
          </div>

          <h1
            onMouseMove={(e) => {
              const rect = e.currentTarget.getBoundingClientRect();
              e.currentTarget.style.setProperty('--x', `${e.clientX - rect.left}px`);
              e.currentTarget.style.setProperty('--y', `${e.clientY - rect.top}px`);
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.setProperty('--x', '-500px');
              e.currentTarget.style.setProperty('--y', '-500px');
            }}
            className="group relative mt-6 cursor-default text-4xl font-bold tracking-tight sm:text-6xl"
            style={{ '--x': '-500px', '--y': '-500px' }}
          >
            <span className="text-[#6a0920]">Hi, I’m {profile.name}.</span>
            <span className="mt-2 block text-[#6a0920]/80">{profile.role}.</span>

            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 select-none opacity-0 transition-opacity duration-300 group-hover:opacity-100"
              style={{
                background:
                  'radial-gradient(160px circle at var(--x) var(--y), #eba0ec 0%, rgba(235, 160, 236, 0.7) 40%, rgba(92, 14, 152, 0.25) 70%, transparent 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
              }}
            >
              <span className="block">Hi, I’m {profile.name}.</span>
              <span className="mt-2 block">{profile.role}.</span>
            </span>
          </h1>

          <p className="mt-6 max-w-2xl text-base leading-relaxed text-[#6a0920]/85 sm:text-lg">
            {profile.tagline}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <a
              href="#projects"
              className="inline-flex items-center gap-2 rounded-md border border-[#5c0e98] bg-[#5c0e98] px-5 py-2.5 text-sm font-semibold text-white transition hover:border-[#eba0ec] hover:bg-[#eba0ec] hover:text-[#6a0920]"
            >
              View Projects
              <ArrowUpRight className="h-4 w-4" />
            </a>

            <a
              href={profile.resumeUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-md border border-[#5c0e98] bg-[#5c0e98]/10 px-5 py-2.5 text-sm font-medium text-[#5c0e98] transition hover:border-[#eba0ec] hover:bg-[#eba0ec]/25 hover:text-[#6a0920]"
            >
              <FileText className="h-4 w-4" />
              Download CV
            </a>

            <div className="flex items-center gap-3">
              <a
                href={profile.github}
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub"
                className="inline-flex items-center gap-2 rounded-md border border-[#5c0e98]/45 bg-[#5c0e98]/10 px-3 py-2 text-sm text-[#5c0e98] transition hover:border-[#eba0ec] hover:bg-[#eba0ec]/25 hover:text-[#6a0920]"
              >
                <Code2 className="h-4 w-4" />
                GitHub
              </a>
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn"
                className="inline-flex items-center gap-2 rounded-md border border-[#5c0e98]/45 bg-[#5c0e98]/10 px-3 py-2 text-sm text-[#5c0e98] transition hover:border-[#eba0ec] hover:bg-[#eba0ec]/25 hover:text-[#6a0920]"
              >
                <Briefcase className="h-4 w-4" />
                LinkedIn
              </a>
            </div>
          </div>
        </div>

        {/* Right: Cat Animation */}
        <div className="self-center md:self-auto">
          <WavingCat />
        </div>
      </div>
    </section>
  );
}