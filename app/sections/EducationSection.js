import { GraduationCap } from 'lucide-react';
import { SectionTitle } from '../SectionComponents';
import MotionSection from '../components/MotionSection';
import { educationData } from '../data/educationData';
import styles from './EducationSection.module.css';

export default function EducationSection() {
  return (
    <section id="education" className="section-block" aria-labelledby="education-heading">
      <MotionSection>
        <SectionTitle id="education-heading">Education</SectionTitle>

        <div className={styles.grid}>
          {educationData.map((edu) => (
            <article key={`${edu.institution}-${edu.period}`} className={styles.card}>
              <div className={styles.top}>
                <div className={styles.iconBox}>
                  <GraduationCap size={18} aria-hidden="true" />
                </div>
                <div className={styles.meta}>
                  <div className={styles.header}>
                    <h3 className={styles.degree}>{edu.degree}</h3>
                    <span className={styles.period}>{edu.period}</span>
                  </div>
                  <p className={styles.institution}>{edu.institution}</p>
                </div>
              </div>
              {edu.cgpa && <p className={styles.cgpa}>{edu.cgpa}</p>}
            </article>
          ))}
        </div>
      </MotionSection>
    </section>
  );
}
