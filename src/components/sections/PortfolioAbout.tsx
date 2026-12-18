import { FiCode, FiLayout, FiMoon, FiSmartphone } from "react-icons/fi";
import Container from "../common/Container";
import Reveal from "../common/Reveal";
import SectionTitle from "../common/SectionTitle";

const capabilities = [
  {
    icon: FiCode,
    title: "React + TypeScript",
    description: "Typed components and route-based pages built with React.",
  },
  {
    icon: FiLayout,
    title: "Reusable components",
    description:
      "Shared navigation, cards, buttons, reveal motion, and layout utilities.",
  },
  {
    icon: FiSmartphone,
    title: "Responsive layouts",
    description:
      "Flexible grid and typography patterns for desktop, tablet, and mobile.",
  },
  {
    icon: FiMoon,
    title: "Light + dark themes",
    description:
      "A shared theme provider and design tokens across both appearances.",
  },
];

export default function PortfolioAbout() {
  return (
    <section id="this-portfolio" className="py-20 md:py-[120px]">
      <Container>
        <Reveal>
          <SectionTitle
            eyebrow="This Portfolio"
            title="Designed and developed with purpose."
            subtitle="This portfolio is also a working example of how I structure, style, and maintain a modern frontend."
          />
        </Reveal>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {capabilities.map(({ icon: Icon, title, description }, index) => (
            <Reveal key={title} delay={index * 0.05} className="h-full">
              <article className="skill-card">
                <span className="skill-card-icon">
                  <Icon size={18} aria-hidden />
                </span>
                <h3 className="font-display mt-5 text-xl font-semibold leading-tight tracking-tight">
                  {title}
                </h3>
                <p className="text-dim mt-3 text-sm leading-relaxed">
                  {description}
                </p>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.1}>
          <div className="skill-card mt-8 p-6 sm:p-8">
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-cyan">
              Implementation
            </p>
            <p className="text-dim mt-4 max-w-[42rem] text-base leading-relaxed">
              The portfolio uses React, TypeScript, Vite, Tailwind CSS, and
              reusable components. I favor clean code and feature-based
              organization, with shared UI and data kept in focused files so the
              application remains easy to understand and extend.
            </p>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
