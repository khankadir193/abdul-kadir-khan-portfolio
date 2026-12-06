import { Code2, Server, Wrench } from 'lucide-react';
import { SectionTitle, TechTag } from '../SectionComponents';
import MotionSection from '../components/MotionSection';
import { skillsData } from '../data/skillsData';
import styles from './SkillsSection.module.css';

const SKILL_CATEGORIES = [
  { title: 'Frontend', skills: skillsData.frontend.slice(0, 8), Icon: Code2 },
  { title: 'Backend', skills: skillsData.backend.slice(0, 8), Icon: Server },
  { title: 'Tools', skills: skillsData.software.slice(0, 8), Icon: Wrench },
];

export default function SkillsSection() {
  return (
    <section id="skills" className="section-block" aria-labelledby="skills-heading">
      <MotionSection>
        <SectionTitle
          id="skills-heading"
          subtitle="Core technologies used across production frontend and full-stack projects."
        >
          Skills
        </SectionTitle>

        <div className={styles.grid}>
          {SKILL_CATEGORIES.map(({ title, skills, Icon }) => (
            <article key={title} className={styles.card}>
              <div className={styles.header}>
                <Icon size={17} className={styles.icon} aria-hidden="true" />
                <h3 className={styles.title}>{title}</h3>
              </div>

              <div
                className={styles.list}
                role="list"
                aria-label={`${title} skills`}
              >
                {skills.map((skill) => (
                  <TechTag key={`${title}-${skill}`} label={skill} />
                ))}
              </div>
            </article>
          ))}
        </div>
      </MotionSection>
    </section>
  );
}
