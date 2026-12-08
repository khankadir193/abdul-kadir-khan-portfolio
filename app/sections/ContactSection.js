'use client';

import { useState } from 'react';
import { Mail, Download, ArrowUpRight, MapPin } from 'lucide-react';
import { GitHubIcon, LinkedInIcon } from '../components/Icons';
import { SectionTitle } from '../SectionComponents';
import MotionSection from '../components/MotionSection';
import styles from './ContactSection.module.css';

export default function ContactSection() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });
  const [errors, setErrors] = useState({});
  // 'idle' | 'submitting' | 'success' | 'error'
  const [status, setStatus] = useState('idle');
  const [serverMessage, setServerMessage] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const validateForm = () => {
    const newErrors = {};
    if (!formData.name.trim()) newErrors.name = 'Name is required';
    const emailTrimmed = formData.email.trim();
    if (!emailTrimmed) {
      newErrors.email = 'Email is required';
    } else {
      // Linear-time check — mirrors server-side isValidEmail (no backtracking regex)
      const at = emailTrimmed.indexOf('@');
      const validEmail =
        at > 0 &&
        at === emailTrimmed.lastIndexOf('@') &&
        !/\s/.test(emailTrimmed) &&
        (() => {
          const domain = emailTrimmed.slice(at + 1);
          const dot = domain.lastIndexOf('.');
          return dot > 0 && dot < domain.length - 1;
        })();
      if (!validEmail) newErrors.email = 'Email is invalid';
    }
    if (!formData.message.trim()) newErrors.message = 'Message is required';
    return newErrors;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const newErrors = validateForm();
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    if (status === 'submitting') return;

    setStatus('submitting');
    setServerMessage('');

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: formData.name.trim(),
          email: formData.email.trim(),
          message: formData.message.trim(),
        }),
      });

      const data = await response.json();

      if (response.ok && data.success) {
        setStatus('success');
        setServerMessage(data.message || "Message sent! I'll get back to you soon.");
        setFormData({ name: '', email: '', message: '' });
      } else {
        setStatus('error');
        setServerMessage(
          data.message || 'Something went wrong. Please try again or email directly.'
        );
        if (data.errors) {
          setErrors((prev) => ({ ...prev, ...data.errors }));
        }
      }
    } catch {
      setStatus('error');
      setServerMessage(
        'Network error — please check your connection or email abdulkadirk059@gmail.com directly.'
      );
    }
  };

  return (
    <section id="contact" className="section-block" aria-labelledby="contact-heading">
      <MotionSection>
        <SectionTitle
          id="contact-heading"
          subtitle="Open to React.js Frontend Engineer roles (4+ years) and product-focused teams. Feel free to reach out."
        >
          Contact
        </SectionTitle>

        <div className={styles.grid}>
          {/* Left — Direct links */}
          <div className={styles.infoCard}>
            <div className={styles.infoTop}>
              <h3 className={styles.cardHeading}>Connect directly</h3>
              <p className={styles.cardNote}>
                Prefer email or LinkedIn? Reach out anytime and I&apos;ll respond promptly.
              </p>

              <div className={styles.linkList}>
                <a
                  href="mailto:abdulkadirk059@gmail.com"
                  className={styles.contactRow}
                >
                  <Mail size={17} className={styles.rowIcon} aria-hidden="true" />
                  <span className={styles.rowText}>abdulkadirk059@gmail.com</span>
                  <ArrowUpRight size={15} className={styles.rowArrow} aria-hidden="true" />
                </a>

                <a
                  href="https://www.linkedin.com/in/abdul-kadir-pathan5439/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.contactRow}
                >
                  <LinkedInIcon size={17} className={styles.rowIcon} />
                  <span className={styles.rowText}>LinkedIn</span>
                  <ArrowUpRight size={15} className={styles.rowArrow} aria-hidden="true" />
                </a>

                <a
                  href="https://github.com/khankadir193"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.contactRow}
                >
                  <GitHubIcon size={17} className={styles.rowIcon} />
                  <span className={styles.rowText}>GitHub</span>
                  <ArrowUpRight size={15} className={styles.rowArrow} aria-hidden="true" />
                </a>

                <div className={styles.locationRow}>
                  <MapPin size={17} className={styles.rowIcon} aria-hidden="true" />
                  <span className={styles.rowText}>Mumbai, India · Remote / Relocation</span>
                </div>
              </div>
            </div>

            <a
              href="/cv/Kadir-CV.pdf"
              download="Kadir-CV.pdf"
              className={styles.resumeBtn}
              target="_blank"
              rel="noopener noreferrer"
            >
              <Download size={16} aria-hidden="true" />
              <span>Download Resume</span>
            </a>
          </div>

          {/* Right — Contact Form */}
          <form onSubmit={handleSubmit} className={styles.formCard} noValidate>
            <div className={styles.formGroup}>
              <label className={styles.formLabel} htmlFor="contact-name">
                Name
              </label>
              <input
                id="contact-name"
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                className={styles.formInput}
                placeholder="Your name"
                autoComplete="name"
              />
              {errors.name && (
                <span className={styles.errorText} role="alert">
                  {errors.name}
                </span>
              )}
            </div>

            <div className={styles.formGroup}>
              <label className={styles.formLabel} htmlFor="contact-email">
                Email
              </label>
              <input
                id="contact-email"
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                className={styles.formInput}
                placeholder="you@company.com"
                autoComplete="email"
              />
              {errors.email && (
                <span className={styles.errorText} role="alert">
                  {errors.email}
                </span>
              )}
            </div>

            <div className={styles.formGroup}>
              <label className={styles.formLabel} htmlFor="contact-message">
                Message
              </label>
              <textarea
                id="contact-message"
                name="message"
                value={formData.message}
                onChange={handleChange}
                className={styles.formTextarea}
                placeholder="Tell me about the role or project..."
                rows={4}
              />
              {errors.message && (
                <span className={styles.errorText} role="alert">
                  {errors.message}
                </span>
              )}
            </div>

            <button
              type="submit"
              disabled={status === 'submitting'}
              className={styles.submitButton}
            >
              {status === 'submitting' ? 'Sending...' : 'Send Message'}
            </button>

            {status === 'success' && (
              <div className={styles.successMessage} role="status">
                {serverMessage}
              </div>
            )}
            {status === 'error' && (
              <div className={styles.errorMessage} role="alert">
                {serverMessage}
              </div>
            )}
          </form>
        </div>
      </MotionSection>
    </section>
  );
}
