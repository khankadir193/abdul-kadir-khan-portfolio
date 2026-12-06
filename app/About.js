import Image from 'next/image';
import { ArrowRight, Download, Mail } from 'lucide-react';
import { GitHubIcon, LinkedInIcon } from './components/Icons';
import MotionSection from './components/MotionSection';
import styles from './About.module.css';

const STATS = [
  { value: '4+ years', label: 'Frontend engineering' },
  { value: '10M+ downloads', label: 'StreamKar live-streaming platform' },
  { value: 'Top 30%', label: 'of 2,989 in OpenAI × NamasteDev Codex Hackathon 2026' },
  { value: '2 full-stack apps', label: 'InsightAI & AI Help Desk' },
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
                Frontend Engineer · React.js,JavaScript, Next.js &amp; TypeScript
              </p>

              <p className={styles.statement}>
                Frontend Engineer with 4+ years of React.js experience across fintech, live-streaming and SaaS products. Builds full-stack apps with Node.js, Express and PostgreSQL, including an AI help desk powered by Groq.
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
                  src="/kadir.jpeg"
                  alt="Abdul Kadir Khan"
                  fill
                  sizes="(max-width: 768px) 144px, 192px"
                  priority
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
