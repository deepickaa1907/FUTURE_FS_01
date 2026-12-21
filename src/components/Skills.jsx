import { skillGroups } from '../data/portfolioData';

export default function Skills() {
  return (
    <section id="skills" className="border-t border-white py-20">       <div className="mx-auto max-w-5xl px-6">
        <h2 className="text-2xl font-bold tracking-tight text-[#6a0920] sm:text-3xl">
          Technical Stack
        </h2>
        <p className="mt-2 text-sm text-[#6a0920]/80">
          Languages, frameworks, and tools I work with.
        </p>

        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {skillGroups.map((group) => (
            <div
              key={group.title}
              className="rounded-xl border border-[#5c0e98]/35 bg-[#e2b8bf]/80 p-5 transition hover:border-[#eba0ec]"
            >
              <h3 className="text-base font-semibold text-[#6a0920]">
                {group.title}
              </h3>
              <div className="mt-4 flex flex-wrap gap-2">
                {group.skills.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-md border border-[#5c0e98]/40 bg-[#5c0e98]/10 px-2.5 py-1 text-xs font-medium text-[#5c0e98] transition hover:border-[#eba0ec] hover:bg-[#eba0ec] hover:text-[#6a0920]"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}