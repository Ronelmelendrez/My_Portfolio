import { Link } from "react-router-dom";
import { FiArrowUpRight } from "react-icons/fi";
import Container from "../common/Container";
import LazyImage from "../common/LazyImage";
import Reveal from "../common/Reveal";
import SectionTitle from "../common/SectionTitle";
import { findProjectBySlug, projectSlug } from "@/data/projects";
import { Button } from "@/components/ui/Button";

const FEATURED_PROJECTS = [
  "Farm2Home — Mobile App",
  "MedQuiz AI",
  "Fish Freshness Detection",
  "Excel-to-Annex C — CAR Management System",
] as const;

export default function AboutProjects() {
  return (
    <section id="featured-projects" className="py-20 md:py-[120px]">
      <Container>
        <Reveal>
          <SectionTitle
            eyebrow="Featured Projects"
            title="Practical work, not just concepts."
            subtitle="A focused set of projects that show my work across startup development, AI, computer vision, and automation."
          />
        </Reveal>

        <div className="mt-16 grid grid-cols-1 gap-x-6 gap-y-14 sm:grid-cols-2">
          {FEATURED_PROJECTS.map((title, index) => {
            const project = findProjectBySlug(projectSlug({ title }));
            if (!project) return null;
            const detailPath = `/projects/${projectSlug(project)}`;
            return (
              <Reveal key={title} delay={(index % 2) * 0.08} className="h-full">
                <article className="project-card group flex h-full flex-col">
                  <Link
                    to={detailPath}
                    className="project-media block"
                    aria-label={`View ${project.title} case study`}
                  >
                    {project.image ? (
                      <LazyImage
                        src={project.image}
                        alt={`Preview of ${project.title}`}
                        wrapperClassName="h-full w-full"
                        className="project-media-img h-full w-full object-cover object-top"
                        loading="lazy"
                        decoding="async"
                      />
                    ) : (
                      <div
                        className="h-full w-full"
                        style={{
                          background: `linear-gradient(${project.gradient})`,
                        }}
                        aria-hidden
                      />
                    )}
                    <span className="project-expand" aria-hidden>
                      <FiArrowUpRight size={16} />
                    </span>
                  </Link>

                  <div className="project-panel">
                    <span className="project-tag">{project.category}</span>
                    <h3 className="font-display mt-4 text-xl font-semibold leading-tight tracking-tight">
                      {project.title}
                    </h3>
                    <p className="text-dim mt-2 line-clamp-3 text-sm leading-relaxed">
                      {project.description}
                    </p>

                    {project.role && (
                      <p className="mt-4 font-mono text-[11px] uppercase tracking-[0.16em] text-cyan">
                        {project.role}
                      </p>
                    )}

                    {project.features && (
                      <ul className="mt-4 space-y-2 pb-5">
                        {project.features.slice(0, 3).map((feature) => (
                          <li
                            key={feature}
                            className="flex items-start gap-2 text-sm leading-relaxed"
                          >
                            <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan" />
                            <span>{feature}</span>
                          </li>
                        ))}
                      </ul>
                    )}

                    <div className="mt-auto flex flex-col items-start gap-2 border-t border-border pt-4 sm:flex-row sm:items-center sm:justify-between sm:gap-4">
                      <p className="text-dim w-full min-w-0 truncate font-mono text-[11px] sm:w-auto sm:flex-1">
                        {project.tech.join(" · ")}
                      </p>
                      <Button
                        asChild
                        variant="link"
                        size="sm"
                        className="h-auto shrink-0 px-0 py-0 font-mono text-[11px] uppercase tracking-[0.08em]"
                      >
                        <Link to={detailPath}>
                          Full details
                          <FiArrowUpRight size={13} aria-hidden />
                        </Link>
                      </Button>
                    </div>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>

        <Reveal delay={0.1}>
          <div className="mt-8">
            <Button
              asChild
              variant="link"
              size="sm"
              className="h-auto px-0 py-0 font-mono text-[12px]"
            >
              <Link to="/projects">
                View all projects
                <FiArrowUpRight size={14} aria-hidden />
              </Link>
            </Button>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
