import { FiArrowUpRight, FiGithub } from "react-icons/fi";
import { projects } from "../utils/data";

const CaseStudyRow = ({ label, value }) => {
  if (!value) return null;
  return (
    <div className="grid grid-cols-1 gap-1 sm:grid-cols-[140px_1fr] sm:gap-4">
      <dt className="text-sm font-medium text-ink">{label}</dt>
      <dd className="max-w-[65ch] text-sm leading-relaxed text-muted">{value}</dd>
    </div>
  );
};

const Projects = () => {
  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="w-full border-b border-border scroll-mt-16"
    >
      <div className="mx-auto w-full max-w-page px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
        <div className="mb-12">
          <h2
            id="projects-heading"
            className="text-2xl sm:text-3xl font-semibold tracking-tight text-ink"
          >
            Projects
          </h2>
          <p className="mt-2 max-w-[65ch] text-base text-muted">
            Selected work with problem context, architecture and my contribution.
          </p>
        </div>

        <div className="flex flex-col gap-12 sm:gap-16">
          {projects.map((project, index) => {
            const isReversed = index % 2 === 1;

            return (
              <article
                key={project.id}
                className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start lg:gap-10 rounded-card border border-border bg-surface p-6 sm:p-8"
              >
                <div
                  className={`lg:col-span-6 ${
                    isReversed ? "lg:order-2" : "lg:order-1"
                  }`}
                >
                  <div className="overflow-hidden rounded-card border border-border bg-bg">
                    <img
                      src={project.image}
                      alt={project.imageAlt}
                      loading="lazy"
                      decoding="async"
                      width="1024"
                      height="500"
                      className="block w-full aspect-[2/1] object-cover object-top"
                    />
                  </div>
                </div>

                <div
                  className={`lg:col-span-6 flex flex-col ${
                    isReversed ? "lg:order-1" : "lg:order-2"
                  }`}
                >
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="text-xl sm:text-2xl font-semibold tracking-tight text-ink">
                      {project.title}
                    </h3>
                    {project.date && (
                      <span className="text-sm text-muted">{project.date}</span>
                    )}
                  </div>

                  {project.context && (
                    <p className="mt-1 text-sm font-medium text-accent">
                      {project.context}
                    </p>
                  )}

                  <dl className="mt-6 flex flex-col gap-4 border-t border-border pt-6">
                    <CaseStudyRow label="Problem" value={project.problem} />
                    <CaseStudyRow
                      label="My contribution"
                      value={project.contribution}
                    />
                    <CaseStudyRow
                      label="Architecture"
                      value={project.architecture}
                    />
                    <CaseStudyRow label="Result" value={project.result} />

                    {project.stack?.length > 0 && (
                      <div className="grid grid-cols-1 gap-2 sm:grid-cols-[140px_1fr] sm:gap-4">
                        <dt className="text-sm font-medium text-ink">Stack</dt>
                        <dd className="flex flex-wrap gap-2">
                          {project.stack.map((tech) => (
                            <span
                              key={tech}
                              className="rounded-card border border-border bg-bg px-2.5 py-0.5 text-xs font-medium text-ink"
                            >
                              {tech}
                            </span>
                          ))}
                        </dd>
                      </div>
                    )}
                  </dl>

                  {(project.liveLink || project.githubLink) && (
                    <div className="mt-6 flex flex-wrap items-center gap-6 border-t border-border pt-4">
                      {project.liveLink && (
                        <a
                          href={project.liveLink}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex min-h-[44px] items-center gap-1.5 text-sm font-medium text-accent underline underline-offset-4 hover:opacity-80 transition-opacity rounded-card px-1 -ml-1"
                        >
                          <span>Live demo</span>
                          <FiArrowUpRight className="h-4 w-4" aria-hidden="true" />
                        </a>
                      )}
                      {project.githubLink && (
                        <a
                          href={project.githubLink}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex min-h-[44px] items-center gap-1.5 text-sm font-medium text-ink underline underline-offset-4 hover:text-accent transition-colors rounded-card px-1"
                        >
                          <FiGithub className="h-4 w-4" aria-hidden="true" />
                          <span>Source code</span>
                        </a>
                      )}
                    </div>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Projects;
