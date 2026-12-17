import { useRef, useState } from 'react';
import type { IconType } from 'react-icons';
import { AnimatePresence, motion } from 'framer-motion';
import {
  SiReact,
  SiNextdotjs,
  SiTypescript,
  SiTailwindcss,
  SiVuedotjs,
  SiHtml5,
  SiCss,
  SiJavascript,
  SiNodedotjs,
  SiExpress,
  SiGraphql,
  SiPython,
  SiExpo,
  SiFlutter,
  SiPostgresql,
  SiSupabase,
  SiRedis,
  SiPrisma,
  SiMysql,
  SiDocker,
  SiVercel,
  SiRender,
  SiGit,
  SiFigma,
  SiPostman,
  SiGithubactions,
} from 'react-icons/si';
import { FaAws } from 'react-icons/fa';
import {
  FiLayout,
  FiServer,
  FiSmartphone,
  FiDatabase,
  FiCloud,
  FiTool,
  FiLayers,
  FiCode,
} from 'react-icons/fi';
import Reveal from '../common/Reveal';
import Container from '../common/Container';
import SectionTitle from '../common/SectionTitle';
import { skillLayers, type SkillLayer } from '@/data/skills';

/** Brand icon per skill name (data file keeps plain strings). */
const SKILL_ICONS: Record<string, IconType> = {
  React: SiReact,
  'Next.js': SiNextdotjs,
  TypeScript: SiTypescript,
  'Tailwind CSS': SiTailwindcss,
  'Vue.js': SiVuedotjs,
  HTML: SiHtml5,
  CSS: SiCss,
  JavaScript: SiJavascript,
  'Node.js': SiNodedotjs,
  Express: SiExpress,
  GraphQL: SiGraphql,
  'REST APIs': FiLayers,
  Python: SiPython,
  'React Native': SiReact,
  Expo: SiExpo,
  'Flutter (basic)': SiFlutter,
  PostgreSQL: SiPostgresql,
  Supabase: SiSupabase,
  Redis: SiRedis,
  Prisma: SiPrisma,
  MySQL: SiMysql,
  AWS: FaAws,
  Docker: SiDocker,
  'CI/CD': SiGithubactions,
  Vercel: SiVercel,
  Render: SiRender,
  Git: SiGit,
  Figma: SiFigma,
  Postman: SiPostman,
};

const skillIcon = (name: string): IconType => SKILL_ICONS[name] ?? FiCode;

/** Official brand color per technology. Black/white brands use the theme text color so they stay visible in both themes. */
const SKILL_COLORS: Record<string, string> = {
  React: '#61dafb',
  'Next.js': 'var(--text)',
  TypeScript: '#3178c6',
  'Tailwind CSS': '#06b6d4',
  'Vue.js': '#4fc08d',
  HTML: '#e34f26',
  CSS: '#1572b6',
  JavaScript: '#f7df1e',
  'Node.js': '#5fa04e',
  Express: 'var(--text)',
  GraphQL: '#e10098',
  Python: '#3776ab',
  'React Native': '#61dafb',
  Expo: 'var(--text)',
  'Flutter (basic)': '#02569b',
  PostgreSQL: '#336791',
  Supabase: '#3ecf8e',
  Redis: '#d82c20',
  Prisma: 'var(--text)',
  MySQL: '#4479a1',
  AWS: '#ff9900',
  Docker: '#2496ed',
  'CI/CD': '#2088ff',
  Vercel: 'var(--text)',
  Render: 'var(--text)',
  Git: '#f05032',
  Figma: '#f24e1e',
  Postman: '#ff6c37',
};

const skillColor = (name: string): string => SKILL_COLORS[name] ?? 'var(--blue)';

