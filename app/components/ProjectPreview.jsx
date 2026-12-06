import fs from 'node:fs';
import path from 'node:path';
import Image from 'next/image';
import styles from './ProjectPreview.module.css';

const BAR_HEIGHTS = ['42%', '68%', '52%', '86%', '64%', '94%'];

function getConventionImagePath(title) {
  const slug = title
    .split(',')[0]
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
  return slug ? `/projects/${slug}.png` : null;
}

function resolveImageSource(project) {
  const candidate =
    typeof project.image === 'string' && project.image.trim()
      ? project.image.trim()
      : getConventionImagePath(project.title);

  if (!candidate) return null;
  if (candidate.startsWith('http://') || candidate.startsWith('https://')) {
    return candidate;
  }

  const relativePath = candidate.startsWith('/') ? candidate.slice(1) : candidate;
  const absolutePath = path.join(process.cwd(), 'public', relativePath);
  try {
    return fs.existsSync(absolutePath) ? `/${relativePath}` : null;
  } catch {
    return null;
  }
}

function getLiveDomain(url) {
  if (!url || url === '#') return null;
  try {
    return new URL(url).hostname;
  } catch {
    return url.replace(/^https?:\/\//, '').split('/')[0] || null;
  }
}

function getPreviewAlt(project) {
  if (project.imageAlt) return project.imageAlt;
  const shortName = project.title.split(',')[0].trim();
  if (shortName.toLowerCase().includes('insightai')) {
    return 'InsightAI dashboard showing KPI cards and charts';
  }
  if (shortName.toLowerCase().includes('help desk')) {
    return 'AI Help Desk dashboard showing support tickets and workflows';
  }
  return `${shortName} application dashboard preview`;
}

export default function ProjectPreview({ project, priority = false }) {
  const imageSrc = resolveImageSource(project);
  const domain = getLiveDomain(project.link);
  const shortTitle = project.title.split(',')[0].trim();
  const hasLiveLink = Boolean(project.link && project.link !== '#');

  const frameContent = (
    <div className={styles.frame}>
      <div className={styles.topBar} aria-hidden="true">
        <div className={styles.dots}>
          <span className={styles.dot} />
          <span className={styles.dot} />
          <span className={styles.dot} />
        </div>
        {domain && <span className={styles.urlPill}>{domain}</span>}
      </div>

      <div className={styles.mediaWrap}>
        {imageSrc ? (
          <Image
            src={imageSrc}
            alt={getPreviewAlt(project)}
            width={1600}
            height={900}
            sizes="(max-width: 900px) 100vw, 340px"
            quality={85}
            preload={priority}
            className={styles.screenshot}
          />
        ) : (
          <div className={styles.fallback} aria-hidden="true">
            <div className={styles.statRow}>
              <div className={styles.statTile}>
                <span className={styles.statLabel} />
                <span className={styles.statValue} />
              </div>
              <div className={styles.statTile}>
                <span className={styles.statLabel} />
                <span className={styles.statValue} />
              </div>
              <div className={styles.statTile}>
                <span className={styles.statLabel} />
                <span className={styles.statValue} />
              </div>
            </div>

            <div className={styles.chartRow}>
              <div className={styles.barChart}>
                {BAR_HEIGHTS.map((height, idx) => (
                  <span
                    key={idx}
                    className={styles.bar}
                    style={{ height }}
                  />
                ))}
              </div>

              <div className={styles.lineChart}>
                <span className={styles.gridLine} />
                <span className={styles.gridLine} />
                <span className={styles.gridLine} />
                <span className={styles.trendTrack}>
                  <span className={styles.trendSegmentA} />
                  <span className={styles.trendSegmentB} />
                  <span className={styles.trendSegmentC} />
                </span>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );

  if (hasLiveLink) {
    return (
      <a
        href={project.link}
        target="_blank"
        rel="noopener noreferrer"
        className={styles.previewLink}
        aria-label={`Open ${shortTitle} live demo`}
      >
        {frameContent}
      </a>
    );
  }

  return <div className={styles.previewStatic}>{frameContent}</div>;
}
