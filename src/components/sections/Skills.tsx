import type { IconType } from 'react-icons';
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
import { skillLayers, marqueeStack, type SkillLayer } from '@/data/skills';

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

/** Category icon, keyed by layer title. */
const LAYER_ICONS: Record<string, IconType> = {
  Frontend: FiLayout,
  Backend: FiServer,
  Mobile: FiSmartphone,
  Database: FiDatabase,
  'Cloud & DevOps': FiCloud,
  Tools: FiTool,
};

/**
 * Two-panel layout: layers split across a left and a right panel,
 * with rows aligned toward the center seam, like the reference.
 */
function SkillPanel({
  layers,
  side,
}: {
  layers: SkillLayer[];
  /** 0 = left panel (rows align right), 1 = right panel (rows align left) */
  side: 0 | 1;
}) {
  const inward = side === 0 ? 'md:justify-end md:text-right' : 'md:justify-start md:text-left';
  return (
    <section className="skill-panel">
      {layers.map((layer) => {
        const CategoryIcon = LAYER_ICONS[layer.title] ?? FiCode;
        return (
          <div key={layer.title}>
            <div className="flex items-baseline justify-between gap-3">
              <span className="skill-panel-label order-1">{side === 0 ? layer.label : ''}</span>
              <h3 className="order-2 flex items-center gap-2 text-[19px] font-semibold tracking-tight">
                <CategoryIcon size={17} aria-hidden />
                {layer.title}
              </h3>
              <span className="skill-panel-label order-3">{side === 1 ? layer.label : ''}</span>
            </div>

            <ul className="mt-3">
              {layer.items.map((name, idx) => {
                const Icon = skillIcon(name);
                // Middle rows are larger/bolder, edges smaller — as in the reference.
                const t = layer.items.length > 1 ? idx / (layer.items.length - 1) : 0.5;
                const emphasis = 1 - Math.abs(t - 0.5) * 2;
                const fontSize = 13.5 + emphasis * 5.5;
                return (
                  <li key={name} className="skill-row">
                    <span className={`flex items-center gap-2.5 ${inward}`} style={{ fontSize }}>
                      <Icon
                        size={Math.round(fontSize * 0.95)}
                        className="shrink-0"
                        style={{ color: skillColor(name) }}
                        aria-hidden
                      />
                      <span className={emphasis > 0.66 ? 'font-semibold' : 'font-medium'}>{name}</span>
                    </span>
                  </li>
                );
              })}
            </ul>
          </div>
        );
      })}
    </section>
  );
}

export default function Skills() {
  const mid = Math.ceil(skillLayers.length / 2);
  const panels: SkillLayer[][] = [skillLayers.slice(0, mid), skillLayers.slice(mid)];
  const total = skillLayers.reduce((sum, layer) => sum + layer.items.length, 0);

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
          <div className="relative">
            {/* Center badge overlapping both panels */}
            <div className="skill-badge" aria-hidden>
              <span className="text-[8.5px] font-medium uppercase tracking-[0.22em] opacity-70">
                Skills
              </span>
              <span className="font-display text-[30px] font-bold leading-none">{total}</span>
              <span className="text-[8.5px] font-medium uppercase tracking-[0.22em] opacity-70">
                Stacked
              </span>
            </div>

            <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
              <SkillPanel layers={panels[0]} side={0} />
              <SkillPanel layers={panels[1]} side={1} />
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.2}>
          <div className="marquee-wrap mt-14">
            <div className="marquee-track animate-marquee">
              {[0, 1].map((copy) => (
                <div
                  key={copy}
                  className="flex shrink-0 items-center"
                  aria-hidden={copy === 1}
                >
                  {marqueeStack.map(({ name, icon: Icon }) => (
                    <span key={name} className="mx-1.5 shrink-0">
                      <span className="skill-chip">
                        <Icon
                          size={15}
                          style={{ color: skillColor(name) }}
                          aria-hidden
                        />
                        {name}
                      </span>
                    </span>
                  ))}
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
