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
import { skillLayers, marqueeStack } from '@/data/skills';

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

export default function Skills() {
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

        <div className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {skillLayers.map((layer, i) => {
            const CategoryIcon = LAYER_ICONS[layer.title] ?? FiCode;
            return (
              <Reveal key={layer.title} delay={(i % 3) * 0.06} className="h-full">
                <article className="skill-card h-full">
                  <header className="mb-5 flex items-start justify-between gap-3">
                    <div className="flex items-center gap-3.5">
                      <span className="skill-icon-tile" aria-hidden>
                        <CategoryIcon size={20} />
                      </span>
                      <div>
                        <h3 className="font-display text-[17px] font-semibold leading-tight">
                          {layer.title}
                        </h3>
                        <p className="text-dim mt-1 text-[12.5px] leading-snug">{layer.label}</p>
                      </div>
                    </div>
                    <span className="skill-count" aria-label={`${layer.items.length} skills`}>
                      {layer.items.length}
                    </span>
                  </header>

                  <ul className="flex flex-wrap gap-2">
                    {layer.items.map((name) => {
                      const Icon = skillIcon(name);
                      return (
                        <li key={name} className="skill-chip">
                          <Icon
                            size={14}
                            className="skill-chip-icon"
                            style={{ color: skillColor(name) }}
                            aria-hidden
                          />
                          {name}
                        </li>
                      );
                    })}
                  </ul>
                </article>
              </Reveal>
            );
          })}
        </div>

        <Reveal delay={0.2}>
          <div className="marquee-wrap mt-14">
            <div className="marquee-track animate-marquee">
              {[...marqueeStack, ...marqueeStack].map(({ name, icon: Icon }, i) => (
                <span key={i} className="flex items-center gap-2">
                  <Icon
                    className="text-[16px]"
                    style={{ color: skillColor(name) }}
                    aria-hidden
                  />
                  {name}
                </span>
              ))}
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
