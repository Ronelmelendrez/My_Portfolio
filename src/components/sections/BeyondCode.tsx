import { FiAward, FiTrendingUp } from "react-icons/fi";
import Container from "../common/Container";
import Reveal from "../common/Reveal";
import SectionTitle from "../common/SectionTitle";

export default function BeyondCode() {
  return (
    <section id="beyond-code" className="py-20 md:py-[120px]">
      <Container>
        <Reveal>
          <SectionTitle
            eyebrow="Beyond Code"
            title="Building beyond the classroom."
            subtitle="My experience extends into startup development, collaboration, and continuous personal growth."
          />
        </Reveal>

        <div className="grid gap-5 lg:grid-cols-2">
          <Reveal className="h-full">
            <article className="skill-card p-6 sm:p-8">
              <span className="skill-card-icon">
                <FiAward size={18} aria-hidden />
              </span>
              <p className="mt-5 font-mono text-[11px] uppercase tracking-[0.16em] text-cyan">
                Navigatu · Caraga State University
              </p>
              <h3 className="font-display mt-3 text-xl font-semibold leading-tight tracking-tight">
                Startup Incubatee
              </h3>
              <p className="text-dim mt-4 text-sm leading-relaxed">
                Participating in a startup incubation program focused on
                developing and advancing the Farm2Home business venture.
              </p>
              <ul className="mt-5 space-y-2.5">
                {[
                  "Product development",
                  "Business model refinement",
                  "Technology-driven innovation",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2 text-sm leading-relaxed">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </article>
          </Reveal>

          <Reveal delay={0.08} className="h-full">
            <article className="skill-card p-6 sm:p-8">
              <span className="skill-card-icon">
                <FiTrendingUp size={18} aria-hidden />
              </span>
              <p className="mt-5 font-mono text-[11px] uppercase tracking-[0.16em] text-cyan">
                Personal Development
              </p>
              <h3 className="font-display mt-3 text-xl font-semibold leading-tight tracking-tight">
                Learning with intention.
              </h3>
              <p className="text-dim mt-4 text-sm leading-relaxed">
                Continuous technical learning helps me understand new tools,
                solve problems more clearly, and build practical applications
                with greater confidence.
              </p>
              <ul className="mt-5 space-y-2.5">
                {[
                  "Continuous technical learning",
                  "Exploring emerging technologies",
                  "Problem-solving and software engineering",
                  "Building practical applications",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2 text-sm leading-relaxed">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </article>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
