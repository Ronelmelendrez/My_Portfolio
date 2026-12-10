import { useState } from 'react';
import { FiArrowUpRight, FiExternalLink, FiGithub } from 'react-icons/fi';
import Reveal from '../common/Reveal';
import Container from '../common/Container';
import SectionTitle from '../common/SectionTitle';
import LazyImage from '../common/LazyImage';
import ProjectModal from './ProjectModal';
import { projects, type Project } from '@/data/projects';

interface ProjectsProps {
  featured?: boolean;
}

export default function Projects({ featured: _featured }: ProjectsProps) {
  const [selected, setSelected] = useState<Project | null>(null);

  return (
    <section id="projects" className="py-20 md:py-[120px]">
      <Container>
        <Reveal>
          <SectionTitle
            eyebrow="FEATURED PROJECTS"
            title="Things I've shipped."
            subtitle="A few projects worth a closer look — click any card for the full story, gallery, and feature list."
          />
        </Reveal>

        <div className="mt-16 grid grid-cols-1 gap-x-6 gap-y-14 sm:grid-cols-2">
          {projects.map((project, i) => (
            <Reveal key={project.title} delay={(i % 2) * 0.08} className="h-full">
              <article
                className="project-card group flex h-full cursor-pointer flex-col focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                role="button"
                tabIndex={0}
                aria-label={`View full details of ${project.title}`}
                onClick={() => setSelected(project)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setSelected(project);
                  }
                }}
              >
                {/* Preview image */}
                <div className="project-media">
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
                      style={{ background: `linear-gradient(${project.gradient})` }}
                      aria-hidden
                    />
                  )}
                  <span className="project-expand" aria-hidden>
                    <FiArrowUpRight size={16} />
                  </span>
                </div>

                {/* Overlapping info panel */}
                <div className="project-panel">
                  {project.category && <span className="project-tag">{project.category}</span>}
                  <h3 className="font-display mt-4 text-[20px] font-semibold leading-snug tracking-tight sm:text-[22px]">
                    {project.title}
                  </h3>
                  <p className="text-dim mt-2 line-clamp-3 pb-5 text-[14px] leading-relaxed">
                    {project.description}
                  </p>

                  <div className="mt-auto flex items-center gap-3 border-t border-border pt-4">
                    <p className="text-dim min-w-0 flex-1 truncate font-mono text-[11px] tracking-wide">
                      {project.tech.join(' · ')}
                    </p>
                    <div
                      className="flex shrink-0 items-center gap-2"
                      onClick={(e) => e.stopPropagation()}
                    >
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="project-link"
                        aria-label={`${project.title} live demo (opens in a new tab)`}
                      >
                        <FiExternalLink size={14} />
                      </a>
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="project-link"
                        aria-label={`${project.title} on GitHub (opens in a new tab)`}
                      >
                        <FiGithub size={14} />
                      </a>
                    </div>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </Container>

      <ProjectModal project={selected} onClose={() => setSelected(null)} />
    </section>
  );
}
