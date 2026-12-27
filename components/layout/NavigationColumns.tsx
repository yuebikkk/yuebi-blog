import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import styles from '../../styles/Home.module.scss';
import VerticalShinyText from '../shared/VerticalShinyText';
import ActivationLever from '../interactive/ActivationLever';
import { useApp } from '../../contexts/AppContext';

const SECTION_META = [
  { en: 'PORTFOLIO', code: 'SEC-01', desc: 'Student directory, campus VPN relay and interface experiments.', badge: 'ARCHIVE' },
  { en: 'EXPERIENCE', code: 'SEC-02', desc: 'Timeline slices from classroom maintenance to campus intranets.', badge: 'TIMELINE' },
  { en: 'BLOG', code: 'SEC-03', desc: 'Surviving in the Gap series, networking notes and AI thoughts.', badge: 'SIGNAL LOG' },
  { en: 'LIFE', code: 'SEC-04', desc: 'Minecraft servers, games and small creative signals off-screen.', badge: 'BUFFER' },
  { en: 'CONTACT', code: 'SEC-05', desc: 'Send an uplink or lock onto a radar channel to reach me.', badge: 'UPLINK' },
  { en: 'ABOUT', code: 'SEC-06', desc: 'Telemetry, runtime status and the readme of this terminal.', badge: 'README' },
];

const STREAM_GLYPHS = ['0', '1', 'A', 'F', '7', '3', 'E', 'B', '9', 'C', '5', 'D'];

export interface HomePreviewData {
  postCount: number;
  projectCount: number;
  latestPostTitle: string;
  latestPostDate: string;
}

interface PreviewState {
  index: number;
  left: number;
  top: number;
}

