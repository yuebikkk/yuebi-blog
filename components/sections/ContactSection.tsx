import styles from '../../styles/Home.module.scss';

export default function ContactSection({
  contactSectionRef,
  handleCopyEmail,
  isEmailCopied,
  handleShowFriendLinks,
}) {
  return (
    <div id="contact-section" ref={contactSectionRef} className={`${styles.contentSection} ${styles.contactSection}`}>
      <h2>CONTACT</h2>
      {/* Radar animation — part of the HUD design, not a replaceable image */}
      <div className={styles.radarDisplay}>
        <div className={styles.scanner}></div>
        <div className={`${styles.radarRipple} ${styles.ripple1}`}></div>
        <div className={`${styles.radarRipple} ${styles.radarRippleSmall} ${styles.smallRipple1}`}></div>
        <div className={`${styles.radarRipple} ${styles.radarRippleSmall} ${styles.smallRipple2}`}></div>
        <div className={`${styles.radarRipple} ${styles.radarRippleSmall} ${styles.smallRipple3}`}></div>
      </div>

      {/* Email — Replace with your own */}
      <button
        type="button"
        className={`${styles.logItem} ${styles.radarContact1}`}
        onClick={handleCopyEmail}
      >
        <div className={styles.logIconContainer}>
          <svg className={styles.logIcon} viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
            <path fillRule="evenodd" clipRule="evenodd" d="M3.00977 5.83789C3 5.28561 3.44772 4.83789 4 4.83789H20C20.5523 4.83789 21 5.28561 21 5.83789V17.1621C21 17.7144 20.5523 18.1621 20 18.1621H4C3.44772 18.1621 3 17.7144 3 17.1621V5.83789H3.00977ZM5.01817 6.83789L11.0535 11.4847C11.6463 11.9223 12.4249 11.9223 13.0177 11.4847L19.053 6.83789H5.01817Z" fill="currentColor"/>
          </svg>
        </div>
        <div className={styles.contactIconRipple}></div>
        <span className={styles.emailText}>classicmcnet@outlook.com</span>
        {isEmailCopied && <span className={styles.copyFeedback}>Copied!</span>}
      </button>

      {/* GitHub — Replace with your own */}
      <div className={`${styles.logItem} ${styles.radarContact2}`}>
        <a href="https://github.com/YuebiTTT" target="_blank" rel="noopener noreferrer" className={styles.logLink}>
          <div className={styles.logIconContainer}>
            <svg className={styles.logIcon} viewBox="0 0 16 16" xmlns="http://www.w3.org/2000/svg">
              <path fillRule="evenodd" d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0016 8c0-4.42-3.58-8-8-8z" fill="currentColor"></path>
            </svg>
          </div>
          <div className={styles.contactIconRipple}></div>
        </a>
      </div>

      {/* Old Blog — the previous Hexo site */}
      <div className={`${styles.logItem} ${styles.radarContact3}`}>
        <a href="https://yuebittt.github.io/" target="_blank" rel="noopener noreferrer" className={styles.logLink}>
          <div className={styles.logIconContainer}>
            <svg className={styles.logIcon} viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <g>
                <path fill="none" d="M0 0h24v24H0z"/>
                <path fill="currentColor" d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 17.93c-3.95-.49-7-3.85-7-7.93 0-.62.08-1.21.21-1.79L9 15v1c0 1.1.9 2 2 2v1.93zm6.9-2.54c-.26-.81-1-1.39-1.9-1.39h-1v-3c0-.55-.45-1-1-1H8v-2h2c.55 0 1-.45 1-1V7h2c1.1 0 2-.9 2-2v-.41c2.93 1.19 5 4.06 5 7.41 0 2.08-.8 3.97-2.1 5.39z"/>
              </g>
            </svg>
          </div>
          <div className={styles.contactIconRipple}></div>
        </a>
      </div>

      {/* RSS */}
      <div className={`${styles.logItem} ${styles.radarContact5}`}>
        <a href="/rss.xml" target="_blank" rel="noopener noreferrer" className={styles.logLink}>
          <div className={styles.logIconContainer}>
            <svg className={styles.logIcon} viewBox="0 0 1088 1024" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" style={{ transform: 'scale(0.8)', strokeWidth: '0' }}>
              <path d="M64 192c470.72 0 832 357.952 832 829.952h192C1088 460.672 623.808 0 64 0v192z" fill="currentColor" />
              <path d="M67.328 575.36c256.512 0 445.248 185.6 445.248 442.816h188.8c0-342.144-292.992-630.208-634.048-630.208V575.36zM67.968 1017.6h250.24c0-159.424-91.52-243.008-250.24-244.48-0.896 0 0 244.48 0 244.48z" fill="currentColor" />
            </svg>
          </div>
          <div className={styles.contactIconRipple}></div>
        </a>
      </div>

      {/* Friend Links */}
      <button
        type="button"
        className={`${styles.logItem} ${styles.radarContact6}`}
        onClick={handleShowFriendLinks}
      >
        <div className={styles.logIconContainer}>
          <svg className={styles.logIcon} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" xmlns="http://www.w3.org/2000/svg">
            <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path>
            <circle cx="9" cy="7" r="4"></circle>
            <path d="M23 21v-2a4 4 0 0 0-3-3.87"></path>
            <path d="M16 3.13a4 4 0 0 1 0 7.75"></path>
          </svg>
        </div>
        <div className={styles.contactIconRipple}></div>
        <span className={styles.emailText}>Links</span>
      </button>
    </div>
  );
}
