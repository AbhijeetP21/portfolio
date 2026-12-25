import { skillGroups, type SkillTier } from '@/data/skills';
import { SectionHeading } from './ui/SectionHeading';

const tierDots: Record<SkillTier, string> = {
  daily: '●●●',
  comfortable: '●●○',
  familiar: '●○○',
};

export function SkillsMatrix() {
  return (
    <section id="skills" className="py-20 border-t border-zinc-200 dark:border-zinc-800/80">
      <div className="container mx-auto px-6 max-w-5xl">
        <SectionHeading
          title="Technical skills"
        />

        <div className="grid md:grid-cols-3 gap-10">
          {skillGroups.map((group) => (
            <div key={group.title}>
              <h3 className="font-mono text-sm uppercase tracking-[0.15em] text-zinc-600 dark:text-zinc-400 mb-5">
                {group.title}
              </h3>
              <ul>
                {group.items.map((item) => (
                  <li
                    key={item.name}
                    className="flex items-center justify-between gap-4 py-2.5 border-t border-zinc-200 dark:border-zinc-800 last:border-b text-sm"
                  >
                    <span className="text-zinc-700 dark:text-zinc-300">{item.name}</span>
                    <span
                      className="font-mono text-sm tracking-[0.2em] text-emerald-700 dark:text-emerald-400 shrink-0"
                      role="img"
                      title={item.tier}
                      aria-label={item.tier}
                    >
                      {tierDots[item.tier]}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <p className="mt-8 font-mono text-sm text-zinc-600 dark:text-zinc-400">
          ●●● use daily &nbsp;·&nbsp; ●●○ comfortable shipping &nbsp;·&nbsp; ●○○ have used
        </p>
      </div>
    </section>
  );
}
