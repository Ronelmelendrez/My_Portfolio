import Container from "../common/Container";
import Reveal from "../common/Reveal";
import SectionTitle from "../common/SectionTitle";
import { storySteps } from "@/data/about";

export default function AboutStory() {
  return (
    <section id="my-story" className="py-20 md:py-[120px]">
      <Container>
        <Reveal>
          <SectionTitle
            eyebrow="My Story"
            title="More than just writing code."
            subtitle="My development journey is shaped by education, exploration, hands-on building, and a growing interest in practical technology."
          />
        </Reveal>

        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-5">
          {storySteps.map((step, index) => (
            <Reveal key={step.title} delay={index * 0.05} className="h-full">
              <article className="skill-card">
                <span className="font-mono text-[11px] text-cyan">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <h3 className="font-display mt-4 text-xl font-semibold leading-tight tracking-tight">
                  {step.title}
                </h3>
                <p className="text-dim mt-3 text-sm leading-relaxed">
                  {step.description}
                </p>
              </article>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
