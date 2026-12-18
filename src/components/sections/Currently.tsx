import { FiBookOpen, FiCode, FiCompass } from "react-icons/fi";
import Container from "../common/Container";
import Reveal from "../common/Reveal";
import SectionTitle from "../common/SectionTitle";
import { currentItems } from "@/data/about";

const icons = [FiBookOpen, FiCode, FiCompass];

export default function Currently() {
  return (
    <section id="currently" className="py-20 md:py-[120px]">
      <Container>
        <Reveal>
          <SectionTitle
            eyebrow="Currently"
            title="Where my focus is now."
            subtitle="Education, practical building, and technical exploration are connected parts of my current journey."
          />
        </Reveal>

        <div className="grid gap-5 md:grid-cols-3">
          {currentItems.map((item, index) => {
            const Icon = icons[index];
            return (
              <Reveal key={item.title} delay={index * 0.07} className="h-full">
                <article className="skill-card">
                  <span className="skill-card-icon">
                    <Icon size={18} aria-hidden />
                  </span>
                  <h3 className="font-display mt-5 text-xl font-semibold leading-tight tracking-tight">
                    {item.title}
                  </h3>
                  <p className="text-dim mt-3 text-sm leading-relaxed">
                    {item.description}
                  </p>
                  <ul className="mt-5 space-y-2.5">
                    {item.items.map((value) => (
                      <li
                        key={value}
                        className="flex items-start gap-2 text-sm leading-relaxed"
                      >
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan" />
                        <span>{value}</span>
                      </li>
                    ))}
                  </ul>
                </article>
              </Reveal>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
