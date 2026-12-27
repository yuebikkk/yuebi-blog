import { forwardRef, useMemo, useState, type Ref, type RefObject } from 'react';
import styles from '../../styles/Home.module.scss';
import ProjectCard from '../cards/ProjectCard';
import SkillTree from '../shared/SkillTree';
import SectionHeader from '../shared/SectionHeader';
import { CATEGORY_MAP, getProjectCategory, type CategoryInfo } from '../../lib/categories';
import type { Project, SkillCategory } from '../../types';

interface WorksSectionProps {
  worksSectionRef: RefObject<HTMLDivElement>;
  activeWorkTab: string;
  handleWorkTabClick: (tab: string) => void;
  workContentAreaRef: RefObject<HTMLDivElement>;
  webTabRef: RefObject<HTMLDivElement>;
  gameTabRef: RefObject<HTMLDivElement>;
  webProjects: Project[];
  gameProjects: Project[];
  earlyProjects: Project[];
  handleWorkItemClick: (project: Project, e: React.MouseEvent) => void;
  skillCategories: SkillCategory[];
}

const CATEGORY_ORDER: CategoryInfo['id'][] = ['network', 'system', 'frontend', 'life'];

const WorksSection = forwardRef(function WorksSection({
  worksSectionRef,
  activeWorkTab,
  handleWorkTabClick,
  workContentAreaRef,
  webTabRef,
  gameTabRef,
  webProjects,
  gameProjects,
  earlyProjects,
  handleWorkItemClick,
  skillCategories,
}: WorksSectionProps, ref: Ref<HTMLDivElement>) {
  const [earlyExpanded, setEarlyExpanded] = useState(false);
  const [skillsExpanded, setSkillsExpanded] = useState(true);
  const [categoryFilter, setCategoryFilter] = useState<'all' | CategoryInfo['id']>('all');

  const availableCats = useMemo(() => {
    const present = new Set(webProjects.map(p => getProjectCategory(p).id));
    return CATEGORY_ORDER.filter(id => present.has(id));
  }, [webProjects]);

  const filteredWeb = useMemo(
    () => categoryFilter === 'all' ? webProjects : webProjects.filter(p => getProjectCategory(p).id === categoryFilter),
    [webProjects, categoryFilter]
  );

  return (
    <div id="works-section" ref={worksSectionRef} className={`${styles.contentSection} ${styles.worksSection}`}>
      <SectionHeader
        code="SEC-01"
        title="PORTFOLIO"
        enTitle="WORKS ARCHIVE"
        desc="Campus network infrastructure, desktop tools and interface experiments."
        meta={`${webProjects.length} PROJECTS`}
      />

      {gameProjects.length > 0 && (
        <div className={styles.workTabButtons}>
          <button
            className={`${styles.workTabButton} ${activeWorkTab === 'web' ? styles.activeTab : ''}`}
            onClick={() => handleWorkTabClick('web')}
          >
            Web
          </button>
          <button
            className={`${styles.workTabButton} ${activeWorkTab === 'game' ? styles.activeTab : ''}`}
            onClick={() => handleWorkTabClick('game')}
          >
            Game
          </button>
        </div>
      )}

      {availableCats.length > 1 && (
        <div className={styles.workTabButtons} role="group" aria-label="Filter by category">
          <button
            type="button"
            className={`${styles.workTabButton} ${categoryFilter === 'all' ? styles.activeTab : ''}`}
            onClick={() => setCategoryFilter('all')}
          >
            All
          </button>
          {availableCats.map(id => {
            const cat = CATEGORY_MAP[id];
            return (
              <button
                key={id}
                type="button"
                className={`${styles.workTabButton} ${categoryFilter === id ? styles.activeTab : ''}`}
                style={{ '--cat-color': cat.color } as React.CSSProperties}
                onClick={() => setCategoryFilter(prev => prev === id ? 'all' : id)}
              >
                {cat.label}
              </button>
            );
          })}
        </div>
      )}

      <div ref={workContentAreaRef} className={styles.workContentArea}>
        <div ref={webTabRef} className={`${styles.workTabContent} ${activeWorkTab === 'web' ? styles.activeWorkContent : ''}`}>
          <div className={styles.projectGrid}>
            {filteredWeb.map(project => (
              <ProjectCard
                key={project.id}
                project={project}
                onClick={handleWorkItemClick}
              />
            ))}
          </div>
          {filteredWeb.length === 0 && (
            <p style={{ opacity: 0.6, fontSize: 13 }}>No projects in this category.</p>
          )}
        </div>
        {gameProjects.length > 0 && (
          <div ref={gameTabRef} className={`${styles.workTabContent} ${activeWorkTab === 'game' ? styles.activeWorkContent : ''}`}>
            <div className={styles.projectGrid}>
              {gameProjects.map(project => (
                <ProjectCard
                  key={project.id}
                  project={project}
                  onClick={handleWorkItemClick}
                />
              ))}
            </div>
          </div>
        )}
      </div>

      {earlyProjects.length > 0 && (
        <div className={styles.earlySection}>
          <button
            type="button"
            className={`${styles.earlySectionToggle} ${earlyExpanded ? styles.expanded : ''}`}
            onClick={() => setEarlyExpanded(prev => !prev)}
          >
            <span className={styles.earlySectionToggleIcon}>{earlyExpanded ? '▾' : '▸'}</span>
            <span>Early Archive</span>
            <span className={styles.earlySectionCount}>{earlyProjects.length}</span>
          </button>
          <div className={`${styles.earlySectionContent} ${earlyExpanded ? styles.expanded : ''}`}>
            <div className={styles.projectGrid}>
              {earlyProjects.map(project => (
                <ProjectCard
                  key={project.id}
                  project={project}
                  onClick={handleWorkItemClick}
                />
              ))}
            </div>
          </div>
        </div>
      )}

      <div className={styles.earlySection}>
        <button
          type="button"
          className={`${styles.earlySectionToggle} ${skillsExpanded ? styles.expanded : ''}`}
          onClick={() => setSkillsExpanded(prev => !prev)}
        >
          <span className={styles.earlySectionToggleIcon}>{skillsExpanded ? '▾' : '▸'}</span>
          <span>Skill Matrix</span>
          <span className={styles.earlySectionCount}>
            {skillCategories.reduce((sum, cat) => sum + cat.skills.length, 0)} skills
          </span>
        </button>
        <div className={`${styles.earlySectionContent} ${skillsExpanded ? styles.expanded : ''}`}>
          <SkillTree categories={skillCategories} expanded={skillsExpanded} />
        </div>
      </div>
    </div>
  );
});

export default WorksSection;
