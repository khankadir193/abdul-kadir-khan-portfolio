'use client';

import { useState, useEffect, useRef, useCallback } from 'react';
import { Sun, Moon, Menu, X, Download } from 'lucide-react';
import { useTheme } from './components/ThemeProvider';
import { lockScroll, unlockScroll } from './utils/scrollLock';
import styles from './Navbar.module.css';

const NAV_ITEMS = [
  { id: 'projects', label: 'Projects' },
  { id: 'experience', label: 'Experience' },
  { id: 'skills', label: 'Skills' },
  { id: 'education', label: 'Education' },
  { id: 'contact', label: 'Contact' },
];

export default function Navbar() {
  const [activeSection, setActiveSection] = useState('about');
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { theme, mounted, toggleTheme } = useTheme();
  const themeLabel = `Switch to ${(mounted ? theme : 'dark') === 'dark' ? 'light' : 'dark'} theme`;
  const intersectingSections = useRef(new Map());

  const closeMenu = useCallback(() => {
    setIsMenuOpen(false);
  }, []);

  useEffect(() => {
    const ids = ['about', ...NAV_ITEMS.map((item) => item.id)];
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            intersectingSections.current.set(entry.target.id, entry);
          } else {
            intersectingSections.current.delete(entry.target.id);
          }
        });

        let closest = null;
        let minDistance = Infinity;

        intersectingSections.current.forEach((entry, id) => {
          const distance = Math.abs(entry.boundingClientRect.top);
          if (distance < minDistance) {
            minDistance = distance;
            closest = id;
          }
        });

        if (closest) {
          setActiveSection(closest);
        }
      },
      {
        rootMargin: '-80px 0px -55% 0px',
        threshold: 0,
      }
    );

    const sections = ids.map((id) => document.getElementById(id)).filter(Boolean);
    sections.forEach((section) => observer.observe(section));

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!isMenuOpen) return;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        e.stopPropagation();
        closeMenu();
      }
    };
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [isMenuOpen, closeMenu]);

  useEffect(() => {
    if (isMenuOpen) {
      lockScroll();
      return () => unlockScroll();
    }
  }, [isMenuOpen]);

  const handleNavClick = useCallback(
    (e, id) => {
      e.preventDefault();
      closeMenu();
      setActiveSection(id);
      const section = document.getElementById(id);
      if (section) {
        section.scrollIntoView({ behavior: 'smooth' });
        window.history.replaceState(null, null, `#${id}`);
      }
    },
    [closeMenu]
  );

  return (
    <>
      <nav className={styles.navbar} role="navigation" aria-label="Main navigation">
        <div className={styles.inner}>
          <a
            href="#about"
            className={styles.brand}
            onClick={(e) => handleNavClick(e, 'about')}
          >
            Abdul Kadir Khan
          </a>

          <div className={styles.desktopNav}>
            <ul className={styles.navLinks}>
              {NAV_ITEMS.map((item) => (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    className={`${styles.navLink} ${
                      activeSection === item.id ? styles.active : ''
                    }`}
                    onClick={(e) => handleNavClick(e, item.id)}
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>

            <div className={styles.actions}>
              <button
                type="button"
                className={styles.themeBtn}
                onClick={toggleTheme}
                aria-label={themeLabel}
              >
                <Sun size={16} className={styles.sunIcon} aria-hidden="true" />
                <Moon size={16} className={styles.moonIcon} aria-hidden="true" />
              </button>

              <a
                href="/cv/Kadir-CV.pdf"
                download="Kadir-CV.pdf"
                className={styles.resumeBtn}
                target="_blank"
                rel="noopener noreferrer"
              >
                <Download size={16} aria-hidden="true" />
                <span>Resume</span>
              </a>
            </div>
          </div>

          <div className={styles.mobileActions}>
            <button
              type="button"
              className={styles.themeBtn}
              onClick={toggleTheme}
              aria-label={themeLabel}
            >
              <Sun size={16} className={styles.sunIcon} aria-hidden="true" />
              <Moon size={16} className={styles.moonIcon} aria-hidden="true" />
            </button>

            <button
              type="button"
              className={styles.menuBtn}
              onClick={() => setIsMenuOpen((prev) => !prev)}
              aria-label={isMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={isMenuOpen}
            >
              {isMenuOpen ? <X size={18} aria-hidden="true" /> : <Menu size={18} aria-hidden="true" />}
            </button>
          </div>
        </div>

        {isMenuOpen && (
          <div className={styles.mobilePanel}>
            <ul className={styles.mobileList}>
              {NAV_ITEMS.map((item) => (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    className={`${styles.mobileLink} ${
                      activeSection === item.id ? styles.mobileActive : ''
                    }`}
                    onClick={(e) => handleNavClick(e, item.id)}
                  >
                    {item.label}
                  </a>
                </li>
              ))}
              <li>
                <a
                  href="/cv/Kadir-CV.pdf"
                  download="Kadir-CV.pdf"
                  className={styles.mobileResumeBtn}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={closeMenu}
                >
                  <Download size={16} aria-hidden="true" />
                  <span>Download Resume</span>
                </a>
              </li>
            </ul>
          </div>
        )}
      </nav>

      {isMenuOpen && (
        <div
          className={styles.overlay}
          onClick={closeMenu}
          aria-hidden="true"
        />
      )}
    </>
  );
}
