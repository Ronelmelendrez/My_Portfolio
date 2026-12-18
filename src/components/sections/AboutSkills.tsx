import Container from "../common/Container";
import Reveal from "../common/Reveal";
import SectionTitle from "../common/SectionTitle";
import { skillGroups } from "@/data/about";

export default function AboutSkills() {
  return (
    <section id="technical-skills" className="py-20 md:py-[120px]">
      <Container>
        <Reveal>
          <SectionTitle
            eyebrow="Technical Skills"
            title="Capabilities without the hype."
            subtitle="A straightforward view of the technologies I use comfortably, the areas I am strengthening, and the fields I am exploring."
          />
        </Reveal>

        <div className="grid gap-5 lg:grid-cols-3">
          {skillGroups.map((group, index) => (
            <Reveal key={group.level} delay={index * 0.07} className="h-full">
              <article className="skill-card">
                <div className="flex items-start justify-between gap-3">
                  <h3 className="font-display text-xl font-semibold leading-tight tracking-tight">
                    {group.title}
                  </h3>
                  <span className="skill-card-count" aria-label={`${group.technologies.length} technologies`}>
                    {group.technologies.length}
                  </span>
                </div>
                <p className="text-dim mt-3 text-sm leading-relaxed">
                  {group.description}
                </p>
                <div className="mt-5 flex flex-wrap gap-2">
                  {group.technologies.map((technology) => (
                    <span key={technology} className="skill-chip">
                      {technology}
                    </span>
                  ))}
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
