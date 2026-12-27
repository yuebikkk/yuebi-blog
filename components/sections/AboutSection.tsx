import { useState } from 'react';
import styles from '../../styles/Home.module.scss';
import local from './AboutSection.module.scss';
import SectionHeader from '../shared/SectionHeader';
import { HUD_EVENTS, emitHud } from '../../lib/hudEvents';
import { useTransition } from '../../contexts/TransitionContext';

const INTERESTS = [
  { label: 'Networks', color: '#7ee8d8', note: 'Campus authentication, OpenClash, NAT traversal and VPN relay — turning a restricted network into a lab.' },
  { label: 'Tools', color: '#f0c878', note: 'Small Windows and Python utilities that remove repetitive work from everyday study.' },
  { label: 'UI Design', color: '#b2f2bb', note: 'Tactical HUD aesthetics, crisp typography, clear hierarchy and subtle motion.' },
  { label: 'AI Agents', color: '#b2f2bb', note: 'Using AI as a pair-programming partner and exploring how it reshapes learning.' },
  { label: 'Games', color: '#d9a7f2', note: 'Minecraft technical servers, Terraria, Isaac and RimWorld — systems with rules of their own.' },
  { label: 'Pixels', color: '#f28b82', note: 'Drawing tiny 16×16 pixel signals and experimenting with generative visuals.' },
];

export default function AboutSection({
  aboutSectionRef,
  aboutContentRef,
  runtime,
  totalVisits,
  currentVisitors,
}) {
  const [activeIdx, setActiveIdx] = useState(0);
  const { navigateTo } = useTransition();

  const stats = [
    { label: 'Session Uptime', value: runtime || '--:--', code: 'UPTIME', ratio: 0.68 },
    { label: 'Total Visits', value: String(totalVisits ?? '--'), code: 'VISITS', ratio: 0.82 },
    { label: 'Online Nodes', value: String(currentVisitors ?? '--'), code: 'ONLINE', ratio: 0.45 },
  ];

  return (
    <div id="about-section" ref={aboutSectionRef} className={`${styles.contentSection} ${styles.aboutSection} ${local.aboutSection}`}>
      <div ref={aboutContentRef} className={local.inner}>
        <SectionHeader
          code="SEC-06"
          title="ABOUT"
          enTitle="SYSTEM FILE"
          desc="Readme.md"
          meta="YUEBI"
        />

        <div className={local.profileCard}>
          <div className={local.avatarWrap} aria-hidden="true">
            <div className={local.avatarCore}>Y</div>
            <span className={local.avatarRing} />
          </div>
          <div className={local.profileText}>
            <div className={local.profileName}>Yuebi <span>YUEBI</span></div>
            <p className={local.profileBio}>
              大一在读，热爱计算机，对代码，AI，计算机网络有浓厚的兴趣
              <br />
              在这个瞬息万变的时代，我们也要好好地活下去呀！
            </p>
            <div className={local.quickActions}>
              <button type="button" className={local.primaryChip} onClick={() => emitHud(HUD_EVENTS.toggleTerminal)}>
                Open Terminal (`)
              </button>
              <button type="button" className={local.ghostChip} onClick={() => navigateTo('/')}>
                Back to Home
              </button>
            </div>
          </div>
        </div>

        <div className={local.statsGrid}>
          {stats.map(s => (
            <div key={s.code} className={local.statCard}>
              <div className={local.statCode}>{s.code}</div>
              <div className={local.statValue}>{s.value}</div>
              <div className={local.statLabel}>{s.label}</div>
              <div className={local.statBarTrack}>
                <div className={local.statBarFill} style={{ width: `${s.ratio * 100}%` }} />
              </div>
            </div>
          ))}
        </div>

        <div className={local.interestCard}>
          <div className={local.interestTitle}>INTEREST CHANNELS // CLICK TO READ</div>
          <div className={local.interestTags}>
            {INTERESTS.map((item, idx) => (
              <button
                key={item.label}
                type="button"
                className={`${local.interestTag} ${activeIdx === idx ? local.interestTagActive : ''}`}
                style={{ '--tag-color': item.color } as React.CSSProperties}
                onClick={() => setActiveIdx(idx)}
              >
                {item.label}
              </button>
            ))}
          </div>
          <p className={local.interestNote}>{INTERESTS[activeIdx].note}</p>
        </div>

        <div className={local.footerInfo}>
          <span>MIT 2025–PRESENT © YUEBI</span>
          <span className={local.footerCode}>SIGNAL NEVER DIES // STILL SURVIVING IN THE GAP</span>
        </div>
      </div>
    </div>
  );
}
