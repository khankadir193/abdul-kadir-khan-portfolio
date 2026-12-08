import { ArrowUpRight, FolderGit2 } from 'lucide-react';
import { SectionTitle, TechTag } from '../SectionComponents';
import { GitHubIcon } from '../components/Icons';
import MotionSection from '../components/MotionSection';
import ProjectPreview from '../components/ProjectPreview';
import { projectsData } from '../data/projectsData';
import styles from './ProjectsSection.module.css';

const COMPACT_TITLES = new Set([
  'Portfolio Website',
  'Fitness App',
  'Quiz Application',
]);

function ProjectLinks({ project, compact = false }) {
  if (!project.github && (!project.link || project.link === '#')) {
    return null;
  }

  return (
    <div className={styles.links}>
      {project.github && (
        <a
          href={project.github}
          target="_blank"
          rel="noopener noreferrer"
          className={compact ? styles.smallLink : styles.iconAction}
          aria-label={`${project.title} GitHub repository`}
        >
          <GitHubIcon size={compact ? 15 : 16} />
          <span>GitHub</span>
        </a>
      )}
      {project.link && project.link !== '#' && (
        <a
          href={project.link}
          target="_blank"
          rel="noopener noreferrer"
          className={compact ? styles.smallLinkPrimary : styles.primaryAction}
          aria-label={`${project.title} live demo`}
        >
          <span>{compact ? 'Live' : 'Live Demo'}</span>
          <ArrowUpRight size={compact ? 15 : 16} aria-hidden="true" />
        </a>
      )}
    </div>
  );
}

export default function ProjectsSection() {
  const featuredProjects = projectsData.filter(
    (proj) => !COMPACT_TITLES.has(proj.title)
  );
  const moreProjects = projectsData.filter((proj) =>
    COMPACT_TITLES.has(proj.title)
  );

  return (
    <section id="projects" className="section-block" aria-labelledby="projects-heading">
      <MotionSection>
        <SectionTitle
          id="projects-heading"
          subtitle="Independent full-stack SaaS and AI products built outside formal employment."
        >
          Independent Projects
        </SectionTitle>

        <div className={styles.stack}>
          {/* Featured & Primary Projects — identical two-column cards */}
          {featuredProjects.map((proj, index) => (
            <article key={proj.title} className={styles.featuredCard}>
              <ProjectPreview
                project={proj}
                priority={index === 0}
                variant={proj.title.toLowerCase().includes('help desk') ? 'tickets' : 'dashboard'}
              />

              <div className={styles.featuredContent}>
                <div className={styles.cardTop}>
                  <div className={styles.featuredMeta}>
                    <span className={styles.featuredBadge}>
                      {proj.featured ? 'Independent · Featured' : 'Independent · Full-Stack'}
                    </span>
                    <span className={styles.period}>{proj.period}</span>
                  </div>

                  <h3 className={styles.featuredTitle}>{proj.title}</h3>

                  <p className={styles.description} title={proj.description}>
                    {proj.description}
                  </p>

                  {proj.highlights && proj.highlights.length > 0 && (
                    <ul className={styles.highlights}>
                      {proj.highlights.slice(0, 2).map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  )}
                </div>

                <div className={styles.featuredFooter}>
                  <div className={styles.tags}>
                    {proj.technologies.slice(0, 4).map((tech) => (
                      <TechTag key={tech} label={tech} variant="accent" />
                    ))}
                  </div>

                  <ProjectLinks project={proj} />
                </div>
              </div>
            </article>
          ))}

          {/* More Projects — compact row */}
          {moreProjects.length > 0 && (
            <div className={styles.moreBlock}>
              <h3 className={styles.moreHeading}>Earlier independent projects</h3>
              <div className={styles.moreGrid}>
                {moreProjects.map((proj) => (
                  <article key={proj.title} className={styles.compactCard}>
                    <div className={styles.cardTop}>
                      <div className={styles.compactHeader}>
                        <div className={styles.titleRow}>
                          <FolderGit2 size={16} className={styles.cardIcon} aria-hidden="true" />
                          <h4 className={styles.compactTitle}>{proj.title}</h4>
                        </div>
                        <span className={styles.period}>{proj.period}</span>
                      </div>

                      <p className={styles.compactDescription} title={proj.description}>
                        {proj.description}
                      </p>
                    </div>

                    <div className={styles.cardFooter}>
                      <div className={styles.compactTags}>
                        {proj.technologies.slice(0, 2).map((tech) => (
                          <TechTag key={tech} label={tech} />
                        ))}
                        {proj.technologies.length > 2 && (
                          <span
                            className={styles.moreTagsCount}
                            title={proj.technologies.slice(2).join(', ')}
                          >
                            {`+${proj.technologies.length - 2}`}
                          </span>
                        )}
                      </div>

                      <ProjectLinks project={proj} compact />
                    </div>
                  </article>
                ))}
              </div>
            </div>
          )}
        </div>
      </MotionSection>
    </section>
  );
}
