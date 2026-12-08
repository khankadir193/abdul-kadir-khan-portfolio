import { Code2, Layers, Layout, Server, Sparkles, Wrench } from 'lucide-react';
import { SectionTitle, TechTag } from '../SectionComponents';
import MotionSection from '../components/MotionSection';
import { skillsData } from '../data/skillsData';
import styles from './SkillsSection.module.css';

const PRIMARY_SKILLS = new Set([
  'React.js',
  'JavaScript (ES6+)',
  'Redux Toolkit',
  'React Query',
]);

const SKILL_CATEGORIES = [
  { title: 'Frontend Engineering', skills: skillsData.frontendEngineering, Icon: Code2 },
  { title: 'State Management', skills: skillsData.stateManagement, Icon: Layers },
  { title: 'UI Development', skills: skillsData.uiDevelopment, Icon: Layout },
  { title: 'Backend & Database', skills: skillsData.backendDatabase, Icon: Server },
  { title: 'AI Integration', skills: skillsData.aiIntegration, Icon: Sparkles },
  { title: 'Tools & Development', skills: skillsData.toolsDevelopment, Icon: Wrench },
];

export default function SkillsSection() {
  return (
    <section id="skills" className="section-block" aria-labelledby="skills-heading">
      <MotionSection>
        <SectionTitle
          id="skills-heading"
          subtitle="Core React.js and JavaScript engineering skills, paired with state management, UI, backend, and AI tooling."
        >
          Skills
        </SectionTitle>

        <div className={styles.grid}>
          {SKILL_CATEGORIES.map(({ title, skills, Icon }) => (
            <article key={title} className={styles.card}>
              <div className={styles.header}>
                <Icon size={18} className={styles.icon} aria-hidden="true" />
                <h3 className={styles.title}>{title}</h3>
              </div>

              <ul className={styles.list} aria-label={`${title} skills`}>
                {skills.map((skill) => {
                  const label = typeof skill === 'string' ? skill : skill.label;
                  const isPrimary =
                    typeof skill === 'object' && skill !== null && 'primary' in skill
                      ? Boolean(skill.primary)
                      : PRIMARY_SKILLS.has(label);

                  return (
                    <li key={`${title}-${label}`} className={styles.item}>
                      <TechTag label={label} primary={isPrimary} />
                    </li>
                  );
                })}
              </ul>
            </article>
          ))}
        </div>
      </MotionSection>
    </section>
  );
}