/** Mastery 0–100 per skill, shown as a fill bar on each tile. */
const SKILL_MASTERY: Record<string, number> = {
  // Frontend
  React: 92,
  'Next.js': 88,
  TypeScript: 93,
  'Tailwind CSS': 94,
  'Vue.js': 70,
  HTML: 80,
  CSS: 80,
  JavaScript: 91,
  // Backend
  'Node.js': 86,
  Express: 83,
  GraphQL: 50,
  'REST APIs': 91,
  Python: 74,
  // Mobile
  'React Native': 95,
  Expo: 90,
  'Flutter (basic)': 48,
  // Database
  PostgreSQL: 86,
  Supabase: 94,
  Redis: 70,
  Prisma: 81,
  MySQL: 79,
  // Cloud & DevOps
  AWS: 45,
  Docker: 85,
  'CI/CD': 89,
  Vercel: 91,
  Render: 92,
  // Tools
  Git: 93,
  Figma: 81,
  Postman: 86,
};

const skillMastery = (name: string): number => SKILL_MASTERY[name] ?? 75;

/** Mastery ring geometry (SVG viewBox 56×56, r=24). */
const RING_RADIUS = 24;
const RING_CIRCUMFERENCE = 2 * Math.PI * RING_RADIUS;

/** Category icon, keyed by layer title. */
const LAYER_ICONS: Record<string, IconType> = {
  Frontend: FiLayout,
  Backend: FiServer,
  Mobile: FiSmartphone,
  Database: FiDatabase,
  'Cloud & DevOps': FiCloud,
  Tools: FiTool,
};

const layerIcon = (title: string): IconType => LAYER_ICONS[title] ?? FiCode;

/**
 * Tabbed skills panel: a pill tab bar (Frontend, Backend, …) where only the
 * selected category is shown below. The active pill animates between tabs
 * with a shared layout transition; ←/→ keys move between tabs.
 */
