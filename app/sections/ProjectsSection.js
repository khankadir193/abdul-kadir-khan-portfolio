import { ArrowUpRight, FolderGit2 } from 'lucide-react';
import { SectionTitle, TechTag } from '../SectionComponents';
import { GitHubIcon } from '../components/Icons';
import MotionSection from '../components/MotionSection';
import { projectsData } from '../data/projectsData';
import styles from './ProjectsSection.module.css';

export default function ProjectsSection() {
  const featuredProject = projectsData.find((proj) => proj.featured) || projectsData[0];
  const secondaryProjects = projectsData.filter((proj) => proj !== featuredProject);

  return (
    <section id="projects" className="section-block" aria-labelledby="projects-heading">
      <MotionSection>
        <SectionTitle
          id="projects-heading"
          subtitle="Selected full-stack and frontend applications."
        >
          Projects
        </SectionTitle>

        <div className={styles.grid}>
          {/* Featured Project */}
          <article className={styles.featuredCard}>
            <div className={styles.cardTop}>
              <div className={styles.featuredMeta}>
                <span className={styles.featuredBadge}>Featured Project</span>
                <span className={styles.period}>{featuredProject.period}</span>
              </div>

              <div className={styles.cardHeader}>
                <h3 className={styles.featuredTitle}>{featuredProject.title}</h3>
                <div className={styles.links}>
                  {featuredProject.github && (
                    <a
                      href={featuredProject.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={styles.iconAction}
                      aria-label={`${featuredProject.title} GitHub repository`}
                    >
                      <GitHubIcon size={16} />
                      <span>Code</span>
                    </a>
                  )}
                  {featuredProject.link && featuredProject.link !== '#' && (
                    <a
                      href={featuredProject.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={styles.primaryAction}
                    >
                      <span>Live Demo</span>
                      <ArrowUpRight size={15} aria-hidden="true" />
                    </a>
                  )}
                </div>
              </div>

              <p className={styles.description}>{featuredProject.description}</p>

              {featuredProject.highlights && featuredProject.highlights.length > 0 && (
                <ul className={styles.highlights}>
                  {featuredProject.highlights.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              )}
            </div>

            <div className={styles.tags}>
              {featuredProject.technologies.slice(0, 4).map((tech) => (
                <TechTag key={tech} label={tech} variant="accent" />
              ))}
            </div>
          </article>

          {/* Compact Cards */}
          {secondaryProjects.map((proj) => (
            <article key={proj.title} className={styles.card}>
              <div className={styles.cardTop}>
                <div className={styles.compactHeader}>
                  <div className={styles.titleRow}>
                    <FolderGit2 size={17} className={styles.cardIcon} aria-hidden="true" />
                    <h3 className={styles.title}>{proj.title}</h3>
                  </div>
                  <span className={styles.period}>{proj.period}</span>
                </div>

                <p className={styles.description}>{proj.description}</p>
              </div>

              <div className={styles.cardFooter}>
                <div className={styles.tags}>
                  {proj.technologies.slice(0, 4).map((tech) => (
                    <TechTag key={tech} label={tech} />
                  ))}
                </div>

                <div className={styles.links}>
                  {proj.github && (
                    <a
                      href={proj.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={styles.textLink}
                    >
                      <GitHubIcon size={15} />
                      <span>Code</span>
                    </a>
                  )}
                  {proj.link && proj.link !== '#' && (
                    <a
                      href={proj.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={styles.textLink}
                    >
                      <span>Live</span>
                      <ArrowUpRight size={15} aria-hidden="true" />
                    </a>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      </MotionSection>
    </section>
  );
}
