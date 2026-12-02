import { ArrowUpRight } from 'lucide-react'
import { PROJECTS } from '@/lib/portfolio-data'
import { Reveal } from '@/components/reveal'
import { SectionHeader } from '@/components/section-header'

export function ProjectsSection() {
  return (
    <section id="projects" className="section-shell section-block">
      <SectionHeader
        tag="Selected work"
        title="Projects built around real problems."
        description="A closer look at the applications I have worked on, what they address, and the parts I built."
      />

      <div className="projects-grid">
        {PROJECTS.map((project, index) => {
          return (
            <Reveal
              key={project.name}
              delay={index * 70}
              as="article"
              className={`project-card project-card-${project.accent}`}
            >
              <div className="project-cover">
                <span className="project-cover-index">
                  PROJECT / 0{index + 1}
                </span>
                <div className="project-symbol">
                  <img
                    className="project-logo"
                    src={project.logo}
                    alt={`${project.name} logo`}
                    width={80}
                    height={80}
                    loading="lazy"
                    decoding="async"
                  />
                </div>
                <div className="project-cover-caption">
                  <span>{project.type}</span>
                  <span className="cover-indicator" aria-hidden="true" />
                </div>
              </div>

              <div className="project-content">
                <div className="project-title-row">
                  <div>
                    <p className="card-kicker">{project.type}</p>
                    <h3>{project.name}</h3>
                  </div>
                  <a
                    className="project-repo-icon"
                    href={project.repository}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`View ${project.name} source code on GitHub`}
                  >
                    <ArrowUpRight aria-hidden="true" />
                  </a>
                </div>

                <div className="project-description">
                  <h4>Problem</h4>
                  <p>{project.problem}</p>
                </div>
                <div className="project-description">
                  <h4>Overview</h4>
                  <p>{project.overview}</p>
                </div>

                <div className="project-detail">
                  <h4>Contributions</h4>
                  <ul className="contribution-list">
                    {project.contributions.map((contribution) => (
                      <li key={contribution}>{contribution}</li>
                    ))}
                  </ul>
                </div>

                <div className="project-detail">
                  <h4>Key features</h4>
                  <ul className="feature-list">
                    {project.features.map((feature) => (
                      <li key={feature}>{feature}</li>
                    ))}
                  </ul>
                </div>

                <ul className="technology-list" aria-label="Technologies used">
                  {project.technologies.map((technology) => (
                    <li key={technology}>{technology}</li>
                  ))}
                </ul>

                <a
                  className="project-repo-link"
                  href={project.repository}
                  target="_blank"
                  rel="noreferrer"
                >
                  View repository <ArrowUpRight aria-hidden="true" />
                </a>
              </div>
            </Reveal>
          )
        })}
      </div>
    </section>
  )
}
