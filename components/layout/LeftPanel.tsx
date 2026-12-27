import styles from '../../styles/Home.module.scss';
import ActivationLever from '../interactive/ActivationLever';
import { HUD_EVENTS, emitHud } from '../../lib/hudEvents';

export default function LeftPanel({
  leftPanelAnimated,
  mainVisible,
  leversVisible,
  handleActivateTesseract,
  isTesseractActivated,
  handleDischargeLeverPull,
  isDischarging,
  activeSection,
  handleGlobalBackClick,
  navLinks,
  handleLeftNavLinkClick,
  handleFriendsClick,
  powerLevel,
  isFateTypingActive,
  displayedFateText,
  isEnvParamsTyping,
  displayedEnvParams,
  isInverted,
  drawerOpen = false,
  isStandalone = false,
}) {

  const showBackAndNav =
    leftPanelAnimated && (
      drawerOpen ||
      activeSection === 'content' ||
      activeSection === 'lifeDetail' ||
      activeSection === 'workDetail' ||
      activeSection === 'experienceDetail' ||
      activeSection === 'blog' ||
      activeSection === 'blogDetail' ||
      activeSection === 'friendLinkDetail'
    );

  const showHomeBar = leftPanelAnimated && activeSection === 'home';

  return (
    <div className={`${styles.leftPanel} ${leftPanelAnimated ? styles.animated : ''} ${drawerOpen ? styles.drawerOpen : ''} ${isStandalone ? styles.standaloneHide : ''}`}>
      <div className={styles.topRightDecoration}></div>
      <div className={styles.leverGroup}>
        {mainVisible && (
          <ActivationLever
            onActivate={handleActivateTesseract}
            isActive={isTesseractActivated}
            iconType="discharge"
            isAnimated={leversVisible}
          />
        )}
        {mainVisible && (
          <ActivationLever
            onActivate={handleDischargeLeverPull}
            isActive={isDischarging}
            iconType="drain"
            isAnimated={leversVisible}
          />
        )}
      </div>
    <button
      className={`${styles.globalBackButton} ${showBackAndNav ? styles.visible : ''}`}
      onClick={handleGlobalBackClick}
      data-cursor-label="BACK"
      aria-label="BACK"
      title="Back to home"
    >
    </button>
      <div className={`${styles.globalBackButtonDivider} ${showBackAndNav ? styles.visible : ''}`}></div>
      <div className={`${styles.leftNavLinks} ${showBackAndNav ? styles.visible : ''}`}>
        {navLinks.map((link) => (
          <button
            key={link.label}
            type="button"
            className={styles.leftNavLink}
            onClick={() => handleLeftNavLinkClick(link)}
          >
            {link.label}
          </button>
        ))}
        <button
          type="button"
          className={styles.leftNavLink}
          onClick={handleFriendsClick}
        >
          Friends
        </button>
      </div>
      <div className={styles.powerDisplay} title="Charge to 100% for inverted mode">
        <div className={styles.batteryIcon}>
          {[...Array(5)].map((_, i) => {
            const shouldBeFilled = powerLevel >= (i + 1) * 20;
            const isFilled = (i === 4 && powerLevel === 100) || shouldBeFilled;
            return (
              <span
                key={i}
                className={`${styles.batteryLevelSegment} ${isFilled ? styles.filled : ''}`}
              ></span>
            );
          })}
        </div>
        <span className={styles.powerText}>{powerLevel}%</span>
      </div>
      <div className={styles.logoContainer}></div>
      <div className={`${styles.fateTextContainer} ${isFateTypingActive ? styles.typingActive : ''}`}>
        <span className={styles.fateText}>{displayedFateText}</span>
        <div className={styles.fateLine}></div>
      </div>
      <div className={`${styles.envParamsContainer} ${isEnvParamsTyping ? styles.typingActive : ''} ${leftPanelAnimated ? styles.animated : ''}`}>
        <pre className={styles.envParamsText}>
          {displayedEnvParams}
        </pre>
      </div>

      {showHomeBar && (
        <div className={styles.homeIdentityBar}>
          <div className={styles.homeIdLeft}>
            <span className={styles.homeIdKicker}>{isInverted ? 'OVERLOAD PROTOCOL' : 'SIGNAL ONLINE'}</span>
            <div className={styles.homeIdTitle}>
              <strong>YUEBI</strong>
              <span>STILL SURVIVING IN THE GAP</span>
            </div>
          </div>
          <div className={styles.homeIdActions}>
            <button
              type="button"
              className={styles.homeIdChipPrimary}
              onClick={() => handleLeftNavLinkClick({ label: 'Portfolio', hash: 'works' })}
            >
              PORTFOLIO
            </button>
            <button
              type="button"
              className={styles.homeIdChip}
              onClick={() => emitHud(HUD_EVENTS.toggleTerminal)}
              title="Open Signal Terminal (`)"
            >
              TERMINAL
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
