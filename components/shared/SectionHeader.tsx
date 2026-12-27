import styles from './SectionHeader.module.scss';

interface SectionHeaderProps {
  code: string;
  title: string;
  enTitle?: string;
  desc?: string;
  meta?: string;
}

export default function SectionHeader({ code, title, enTitle, desc, meta }: SectionHeaderProps) {
  return (
    <div className={styles.sectionHeader}>
      <div className={styles.kickerRow}>
        <span className={styles.kickerDot} />
        <span className={styles.code}>{code}</span>
        {enTitle && !code.includes(enTitle) && <span className={styles.enTitle}>// {enTitle}</span>}
      </div>
      <div className={styles.titleRow}>
        <h3 className={styles.title}>{title}</h3>
        {meta && <span className={styles.meta}>{meta}</span>}
      </div>
      {desc && <p className={styles.desc}>{desc}</p>}
    </div>
  );
}