export default function Skills() {
  const [active, setActive] = useState(0);
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const tabsRef = useRef<HTMLDivElement>(null);
  const total = skillLayers.reduce((sum, layer) => sum + layer.items.length, 0);
  const layer: SkillLayer = skillLayers[active];
  const ActiveIcon = layerIcon(layer.title);

  const selectTab = (index: number, focus = false) => {
    const next = (index + skillLayers.length) % skillLayers.length;
    setActive(next);
    if (focus) tabRefs.current[next]?.focus();

    /* On narrow screens the tab bar scrolls horizontally — keep the newly
       selected tab centered in the visible strip. */
    const bar = tabsRef.current;
    const tab = tabRefs.current[next];
    if (bar && tab && bar.scrollWidth > bar.clientWidth) {
      bar.scrollTo({
        left: tab.offsetLeft - (bar.clientWidth - tab.clientWidth) / 2,
        behavior: 'smooth',
      });
    }
  };

  const onTabKeyDown = (event: React.KeyboardEvent, index: number) => {
    if (event.key === 'ArrowRight') {
      event.preventDefault();
      selectTab(index + 1, true);
    } else if (event.key === 'ArrowLeft') {
      event.preventDefault();
      selectTab(index - 1, true);
    }
  };

  return (
    <section id="skills" className="py-20 md:py-[120px]">
      <Container>
        <Reveal>
          <SectionTitle
            eyebrow="SKILLS"
            title="How a request becomes a running system."
            subtitle="Every layer below is one I've shipped to production — top to bottom, not just top-of-resume."
          />
        </Reveal>

        <Reveal delay={0.1}>
          {/* Tab bar — only the selected category is shown */}
          <div
            ref={tabsRef}
            role="tablist"
            aria-label="Skill categories"
            className="skill-tabs"
          >
            {skillLayers.map((tab, i) => {
              const Icon = layerIcon(tab.title);
              const selected = i === active;
              return (
                <button
                  key={tab.title}
                  ref={(el) => {
                    tabRefs.current[i] = el;
                  }}
                  type="button"
                  role="tab"
                  id={`skill-tab-${i}`}
                  aria-selected={selected}
                  aria-controls={`skill-panel-${i}`}
                  tabIndex={selected ? 0 : -1}
                  onClick={() => selectTab(i)}
                  onKeyDown={(e) => onTabKeyDown(e, i)}
                  className={`skill-tab${selected ? ' is-active' : ''}`}
                >
                  {selected && (
                    <motion.span
                      layoutId="skill-tab-pill"
                      className="skill-tab-pill"
                      transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                      aria-hidden
                    />
                  )}
                  <Icon size={15} className="relative z-10 shrink-0" aria-hidden />
                  <span className="relative z-10">{tab.title}</span>
                  <span className="skill-tab-count relative z-10" aria-hidden>
                    {tab.items.length}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Selected category panel */}
          <div className="relative mt-5">
            <AnimatePresence mode="wait" initial={false}>
              <motion.article
                key={layer.title}
                id={`skill-panel-${active}`}
                role="tabpanel"
                aria-labelledby={`skill-tab-${active}`}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.28, ease: [0.2, 0.7, 0.2, 1] }}
                className="skill-card"
              >
                <header className="flex flex-wrap items-center gap-4">
                  <span className="skill-card-icon" aria-hidden>
                    <ActiveIcon size={21} />
                  </span>
                  <div className="min-w-0 flex-1">
                    <h3 className="font-display text-xl font-semibold leading-tight tracking-tight">
                      {layer.title}
                    </h3>
                    <p className="mt-1 font-mono text-[10px] font-medium uppercase tracking-[0.14em] text-dim">
                      {layer.label}
                    </p>
                  </div>
                  <span className="skill-card-count" aria-label={`${layer.items.length} tools`}>
                    {layer.items.length} tools
                  </span>
                </header>

                <ul className="mt-6 grid grid-cols-2 gap-2.5 border-t border-border pt-6 md:grid-cols-3 xl:grid-cols-4">
                  {layer.items.map((name, i) => {
                    const Icon = skillIcon(name);
                    const mastery = skillMastery(name);
                    return (
                      <motion.li
                        key={name}
                        initial={{ opacity: 0, scale: 0.94 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.25, delay: 0.04 + i * 0.04 }}
                      >
                        <span className="skill-tile">
                          <span
                            className="skill-ring-wrap"
                            role="progressbar"
                            aria-label={`${name} mastery`}
                            aria-valuemin={0}
                            aria-valuemax={100}
                            aria-valuenow={mastery}
                          >
                            <svg width="56" height="56" viewBox="0 0 56 56" aria-hidden>
                              <circle
                                cx="28"
                                cy="28"
                                r={RING_RADIUS}
                                fill="none"
                                stroke="var(--chrome)"
                                strokeWidth="4"
                              />
                              <motion.circle
                                cx="28"
                                cy="28"
                                r={RING_RADIUS}
                                fill="none"
                                stroke="var(--cyan)"
                                strokeWidth="4"
                                strokeLinecap="round"
                                strokeDasharray={RING_CIRCUMFERENCE}
                                initial={{ strokeDashoffset: RING_CIRCUMFERENCE }}
                                animate={{
                                  strokeDashoffset:
                                    RING_CIRCUMFERENCE * (1 - mastery / 100),
                                }}
                                transition={{
                                  duration: 0.8,
                                  delay: 0.15 + i * 0.04,
                                  ease: [0.2, 0.7, 0.2, 1],
                                }}
                                style={{
                                  transform: 'rotate(-90deg)',
                                  transformOrigin: 'center',
                                }}
                              />
                            </svg>
                            <span className="skill-ring-icon" aria-hidden>
                              <Icon
                                size={20}
                                style={{ color: skillColor(name) }}
                              />
                            </span>
                          </span>
                          <span className="text-[13.5px] font-medium leading-tight">
                            {name}
                          </span>
                          <span className="font-mono text-[11px] font-semibold text-cyan">
                            {mastery}%
                          </span>
                        </span>
                      </motion.li>
                    );
                  })}
                </ul>
              </motion.article>
            </AnimatePresence>
          </div>

          <p className="mt-10 flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-center font-mono text-[11px] uppercase tracking-[0.16em] text-dim">
            <span>{total} technologies</span>
            <span aria-hidden className="text-cyan">·</span>
            <span>{skillLayers.length} layers</span>
            <span aria-hidden className="text-cyan">·</span>
            <span>shipped to production</span>
          </p>
        </Reveal>
      </Container>
    </section>
  );
}
