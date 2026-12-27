import { useState } from 'react';
import styles from '../../styles/Home.module.scss';
import ProjectCard from '../cards/ProjectCard';
import SectionHeader from '../shared/SectionHeader';
import PixelArtBoard from '../interactive/PixelArtBoard';

export default function LifeSection({
  lifeSectionRef,
  activeSection,
  activeLifeTab,
  handleLifeTabClick,
  lifeContentAreaRef,
  lifeGameTabRef,
  lifeTravelTabRef,
  lifeArtTabRef,
  lifeOtherTabRef,
  gameData,
  travelData,
  otherData,
  handleLifeItemClick,
}) {
  const alsoPlayGames = [
    { name: 'The Binding of Isaac: Rebirth', tag: 'Roguelike' },
    { name: 'Terraria', tag: 'Sandbox' },
    { name: 'Stardew Valley', tag: 'Cozy' },
    { name: 'Warframe', tag: 'Grind' },
    { name: 'Deep Rock Galactic', tag: 'Co-op' },
    { name: 'Slay the Spire', tag: 'Deckbuilder' },
    { name: 'Stellaris', tag: 'Strategy' },
    { name: 'RimWorld', tag: 'Narrative' },
  ];

  const [alsoPlayExpanded, setAlsoPlayExpanded] = useState(true);

  const tabs = [
    { id: 'game', label: 'Game', count: gameData.length },
    { id: 'travel', label: 'Travel', count: travelData.length },
    { id: 'art', label: 'Art', count: '16×16' },
    { id: 'other', label: 'Other', count: otherData.length },
  ];

  return (
    <div
      id="life-section"
      ref={lifeSectionRef}
      className={`${styles.contentSection} ${styles.lifeSection} ${activeSection === 'lifeDetail' ? styles.detailActive : ''}`}
    >
      <SectionHeader
        code="SEC-04"
        title="LIFE"
        enTitle="OFFLINE BUFFER"
        desc="Servers, campus corners and pixel signals drawn between classes."
        meta="OFFLINE BUFFER"
      />

      <div className={styles.lifeTabButtons}>
        {tabs.map(tab => (
          <button
            key={tab.id}
            type="button"
            className={`${styles.lifeTabButton} ${activeLifeTab === tab.id ? styles.activeTab : ''}`}
            onClick={() => handleLifeTabClick(tab.id)}
          >
            {tab.label}
          </button>
        ))}
      </div>

      <div ref={lifeContentAreaRef} className={styles.lifeContentArea}>
        <div ref={lifeGameTabRef} className={`${styles.lifeTabContent} ${activeLifeTab === 'game' ? styles.activeContent : ''}`}>
          <div className={styles.gameGrid}>
            {gameData.map(game => (
              <ProjectCard
                key={game.id}
                project={game}
                onClick={handleLifeItemClick}
              />
            ))}
          </div>
          <div className={styles.earlySection}>
            <button
              type="button"
              className={`${styles.earlySectionToggle} ${alsoPlayExpanded ? styles.expanded : ''}`}
              onClick={() => setAlsoPlayExpanded(prev => !prev)}
            >
              <span className={styles.earlySectionToggleIcon}>{alsoPlayExpanded ? '▾' : '▸'}</span>
              <span>More games I play</span>
              <span className={styles.earlySectionCount}>{alsoPlayGames.length}</span>
            </button>
            <div className={`${styles.earlySectionContent} ${alsoPlayExpanded ? styles.expanded : ''}`}>
              <div className={styles.smallGameGrid}>
                {alsoPlayGames.map((game) => (
                  <div key={game.name} className={styles.smallGameCard} title={game.tag}>
                    <span>{game.name}</span>
                    <em>{game.tag}</em>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div ref={lifeTravelTabRef} className={`${styles.lifeTabContent} ${activeLifeTab === 'travel' ? styles.activeContent : ''}`}>
          <div className={styles.travelGrid}>
            {travelData.map(place => (
              <ProjectCard
                key={place.id}
                project={place}
                onClick={handleLifeItemClick}
              />
            ))}
          </div>
        </div>

        <div ref={lifeArtTabRef} className={`${styles.lifeTabContent} ${activeLifeTab === 'art' ? styles.activeContent : ''}`}>
          <p style={{ fontFamily: 'var(--font-cn)', fontSize: 12.5, opacity: 0.78, marginBottom: 14, lineHeight: 1.7 }}>
            Drawing, music and interface design — sketch on this 16×16 board and export your pixel signal as PNG.
          </p>
          <PixelArtBoard />
        </div>

        <div ref={lifeOtherTabRef} className={`${styles.lifeTabContent} ${activeLifeTab === 'other' ? styles.activeContent : ''}`}>
          <div className={styles.gameGrid}>
            {otherData.map(item => (
              <ProjectCard
                key={item.id}
                project={item}
                onClick={handleLifeItemClick}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
