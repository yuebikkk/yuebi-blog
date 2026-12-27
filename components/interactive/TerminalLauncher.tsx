import { HUD_EVENTS, emitHud } from '../../lib/hudEvents';
import styles from './TerminalLauncher.module.scss';

export default function TerminalLauncher() {
  return (
    <button
      type="button"
      className={styles.launcher}
      onClick={() => emitHud(HUD_EVENTS.toggleTerminal)}
      aria-label="Open terminal"
      title="Open Signal Terminal (`)"
      data-cursor-label="OPEN"
    >
      <span className={styles.prompt} aria-hidden="true">&gt;_</span>
      <span className={styles.label}>TERMINAL</span>
      <kbd className={styles.kbd}>`</kbd>
    </button>
  );
}
