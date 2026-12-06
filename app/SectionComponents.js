import styles from './SectionComponents.module.css';

export const SectionTitle = ({ children, subtitle, ...props }) => (
  <div className={styles.sectionHeader}>
    <h2 className={styles.sectionTitle} {...props}>
      {children}
    </h2>
    {subtitle && <p className={styles.sectionSubtitle}>{subtitle}</p>}
  </div>
);

export const TechTag = ({ label, variant = 'outline', primary = false }) => (
  <span
    className={`${styles.techTag} ${
      primary || variant === 'accent' ? styles.accent : ''
    }`}
  >
    {label}
  </span>
);

export const SurfaceCard = ({ children, className = '' }) => (
  <div className={`${styles.card} ${className}`}>{children}</div>
);

export const NeonCard = SurfaceCard;

const SectionComponents = {
  SectionTitle,
  TechTag,
  SurfaceCard,
  NeonCard,
};

export default SectionComponents;