export default function NavigationColumns({
  activeSection,
  linesAnimated,
  pulsingNormalIndices,
  pulsingReverseIndices,
  textVisible,
  animationsComplete,
  isInverted,
  columnPhase,
  randomHudTexts,
  branchText1,
  branchText2,
  branchText3,
  branchText4,
  handleColumnClick,
  handleColumnMouseEnter,
  handleColumnMouseLeave,
  previewData,
}: {
  previewData?: HomePreviewData;
  [key: string]: any;
}) {
  const {
    handleActivateTesseract, isTesseractActivated,
    handleDischargeLeverPull, isDischarging,
    leversVisible, mainVisible, powerLevel,
    displayedFateText, isFateTypingActive,
  } = useApp();

  const rightPanelRef = useRef<HTMLDivElement>(null);
  const [preview, setPreview] = useState<PreviewState | null>(null);

  const openPreview = (index: number, el: HTMLElement) => {
    if (window.matchMedia('(max-width: 1023px)').matches) return;
    const rect = el.getBoundingClientRect();
    const cardW = 256;
    const left = Math.max(16, Math.min(window.innerWidth - cardW - 16, rect.left + rect.width / 2 - cardW / 2));
    const top = Math.max(80, Math.min(window.innerHeight - 240, rect.bottom - 248));
    setPreview({ index, left, top });
  };

  useEffect(() => {
    if (!mainVisible) return;
    const isMobile = window.matchMedia('(max-width: 767px)').matches;
    if (!isMobile || !rightPanelRef.current) return;

    const panel = rightPanelRef.current;
    const mobilePanel = panel.querySelector(`.${styles.mobilePanel}`);
    const columns = panel.querySelectorAll(`.${styles.column}`);

    const tl = gsap.timeline();

    if (mobilePanel) {
      gsap.set(mobilePanel, { opacity: 0, y: -12 });
      tl.to(mobilePanel, { opacity: 1, y: 0, duration: 0.4, ease: 'power2.out' }, 0);
    }

    columns.forEach((col, i) => {
      gsap.set(col, { opacity: 0, x: 30, scale: 0.97 });
      tl.to(col, {
        opacity: 1, x: 0, scale: 1,
        duration: 0.35, ease: 'power2.out',
      }, 0.2 + i * 0.09);
    });

    return () => {
      tl.kill();
      if (mobilePanel) gsap.set(mobilePanel, { clearProps: 'all' });
      columns.forEach(col => gsap.set(col, { clearProps: 'all' }));
    };
  }, [mainVisible]);

  const previewMeta = preview ? SECTION_META[preview.index] : null;

  return (
    <main
      className={styles.mainLayout}
      style={{ opacity: 1, pointerEvents: 'auto' }}
    >
      <div className={`${styles.rightPanel}${columnPhase === 'retracting' ? ` ${styles.columnsRetracting}` : ''}`} ref={rightPanelRef}>
        <div className={styles.mobilePanel}>
          <div className={styles.mobilePanelTopRow}>
            <div className={styles.mobilePanelPower}>
              <div className={styles.batteryIcon}>
                {[...Array(5)].map((_, i) => {
                  const shouldBeFilled = powerLevel >= (i + 1) * 20;
                  const isFilled = (i === 4 && powerLevel === 100) || shouldBeFilled;
                  return (
                    <span
                      key={i}
                      className={`${styles.batteryLevelSegment} ${isFilled ? styles.filled : ''}`}
                    />
                  );
                })}
              </div>
              <span className={styles.powerText}>{powerLevel}%</span>
            </div>
            <div className={styles.mobilePanelLevers}>
              {mainVisible && (
                <>
                  <ActivationLever
                    onActivate={handleActivateTesseract}
                    isActive={isTesseractActivated}
                    iconType="discharge"
                    isAnimated={leversVisible}
                  />
                  <ActivationLever
                    onActivate={handleDischargeLeverPull}
                    isActive={isDischarging}
                    iconType="drain"
                    isAnimated={leversVisible}
                  />
                </>
              )}
            </div>
          </div>

          <div className={styles.mobilePanelLogo} />

          <div className={styles.mobilePanelBottomRow}>
            <div className={styles.mobilePanelBraille}>⠝⠊⠕⠍⠡⠸⠬⠉⠄⠅⠢⠛⠳</div>
            <div className={`${styles.mobilePanelFate} ${isFateTypingActive ? styles.mobilePanelTyping : ''}`}>
              <span className={styles.mobilePanelFateText}>{displayedFateText}</span>
            </div>
          </div>
        </div>

        {[...Array(7)].map((_, index) => {
          const lineLeftPercentage = index * 16;
          const isPulsingNormal = pulsingNormalIndices?.includes(index);
          const isPulsingReverse = pulsingReverseIndices?.includes(index);
          return (
            <div
              key={`line-${index}`}
              className={`
                ${styles.verticalLine}
                ${linesAnimated ? styles.animated : ''}
                ${isPulsingNormal ? styles.pulsing : ''}
                ${isPulsingReverse ? styles.pulsingReverse : ''}
              `}
              style={{ left: `${lineLeftPercentage}%` }}
            ></div>
          );
        })}

        {SECTION_META.map((meta, index) => {
          const name = meta.en;
          const hudText = randomHudTexts[index + 1] || `DATA-Ø0${index + 1}`;

          const tasks = Array.from({ length: 30 }, (_, i) => {
            const taskNumber = String(i + 1).padStart(3, '0');
            return `TASK-${taskNumber}: Done`;
          });

          return (
            <div
              key={name}
              role="button"
              tabIndex={animationsComplete ? 0 : -1}
              aria-label={name}
              className={`${styles.column} ${styles['column' + index]} ${!animationsComplete ? styles.nonInteractive : ''}`}
              onClick={animationsComplete ? () => handleColumnClick(index) : undefined}
              onKeyDown={(e) => {
                if (animationsComplete && (e.key === 'Enter' || e.key === ' ')) {
                  e.preventDefault();
                  handleColumnClick(index);
                }
              }}
              onMouseEnter={(e) => { handleColumnMouseEnter(index); openPreview(index, e.currentTarget); }}
              onMouseLeave={() => { handleColumnMouseLeave(index); setPreview(null); }}
              onFocus={(e) => { handleColumnMouseEnter(index); openPreview(index, e.currentTarget); }}
              onBlur={() => { handleColumnMouseLeave(index); setPreview(null); }}
            >
              <div className={styles.columnBarHeader}>
                <span className={styles.columnBarZh}>{meta.en}</span>
                <span className={styles.columnBarEn}>SEC-0{index + 1}</span>
              </div>

              <div className={styles.verticalText}>
                {name.split('').map((char, charIdx) => {
                  const delay = `${charIdx * 0.005}s`;
                  return (
                    <div key={charIdx} className={styles.charItem}>
                      <VerticalShinyText
                        text={char}
                        textVisible={textVisible}
                        animationDelay={delay}
                        speed={0.8}
                      />
                    </div>
                  );
                })}
              </div>


              <div className={styles.hudOverlay}>
                {index === 0 && (
                  <div className={styles.taskContainer}>
                    {tasks.flatMap((task, taskIdx) => [
                      <div key={`task-${taskIdx}`} className={styles.taskItem}>
                        <span className={styles.taskSquare}></span>
                        <div className={styles.taskTextWrapper}>
                          <span className={styles.taskText}>{task}</span>
                        </div>
                      </div>,
                      taskIdx < tasks.length - 1 && <div key={`line-${taskIdx}`} className={styles.taskLine}></div>
                    ])}
                  </div>
                )}
                {index === 1 && (
                  <>
                    <div className={`${styles.branchContainer} ${styles.branch1} ${styles.rightBranch}`}>
                      <span className={styles.branchSquare}></span>
                      <pre className={styles.branchText}>{branchText1}</pre>
                    </div>
                    <div className={`${styles.branchContainer} ${styles.branch2} ${styles.leftBranch}`}>
                      <span className={styles.branchSquare}></span>
                      <pre className={styles.branchText}>{branchText2}</pre>
                    </div>
                    <div className={`${styles.branchContainer} ${styles.branch3} ${styles.rightBranch}`}>
                      <span className={styles.branchSquare}></span>
                      <pre className={styles.branchText}>{branchText3}</pre>
                    </div>
                    <div className={`${styles.branchContainer} ${styles.branch4} ${styles.leftBranch}`}>
                      <span className={styles.branchSquare}></span>
                      <pre className={styles.branchText}>{branchText4}</pre>
                    </div>
                  </>
                )}
                {index === 2 && (
                  <>
                    <div className={styles.blogStream} aria-hidden="true">
                      {Array.from({ length: 10 }).map((_, sIdx) => (
                        <span
                          key={sIdx}
                          style={{ left: `${8 + sIdx * 9}%`, animationDelay: `${(sIdx % 5) * 0.45}s`, animationDuration: `${2.6 + (sIdx % 4) * 0.6}s` }}
                        >
                          {Array.from({ length: 8 }).map((__, cIdx) => (
                            <i key={cIdx}>{STREAM_GLYPHS[(sIdx * 3 + cIdx * 2) % STREAM_GLYPHS.length]}</i>
                          ))}
                        </span>
                      ))}
                    </div>
                    <div className={styles.blogDocLines} aria-hidden="true">
                      <i /><i /><i /><i /><i />
                    </div>
                  </>
                )}
                {index === 3 && <span className={`${styles.lifeScanlines} ${isInverted ? styles.invertedScanlines : ''}`}></span>}
                {index === 4 && (
                  <>
                    <div className={`${styles.radarRipple} ${styles.ripple1}`}></div>
                    <div className={`${styles.radarRipple} ${styles.ripple2}`}></div>
                    <div className={`${styles.radarRipple} ${styles.ripple3}`}></div>
                  </>
                )}
              </div>
              <div className={styles.cornerHudTopLeft}></div>
              <div className={styles.cornerHudBottomRight}></div>
              <div className={styles.imageHud}>
                <span className={styles.imageHudSquare}></span>
                <span className={styles.imageHudText}>
                  {index === 5 ? randomHudTexts[0] : hudText}
                </span>
              </div>
              {index === 5 && (
                <>
                  {randomHudTexts.slice(1).map((text, randomIdx) => (
                    <div
                      key={`random-hud-${randomIdx}`}
                      className={`${styles.imageHud} ${styles.randomHud} ${styles[`randomHud${randomIdx + 1}`]}`}
                    >
                      <span className={styles.imageHudSquare}></span>
                      <span className={styles.imageHudText}>{text}</span>
                    </div>
                  ))}
                </>
              )}
            </div>
          );
        })}
      </div>

            {preview && previewMeta && (
        <div
          className={styles.columnPreviewCard}
          style={{ left: preview.left, top: preview.top }}
        >
          <div className={styles.previewTop}>
            <span className={styles.previewCode}>{previewMeta.code}</span>
            <span className={styles.previewBadge}>{previewMeta.badge}</span>
          </div>
          <div className={styles.previewZh}>{previewMeta.en}</div>
          <p className={styles.previewDesc}>{previewMeta.desc}</p>
          {preview.index === 2 && previewData?.latestPostTitle && (
            <div className={styles.previewLatest}>
              <span>LATEST: {previewData.latestPostTitle}</span>
            </div>
          )}
          {previewData && (preview.index === 2 || preview.index === 0) && (
            <div className={styles.previewStat}>
              {preview.index === 2
                ? `${previewData.postCount} POSTS IN ARCHIVE`
                : `${previewData.projectCount} CORE PROJECTS`}
            </div>
          )}
          <div className={styles.previewHint}>CLICK OR PRESS ENTER →</div>
        </div>
      )}
    </main>
  );
}
