import React from 'react';
import styles from '../../styles/Home.module.scss';
import { useApp } from '../../contexts/AppContext';
import { getProjectCategory } from '../../lib/categories';

const STATUS_LABEL: Record<string, string> = {
  shipped: 'Live',
  wip: 'WIP',
  archived: 'Archived',
};

const ProjectCard = ({ project, onClick }) => {
  const { title, description, tech, link, imageUrl, invertedImageUrl, role, year, isConfidential, liveUrl, status } = project;
  const { isInverted } = useApp();

  const resolvedImageUrl = isInverted && invertedImageUrl ? invertedImageUrl : imageUrl;
  const imageStyle = resolvedImageUrl ? { backgroundImage: `url(${resolvedImageUrl})` } : {};
  const category = getProjectCategory(project);

  const handleCardClick = (e) => {
    if (onClick) {
      onClick(project, e);
    } else if (link && link !== '#') {
      window.open(link, '_blank', 'noopener noreferrer');
    }
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty('--mx', `${e.clientX - rect.left}px`);
    e.currentTarget.style.setProperty('--my', `${e.clientY - rect.top}px`);
  };

  const isClickable = !!onClick || (link && link !== '#');
  const statusLabel = isConfidential ? 'Classified' : STATUS_LABEL[status] || '';
  const visibleTech = (tech || []).slice(0, 4);
  const extraTech = Math.max(0, (tech || []).length - visibleTech.length);

  return (
    <div
      className={`${styles.projectCard} ${isClickable ? styles.clickable : ''} ${isConfidential ? styles.confidentialCard : ''}`}
      onClick={isClickable ? handleCardClick : undefined}
      onMouseMove={handleMouseMove}
      role={isClickable ? 'button' : undefined}
      tabIndex={isClickable ? 0 : undefined}
      data-cursor-no-magnetic
      onKeyDown={isClickable ? (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          handleCardClick(e);
        }
      } : undefined}
    >
      <div className={styles.projectSpotlight} />
      <div className={styles.cardBorderTopLeft}></div>
      <div className={styles.cardBorderBottomRight}></div>

      <div className={styles.projectImageContainer}>
        {isConfidential && !resolvedImageUrl ? (
          <div className={`${styles.projectImagePlaceholder} ${styles.confidentialPlaceholder}`}>
            <svg className={styles.cardLockIcon} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <rect x="4" y="11" width="16" height="10" rx="2.5" />
              <path d="M8 11V7a4 4 0 0 1 8 0v4" />
              <circle cx="12" cy="16" r="1.3" fill="currentColor" />
            </svg>
            <span className={styles.confidentialLabel}>CONFIDENTIAL // REDACTED</span>
          </div>
        ) : (
          <div className={styles.projectImagePlaceholder} style={imageStyle}>
            <div className={styles.imageScanlineOverlay}></div>
          </div>
        )}
        <div className={styles.cardBadgeRow}>
          <span className={styles.cardCatBadge} style={{ '--cat-color': category.color } as React.CSSProperties}>
            {category.label}
          </span>
          {statusLabel && <span className={styles.cardStatusBadge}>{statusLabel}</span>}
        </div>
      </div>

      <div className={styles.projectContent}>
        {(role || year) && (
          <div className={styles.projectMeta}>
            {year && <span className={styles.projectYear}>{year}</span>}
            {role && <span className={styles.projectRole}>{role}</span>}
          </div>
        )}
        <h3 className={styles.projectTitle}>
          <span className={styles.titleBracket}>[</span>{title}<span className={styles.titleBracket}>]</span>
        </h3>
        <p className={styles.projectDescription}>{description}</p>
        <div className={styles.projectTech}>
          {visibleTech.map((item, index) => (
            <span key={index} className={styles.techTag}>{item}</span>
          ))}
          {extraTech > 0 && <span className={styles.techTag}>+{extraTech}</span>}
        </div>
      </div>
      {liveUrl && (
        <a
          href={liveUrl}
          target="_blank"
          rel="noopener noreferrer"
          className={styles.projectLink}
          onClick={(e) => e.stopPropagation()}
          data-cursor-magnetic
        >
          VISIT SITE ↗
        </a>
      )}
      {!liveUrl && !onClick && link && link !== '#' && (
        <a
          href={link}
          target="_blank"
          rel="noopener noreferrer"
          className={styles.projectLink}
          onClick={(e) => e.stopPropagation()}
          data-cursor-magnetic
        >
          VIEW DETAILS ↗
        </a>
      )}
    </div>
  );
};

export default React.memo(ProjectCard);
