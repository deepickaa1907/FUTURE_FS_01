import { skillGroups } from '../data/portfolioData';

export default function Skills() {
  return (
    <section id="skills" className="border-t border-zinc-800/80 py-20">
      <div className="mx-auto max-w-5xl px-6">
        <div className="mb-12">
          <h2 className="text-2xl font-bold tracking-tight text-white sm:text-3xl">Technical Stack</h2>
          <p className="mt-2 text-sm text-zinc-400">
            Technologies and languages I use to build and ship software.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {skillGroups.map((group) => (
            <div
              key={group.title}
              className="rounded-xl border border-zinc-800/90 bg-[#0b0c0f] p-6"
            >
              <h3 className="font-mono text-sm font-semibold text-emerald-400">{group.title}</h3>
              <ul className="mt-4 flex flex-wrap gap-2">
                {group.skills.map((skill) => (
                  <li
                    key={skill}
                    className="rounded-md border border-zinc-800 bg-zinc-900/70 px-3 py-1.5 text-sm text-zinc-200"
                  >
                    {skill}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}