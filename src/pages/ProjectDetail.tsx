import React from "react";
import { Link, useParams } from "react-router-dom";
import { motion } from "framer-motion";
import {
  FiArrowLeft,
  FiArrowRight,
  FiCalendar,
  FiCheck,
  FiExternalLink,
  FiGithub,
  FiTag,
  FiUser,
} from "react-icons/fi";
import usePageMeta from "../hooks/usePageMeta";
import Container from "../components/common/Container";
import ImageSlider from "../components/common/ImageSlider";
import Reveal from "../components/common/Reveal";
import { Button } from "@/components/ui/Button";
import {
  findProjectBySlug,
  projectSlug,
  projects,
  type Project,
} from "@/data/projects";

const isUsableUrl = (url?: string) => !!url && url !== "#";

const ProjectDetailPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const project = findProjectBySlug(slug);

  usePageMeta(
    project?.title ?? "Project Not Found",
    project?.description ??
      "The project you are looking for does not exist or has moved.",
  );

  if (!project) {
    return (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.5 }}
      >
        <section className="py-24">
          <Container className="text-center">
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-cyan">
              Project not found
            </p>
            <h1 className="font-display mt-4 text-4xl font-bold tracking-tight">
              This project doesn’t exist.
            </h1>
            <p className="text-dim mx-auto mt-4 max-w-md leading-relaxed">
              The page you’re looking for may have moved — browse the full list
              of projects instead.
            </p>
            <div className="mt-8">
              <Button asChild>
                <Link to="/projects">← Back to Projects</Link>
              </Button>
            </div>
          </Container>
        </section>
      </motion.div>
    );
  }

  const index = projects.findIndex((p) => p.title === project.title);
  const next: Project = projects[(index + 1) % projects.length];
  const gallery = Array.from(
    new Set([project.image, ...(project.images ?? [])].filter(Boolean)),
  ) as string[];
  const meta: Array<{
    label: string;
    value: React.ReactNode;
    icon?: React.ReactNode;
  }> = [
    ...(project.category
      ? [
          {
            label: "Category",
            value: project.category,
            icon: <FiTag size={13} />,
          },
        ]
      : []),
    ...(project.role
      ? [{ label: "Role", value: project.role, icon: <FiUser size={13} /> }]
      : []),
    ...(project.year
      ? [{ label: "Year", value: project.year, icon: <FiCalendar size={13} /> }]
      : []),
    ...(project.status
      ? [
          {
            label: "Status",
            value: (
              <span className="inline-flex items-center gap-2">
                <i
                  className="h-[7px] w-[7px] rounded-full"
                  style={{
                    background:
                      project.status.toLowerCase() === "live"
                        ? "var(--green)"
                        : "var(--amber)",
                  }}
                />
                {project.status}
              </span>
            ),
          },
        ]
      : []),
  ];

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
    >
      <section className="pb-24 pt-10 md:pt-14">
        <Container>
          <Reveal>
            <Button asChild variant="outline" size="sm" className="mb-8">
              <Link to="/projects">
                <FiArrowLeft size={14} aria-hidden />
                All Projects
              </Link>
            </Button>

            <header className="max-w-3xl">
              {project.category && (
                <p className="font-mono text-[11px] font-medium uppercase tracking-[0.16em] text-cyan">
                  {project.category}
                </p>
              )}
              <h1 className="font-display mt-3 text-[clamp(2.1rem,5vw,3.4rem)] font-bold leading-[1.08] tracking-[-0.03em]">
                {project.title}
              </h1>
              <p className="text-dim mt-4 text-[17px] leading-relaxed">
                {project.description}
              </p>
            </header>
          </Reveal>

          <Reveal delay={0.08}>
            <div className="surface mt-10 overflow-hidden rounded-2xl">
              {gallery.length > 0 ? (
                <ImageSlider
                  images={gallery}
                  alt={project.title}
                  className="h-[300px] sm:h-[420px] lg:h-[540px]"
                />
              ) : (
                <div
                  className="aspect-[16/8] w-full"
                  style={{ background: `linear-gradient(${project.gradient})` }}
                  aria-hidden
                />
              )}
            </div>
          </Reveal>

          <div className="mt-12 grid grid-cols-1 gap-10 lg:grid-cols-[1fr_330px] lg:gap-12">
            <div>
              <Reveal>
                <p className="font-mono text-[11px] font-medium uppercase tracking-[0.16em] text-cyan">
                  Overview
                </p>
                <p className="mt-4 whitespace-pre-line text-[16px] leading-[1.85]">
                  {project.longDescription ?? project.description}
                </p>
              </Reveal>

              {project.features && project.features.length > 0 && (
                <Reveal delay={0.08}>
                  <h2 className="font-display mt-12 text-2xl font-semibold tracking-tight">
                    Key features
                  </h2>
                  <ul className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
                    {project.features.map((feature) => (
                      <li
                        key={feature}
                        className="surface flex items-start gap-3 rounded-xl p-4"
                      >
                        <span
                          className="skill-card-icon !h-7 !w-7 shrink-0 !rounded-[8px]"
                          aria-hidden
                        >
                          <FiCheck size={14} />
                        </span>
                        <span className="text-[13.5px] leading-relaxed">
                          {feature}
                        </span>
                      </li>
                    ))}
                  </ul>
                </Reveal>
              )}
            </div>

            <Reveal delay={0.12} className="h-full">
              <aside className="surface rounded-2xl p-6 lg:sticky lg:top-28">
                <h2 className="font-mono text-[11px] font-medium uppercase tracking-[0.16em] text-cyan">
                  Project details
                </h2>
                <dl className="mt-5 space-y-4">
                  {meta.map((row) => (
                    <div key={row.label}>
                      <dt className="text-dim font-mono text-[10px] uppercase tracking-[0.14em]">
                        {row.label}
                      </dt>
                      <dd className="mt-1.5 flex items-center gap-2 text-[14px] font-medium">
                        {row.icon}
                        {row.value}
                      </dd>
                    </div>
                  ))}
                </dl>

                <div className="mt-6 border-t border-border pt-6">
                  <h3 className="font-mono text-[10px] uppercase tracking-[0.14em] text-dim">
                    Tech stack
                  </h3>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {project.tech.map((t) => (
                      <span key={t} className="skill-chip">
                        {t}
                      </span>
                    ))}
                  </div>
                </div>

                {(isUsableUrl(project.liveUrl) ||
                  isUsableUrl(project.githubUrl)) && (
                  <div className="mt-7 flex flex-col gap-3 border-t border-border pt-6">
                    {isUsableUrl(project.liveUrl) && (
                      <Button asChild className="w-full">
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noreferrer"
                        >
                          <FiExternalLink size={15} /> Live Demo
                        </a>
                      </Button>
                    )}
                    {isUsableUrl(project.githubUrl) && (
                      <Button asChild variant="outline" className="w-full">
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noreferrer"
                        >
                          <FiGithub size={15} /> Source Code
                        </a>
                      </Button>
                    )}
                  </div>
                )}
              </aside>
            </Reveal>
          </div>

          <Reveal delay={0.1}>
            <Link
              to={`/projects/${projectSlug(next)}`}
              className="surface group mt-16 flex items-center justify-between gap-4 rounded-2xl p-6 transition-colors hover:border-cyan/40 sm:p-8"
            >
              <div className="min-w-0">
                <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-cyan">
                  Next project
                </p>
                <p className="font-display mt-2 truncate text-xl font-semibold tracking-tight sm:text-2xl">
                  {next.title}
                </p>
                {next.category && (
                  <p className="text-dim mt-1 text-sm">{next.category}</p>
                )}
              </div>
              <FiArrowRight
                size={22}
                className="shrink-0 text-cyan transition-transform group-hover:translate-x-1"
                aria-hidden
              />
            </Link>
          </Reveal>
        </Container>
      </section>
    </motion.div>
  );
};

export default ProjectDetailPage;
