import { useState } from 'react';
import styles from '../../styles/Home.module.scss';
import local from './ContactSection.module.scss';
import SectionHeader from '../shared/SectionHeader';
import { assetPath } from '../../lib/assetPath';

const CHANNELS = [
  {
    id: 'mail',
    code: 'CH-01',
    label: 'Email Beacon',
    sub: 'classicmcnet@outlook.com',
    desc: 'Questions, collaborations or just a hello — replies within 24h.',
    pos: { left: '28%', top: '32%' },
  },
  {
    id: 'github',
    code: 'CH-02',
    label: 'GitHub Repo',
    sub: 'github.com/YuebiTTT',
    desc: 'Open-source tools, coursework and the source of this blog.',
    pos: { left: '70%', top: '26%' },
  },
  {
    id: 'legacy',
    code: 'CH-03',
    label: 'Legacy Blog',
    sub: 'yuebittt.github.io',
    desc: 'Archive of the previous Hexo blog with earlier logs.',
    pos: { left: '74%', top: '66%' },
  },
  {
    id: 'rss',
    code: 'CH-04',
    label: 'RSS Feed',
    sub: '/rss.xml',
    desc: 'Automatic broadcast of new posts, no feed algorithm needed.',
    pos: { left: '24%', top: '70%' },
  },
  {
    id: 'friends',
    code: 'CH-05',
    label: 'Friends Map',
    sub: 'Neighboring nodes',
    desc: 'Mutual links and friends in corners of the internet.',
    pos: { left: '50%', top: '51%' },
  },
];

export default function ContactSection({
  contactSectionRef,
  handleCopyEmail,
  isEmailCopied,
  handleShowFriendLinks,
}) {
  const [activeId, setActiveId] = useState('mail');
  const activeChannel = CHANNELS.find(c => c.id === activeId) || CHANNELS[0];

  const openChannel = (id: string) => {
    setActiveId(id);
    if (id === 'mail') {
      handleCopyEmail();
    } else if (id === 'github') {
      window.open('https://github.com/YuebiTTT', '_blank', 'noopener noreferrer');
    } else if (id === 'legacy') {
      window.open('https://yuebittt.github.io/', '_blank', 'noopener noreferrer');
    } else if (id === 'rss') {
      window.open(assetPath('/rss.xml'), '_blank', 'noopener noreferrer');
    } else if (id === 'friends') {
      handleShowFriendLinks();
    }
  };

  return (
    <div id="contact-section" ref={contactSectionRef} className={`${styles.contentSection} ${local.contactSection}`}>
      <SectionHeader
        code="SEC-05"
        title="CONTACT"
        enTitle="UPLINK"
        desc="Lock onto a blip on the radar, or open a channel below directly."
        meta="5 CHANNELS ONLINE"
      />

      <div className={local.contactLayout}>
        <div className={local.radarBox}>
          <div className={local.radar}>
            <div className={local.radarSweep} />
            <div className={local.radarCrossH} />
            <div className={local.radarCrossV} />
            {CHANNELS.map(ch => (
              <button
                key={ch.id}
                type="button"
                className={`${local.blip} ${activeId === ch.id ? local.blipActive : ''}`}
                style={ch.pos}
                onClick={() => setActiveId(ch.id)}
                onDoubleClick={() => openChannel(ch.id)}
                title={`Lock channel: ${ch.label}`}
                aria-label={`Lock channel: ${ch.label}`}
              >
                <span className={local.blipPing} />
              </button>
            ))}
          </div>
          <div className={local.radarReadout}>
            <div className={local.readoutCode}>{activeChannel.code} // LOCKED</div>
            <div className={local.readoutTitle}>{activeChannel.label}</div>
            <div className={local.readoutDesc}>{activeChannel.desc}</div>
          </div>
        </div>

        <div className={local.channelGrid}>
          {CHANNELS.map(ch => {
            const isActive = ch.id === activeId;
            return (
              <div
                key={ch.id}
                className={`${local.channelCard} ${isActive ? local.channelActive : ''}`}
                onMouseEnter={() => setActiveId(ch.id)}
              >
                <div className={local.channelTop}>
                  <span className={local.channelCode}>{ch.code}</span>
                  <span className={local.channelState}>{isActive ? 'LOCKED' : 'STANDBY'}</span>
                </div>
                <div className={local.channelLabel}>{ch.label}</div>
                <div className={local.channelSub}>{ch.sub}</div>

                {ch.id === 'mail' ? (
                  <div className={local.cardActions}>
                    <button type="button" className={local.primaryBtn} onClick={handleCopyEmail}>
                      {isEmailCopied ? 'COPIED' : 'COPY EMAIL'}
                    </button>
                    <a href={`mailto:${ch.sub}`} className={local.ghostBtn}>MAIL</a>
                  </div>
                ) : (
                  <div className={local.cardActions}>
                    <button type="button" className={local.primaryBtn} onClick={() => openChannel(ch.id)}>
                      {ch.id === 'friends' ? 'VIEW MAP' : 'OPEN ↗'}
                    </button>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
