import Image from 'next/image';
import { ArrowRight, Download, Mail } from 'lucide-react';
import { GitHubIcon, LinkedInIcon } from './components/Icons';
import MotionSection from './components/MotionSection';
import styles from './About.module.css';

const STATS = [
  { value: '4+ years', label: 'React.js frontend experience' },
  { value: '10M+ downloads', label: 'StreamKar platform context' },
  { value: 'Top 30%', label: 'of 2,989 in Codex Hackathon' },
  { value: '2 independent apps', label: 'InsightAI & AI Help Desk' },
];

export default function About() {
  return (
    <section id="about" className={styles.hero} aria-labelledby="hero-heading">
      <div className={styles.container}>
        <MotionSection>
          <div className={styles.grid}>
            <div className={styles.content}>
              <div className={styles.statusBadge}>
                <span className={styles.statusDot} aria-hidden="true" />
                <span>Open to work</span>
              </div>

              <h1 id="hero-heading" className={styles.name}>
                Abdul Kadir Khan
              </h1>

              <p className={styles.role}>
                Frontend Engineer | React.js | JavaScript | Next.js
              </p>

              <p className={styles.statement}>
                Frontend Engineer with 4+ years building production React applications, reusable components, REST APIs, state management, and performance-optimized UIs—starting at Unifo, scaling live-streaming modules for StreamKar at Melot Technologies, and engineering financial workflows at FugetronCorp. Expanded independently into full-stack SaaS and AI apps using Node.js, Express.js, PostgreSQL, Supabase, and Groq AI.
              </p>

              <div className={styles.ctaRow}>
                <a href="#projects" className={styles.primaryBtn}>
                  <span>View Projects</span>
                  <ArrowRight size={16} aria-hidden="true" />
                </a>

                <a
                  href="/cv/Kadir-CV.pdf"
                  download="Kadir-CV.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.secondaryBtn}
                >
                  <Download size={16} aria-hidden="true" />
                  <span>Download Resume</span>
                </a>

                <div className={styles.socials}>
                  <a
                    href="https://github.com/khankadir193"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="GitHub"
                    className={styles.socialLink}
                  >
                    <GitHubIcon size={18} />
                  </a>
                  <a
                    href="https://www.linkedin.com/in/abdul-kadir-pathan5439/"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="LinkedIn"
                    className={styles.socialLink}
                  >
                    <LinkedInIcon size={18} />
                  </a>
                  <a
                    href="mailto:abdulkadirk059@gmail.com"
                    aria-label="Email Abdul Kadir Khan"
                    className={styles.socialLink}
                  >
                    <Mail size={18} aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>

            <div className={styles.portraitWrap}>
              <div className={styles.portraitFrame}>
                <Image
                  src="/kadir.png"
                  alt="Abdul Kadir Khan"
                  fill
                  sizes="(max-width: 768px) 180px, 240px"
                  preload
                  className={styles.portraitImage}
                />
              </div>
            </div>
          </div>

          <div className={styles.statsRow} aria-label="Career highlights">
            {STATS.map((stat) => (
              <div key={stat.label} className={styles.statItem}>
                <span className={styles.statValue}>{stat.value}</span>
                <span className={styles.statLabel}>{stat.label}</span>
              </div>
            ))}
          </div>
        </MotionSection>
      </div>
    </section>
  );
}
