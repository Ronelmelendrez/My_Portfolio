import { FiBookOpen, FiCheckCircle, FiLayers, FiTarget } from "react-icons/fi";
import Container from "../common/Container";
import Reveal from "../common/Reveal";
import SectionTitle from "../common/SectionTitle";
import { processSteps, workingPrinciples } from "@/data/about";

const icons = [FiBookOpen, FiLayers, FiCheckCircle, FiTarget];

export default function HowIWork() {
  return (
    <section id="how-i-work" className="py-20 md:py-[120px]">
      <Container>
        <Reveal>
          <SectionTitle
            eyebrow="How I Work"
            title="Learning, thinking, and improving."
            subtitle="My process is grounded in practical learning, clear system thinking, and continuous refinement."
          />
        </Reveal>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {workingPrinciples.map((principle, index) => {
            const Icon = icons[index];
            return (
              <Reveal key={principle.title} delay={index * 0.05} className="h-full">
                <article className="skill-card">
                  <span className="skill-card-icon">
                    <Icon size={18} aria-hidden />
                  </span>
                  <h3 className="font-display mt-5 text-xl font-semibold leading-tight tracking-tight">
                    {principle.title}
                  </h3>
                  <p className="text-dim mt-3 text-sm leading-relaxed">
                    {principle.description}
                  </p>
                </article>
              </Reveal>
            );
          })}
        </div>

        <Reveal delay={0.1}>
          <div className="skill-card mt-8 p-6 sm:p-8">
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-cyan">
              My development process
            </p>
            <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {processSteps.map((step, index) => (
                <div key={step.title} className="flex gap-3">
                  <span className="font-mono text-[12px] text-cyan">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <div>
                    <h3 className="font-display text-base font-semibold leading-snug tracking-tight">
                      {step.title}
                    </h3>
                    <p className="text-dim mt-1 text-sm leading-relaxed">
                      {step.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
