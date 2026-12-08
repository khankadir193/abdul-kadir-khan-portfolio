import { GitHubIcon, LinkedInIcon } from './components/Icons';
import styles from './Footer.module.css';

const FOOTER_LINKS = [
  { href: '#projects', label: 'Projects' },
  { href: '#experience', label: 'Experience' },
  { href: '#skills', label: 'Skills' },
  { href: '#education', label: 'Education' },
  { href: '#contact', label: 'Contact' },
];

export default function Footer() {
  const currentYear = 2026;

  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <p className={styles.copy}>
          © {currentYear} Abdul Kadir Khan · Frontend Engineer (React.js)
        </p>

        <nav className={styles.nav} aria-label="Footer navigation">
          {FOOTER_LINKS.map((link) => (
            <a key={link.href} href={link.href} className={styles.navLink}>
              {link.label}
            </a>
          ))}
        </nav>

        <div className={styles.socials}>
          <a
            href="https://github.com/khankadir193"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className={styles.socialLink}
          >
            <GitHubIcon size={17} />
          </a>
          <a
            href="https://www.linkedin.com/in/abdul-kadir-pathan5439/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className={styles.socialLink}
          >
            <LinkedInIcon size={17} />
          </a>
        </div>
      </div>
    </footer>
  );
}
