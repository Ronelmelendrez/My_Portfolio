import { FiArrowUpRight } from 'react-icons/fi';
import Reveal from '../common/Reveal';
import Container from '../common/Container';
import SectionTitle from '../common/SectionTitle';
import { libraryCategories } from '@/data/library';

export default function DeveloperLibrary() {
  return (
    <section id="library" className="py-20 md:py-[120px]">
      <Container>
        <Reveal>
          <SectionTitle
            eyebrow="LIBRARY"
            title="The library behind the code."
            subtitle="Docs I trust, books that changed how I build, and courses I keep coming back to."
          />
        </Reveal>

        <div className="mt-14 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {libraryCategories.map(({ label, note, icon: Icon, items }, i) => (
            <Reveal key={label} delay={(i % 3) * 0.08} className="h-full">
              <article className="lib-card flex h-full flex-col">
                <header className="flex items-center justify-between gap-3 border-b border-border px-6 py-4">
                  <span className="flex min-w-0 items-center gap-3">
                    <span className="lib-icon-tile" aria-hidden>
                      <Icon size={16} />
                    </span>
                    <span className="font-display truncate text-[15px] font-semibold tracking-tight">
                      {label}
                    </span>
                  </span>
                  <span className="skill-count" aria-label={`${items.length} entries`}>
                    {items.length}
                  </span>
                </header>

                <div className="flex-1">
                  {items.map((item, j) => (
                    <a
                      key={item.title}
                      href={item.url}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={`${item.title} (opens in a new tab)`}
                      className={`group block px-6 py-4 transition-colors hover:bg-[rgb(var(--blue-rgb)/0.05)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-accent ${
                        j > 0 ? 'border-t border-border' : ''
                      }`}
                    >
                      <div className="flex items-center justify-between gap-3">
                        <span className="min-w-0 break-words font-display text-[14.5px] font-semibold transition-colors group-hover:text-cyan">
                          {item.title}
                        </span>
                        <FiArrowUpRight
                          size={14}
                          className="shrink-0 text-dim transition-all group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-cyan"
                          aria-hidden
                        />
                      </div>
                      <p className="text-dim mt-1 break-words text-[13px] leading-relaxed">
                        {item.desc}
                      </p>
                    </a>
                  ))}
                </div>

                <footer className="border-t border-border px-6 py-3.5 font-mono text-[12px] text-dim">
                  <span>
                    <span className="text-success">✓</span> {note}
                  </span>
                </footer>
              </article>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
