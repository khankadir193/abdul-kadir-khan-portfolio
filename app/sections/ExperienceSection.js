import { Briefcase } from 'lucide-react';
import { SectionTitle, TechTag } from '../SectionComponents';
import MotionSection from '../components/MotionSection';
import { experiencesData } from '../data/experiencesData';
import styles from './ExperienceSection.module.css';

export default function ExperienceSection() {
  return (
    <section id="experience" className="section-block" aria-labelledby="experience-heading">
      <MotionSection>
        <SectionTitle
          id="experience-heading"
          subtitle="4+ years of professional React.js frontend engineering, plus independent full-stack development."
        >
          Experience
        </SectionTitle>

        <div className={styles.timeline}>
          {experiencesData.map((exp, index) => (
            <article key={`${exp.company}-${exp.period}`} className={styles.item}>
              <span
                className={`${styles.dot} ${index === 0 ? styles.dotActive : ''}`}
                aria-hidden="true"
              />

              <div className={styles.card}>
                <div className={styles.header}>
                  <div className={styles.roleWrap}>
                    <div className={styles.titleRow}>
                      <Briefcase size={18} className={styles.roleIcon} aria-hidden="true" />
                      <h3 className={styles.title}>{exp.title}</h3>
                    </div>
                    <p className={styles.company}>{exp.company}</p>
                  </div>
                  <span className={styles.period}>{exp.period}</span>
                </div>

                {exp.bullets && exp.bullets.length > 0 && (
                  <ul className={styles.bullets}>
                    {exp.bullets.slice(0, 3).map((bullet) => (
                      <li key={bullet}>{bullet}</li>
                    ))}
                  </ul>
                )}

                {exp.skills && exp.skills.length > 0 && (
                  <div className={styles.tags}>
                    {exp.skills.slice(0, 3).map((skill) => (
                      <TechTag key={skill} label={skill} />
                    ))}
                  </div>
                )}
              </div>
            </article>
          ))}
        </div>
      </MotionSection>
    </section>
  );
}
