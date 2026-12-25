import { publications, patents, awards } from '@/data/patents';
import { SectionHeading } from './ui/SectionHeading';
import { Icon } from './ui/Icon';

export function Research() {
  return (
    <section id="research" className="py-20 border-t border-zinc-200 dark:border-zinc-800/80">
      <div id="patents" className="scroll-mt-24 container mx-auto px-6 max-w-5xl">
        <SectionHeading
          title="Publications & patents"
          description="Two IEEE publications and three patent applications from my undergraduate research in applied AI and security."
        />

        <div className="grid md:grid-cols-2 gap-12">
          {/* Publications */}
          <div>
            <h3 className="font-mono text-sm uppercase tracking-[0.15em] text-zinc-600 dark:text-zinc-400 mb-5">
              IEEE Publications
            </h3>
            <ol className="space-y-px">
              {publications.map((pub, idx) => (
                <li key={pub.title}>
                  <a
                    href={pub.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="interactive-row group flex gap-4 py-4 border-t border-zinc-200 dark:border-zinc-800 last:border-b"
                  >
                    <span className="font-mono text-sm text-zinc-600 dark:text-zinc-400 pt-1 shrink-0">
                      [{idx + 1}]
                    </span>
                    <span className="flex-1">
                      <span className="block font-medium text-zinc-950 dark:text-zinc-50 group-hover:text-emerald-700 dark:group-hover:text-emerald-400 transition-colors">
                        {pub.title}
                      </span>
                      <span className="block font-mono text-sm text-zinc-600 dark:text-zinc-400 mt-1.5">
                        {pub.venue} · {pub.year}
                      </span>
                    </span>
                    <span className="text-zinc-400 dark:text-zinc-600 group-hover:text-emerald-700 dark:group-hover:text-emerald-400 transition-colors pt-1">
                      <Icon name="arrow-up-right" size={14} />
                    </span>
                  </a>
                </li>
              ))}
            </ol>
            <a
              href="https://scholar.google.com/citations?user=1aG6rS8AAAAJ&hl=en"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 mt-6 font-mono text-sm text-zinc-600 dark:text-zinc-400 hover:text-emerald-700 dark:hover:text-emerald-400 transition-colors"
            >
              <Icon name="scholar" size={13} />
              Google Scholar Profile
              <Icon name="arrow-up-right" size={11} />
            </a>
          </div>

          {/* Patents */}
          <div>
            <h3 className="font-mono text-sm uppercase tracking-[0.15em] text-zinc-600 dark:text-zinc-400 mb-5">
              Patents filed · IP India
            </h3>
            <ol className="space-y-px">
              {patents.map((patent, idx) => (
                <li
                  key={patent.title}
                  className="flex gap-4 py-4 border-t border-zinc-200 dark:border-zinc-800 last:border-b"
                >
                  <span className="font-mono text-sm text-zinc-600 dark:text-zinc-400 pt-1 shrink-0">
                    [{idx + 1}]
                  </span>
                  <span className="flex-1">
                    <span className="block font-medium text-zinc-950 dark:text-zinc-50">{patent.title}</span>
                    <span className="block font-mono text-sm text-zinc-600 dark:text-zinc-400 mt-1.5">
                      Ref: {patent.reference}
                    </span>
                  </span>
                </li>
              ))}
            </ol>
          </div>
        </div>

        {/* Awards — compact */}
        <div className="mt-14">
          <h3 className="font-mono text-sm uppercase tracking-[0.15em] text-zinc-600 dark:text-zinc-400 mb-5">
            Honors
          </h3>
          <div className="grid sm:grid-cols-2 gap-x-10 gap-y-3">
            {awards.map((award) => (
              <div key={award.title} className="flex gap-3 text-sm">
                <span className="text-zinc-600 dark:text-zinc-400 mt-0.5 shrink-0">
                  <Icon name="award" size={14} />
                </span>
                <p className="text-zinc-700 dark:text-zinc-300">
                  {award.title}
                  <span className="text-zinc-600 dark:text-zinc-400"> — {award.organization}</span>
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
