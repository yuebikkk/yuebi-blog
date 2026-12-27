import { useEffect, useState, type RefObject } from 'react';
import styles from './SectionRail.module.scss';

interface RailItem {
  id: string;
  label: string;
  code: string;
}

interface SectionRailProps {
  scrollContainerRef: RefObject<HTMLDivElement>;
  items: RailItem[];
}

export default function SectionRail({ scrollContainerRef, items }: SectionRailProps) {
  const [activeId, setActiveId] = useState(items[0]?.id || '');
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const container = scrollContainerRef.current;
    if (!container) return;

    const update = () => {
      const maxScroll = container.scrollHeight - container.clientHeight;
      setProgress(maxScroll > 0 ? Math.min(1, Math.max(0, container.scrollTop / maxScroll)) : 0);

      const containerTop = container.getBoundingClientRect().top;
      let current = items[0]?.id || '';
      for (const item of items) {
        const el = document.getElementById(`section-${item.id}`);
        if (el && el.getBoundingClientRect().top - containerTop <= container.clientHeight * 0.38) {
          current = item.id;
        }
      }
      setActiveId(current);
    };

    update();
    container.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    return () => {
      container.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, [scrollContainerRef, items]);

  const jumpTo = (id: string) => {
    const container = scrollContainerRef.current;
    const el = document.getElementById(`section-${id}`);
    if (!container || !el) return;
    const top = el.getBoundingClientRect().top - container.getBoundingClientRect().top + container.scrollTop;
    container.scrollTo({ top, behavior: 'smooth' });
  };

  return (
    <aside className={styles.rail} aria-label="板块导航">
      <div className={styles.progressTrack}>
        <div className={styles.progressFill} style={{ transform: `scaleY(${progress})` }} />
      </div>
      <div className={styles.items}>
        {items.map((item) => {
          const isActive = activeId === item.id;
          return (
            <button
              key={item.id}
              type="button"
              className={`${styles.railItem} ${isActive ? styles.active : ''}`}
              onClick={() => jumpTo(item.id)}
            >
              <span className={styles.itemLabel}>{item.label}</span>
              <span className={styles.itemDot} />
            </button>
          );
        })}
      </div>
      <span className={styles.percent}>{Math.round(progress * 100)}%</span>
    </aside>
  );
}
