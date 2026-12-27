import { useCallback, useEffect, useRef, useState } from 'react';
import styles from './SignalTerminal.module.scss';
import { useApp } from '../../contexts/AppContext';
import { useTransition } from '../../contexts/TransitionContext';
import { HUD_EVENTS, emitHud } from '../../lib/hudEvents';
import { assetPath } from '../../lib/assetPath';

interface Blip {
  id: number;
  x: number;
  y: number;
  vx: number;
  vy: number;
  r: number;
  freq: string;
  life: number;
  phase: number;
}

interface TermLine {
  id: number;
  kind: 'in' | 'out' | 'accent' | 'err';
  text: string;
}

const W = 380;
const H = 230;
const ROUND_TIME = 40;

function makeBlip(id: number): Blip {
  const angle = Math.random() * Math.PI * 2;
  const speed = 0.35 + Math.random() * 0.55;
  return {
    id,
    x: 34 + Math.random() * (W - 68),
    y: 28 + Math.random() * (H - 78),
    vx: Math.cos(angle) * speed,
    vy: Math.sin(angle) * speed,
    r: 8 + Math.random() * 3,
    freq: (72 + Math.random() * 35).toFixed(1),
    life: 1,
    phase: Math.random() * Math.PI * 2,
  };
}

export default function SignalTerminal() {
  const [open, setOpen] = useState(false);
  const [tab, setTab] = useState<'game' | 'term'>('game');
  const [pos, setPos] = useState<{ x: number; y: number } | null>(null);

  const {
    powerLevel, isInverted, boostPower, drainPower, handleDischargeLeverPull,
    runtime, totalVisits, currentVisitors,
  } = useApp();
  const { navigateTo } = useTransition();

  // --- Mini-game state ---
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const blipsRef = useRef<Blip[]>(Array.from({ length: 5 }, (_, i) => makeBlip(i + 1)));
  const nextIdRef = useRef(6);
  const mouseRef = useRef<{ x: number; y: number } | null>(null);
  const effectsRef = useRef<{ x: number; y: number; text: string; life: number }[]>([]);
  const gameStateRef = useRef<'idle' | 'playing' | 'ended'>('idle');
  const startTimeRef = useRef(0);
  const scoreRef = useRef(0);
  const comboRef = useRef(0);
  const capturedRef = useRef(0);
  const chargedRef = useRef(0);

  const [gameState, setGameState] = useState<'idle' | 'playing' | 'ended'>('idle');
  const [score, setScore] = useState(0);
  const [combo, setCombo] = useState(0);
  const [captured, setCaptured] = useState(0);
  const [timeLeft, setTimeLeft] = useState(ROUND_TIME);
  const [best, setBest] = useState(0);

  // --- Terminal state ---
  const [input, setInput] = useState('');
  const [lines, setLines] = useState<TermLine[]>([
    { id: 1, kind: 'accent', text: 'YUEBI SIGNAL TERMINAL // FIRMWARE v2.4.1' },
    { id: 2, kind: 'out', text: 'Type help for available commands; try charge 20 to boost battery.' },
  ]);
  const lineIdRef = useRef(3);
  const [history, setHistory] = useState<string[]>([]);
  const historyIdxRef = useRef(-1);
  const termBodyRef = useRef<HTMLDivElement>(null);
  const termInputRef = useRef<HTMLInputElement>(null);
  const postsCacheRef = useRef<{ slug: string; title: string; date: string }[] | null>(null);

  useEffect(() => {
    try {
      const saved = Number(localStorage.getItem('yuebi:signal-best') || 0);
      if (!Number.isNaN(saved)) setBest(saved);
    } catch { /* ignore */ }
  }, []);

  useEffect(() => {
    const onToggle = () => setOpen((v) => !v);
    const onKey = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      const inInput = target && (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA' || target.isContentEditable);
      if (e.key === '`' || (e.key === '~' && !inInput)) {
        if (inInput && target !== termInputRef.current) return;
        e.preventDefault();
        setOpen((v) => !v);
      } else if (e.key === 'Escape') {
        setOpen(false);
      }
    };
    window.addEventListener(HUD_EVENTS.toggleTerminal, onToggle);
    window.addEventListener('keydown', onKey);
    return () => {
      window.removeEventListener(HUD_EVENTS.toggleTerminal, onToggle);
      window.removeEventListener('keydown', onKey);
    };
  }, []);

  useEffect(() => {
    if (!open || postsCacheRef.current) return;
    fetch(assetPath('/search-index.json'))
      .then((r) => r.json())
      .then((d) => { postsCacheRef.current = d.posts || []; })
      .catch(() => {});
  }, [open]);

  useEffect(() => {
    if (!open || tab !== 'term') return;
    termInputRef.current?.focus();
    termBodyRef.current?.scrollTo({ top: termBodyRef.current.scrollHeight });
  }, [open, tab, lines]);

  // --- Game loop ---
  useEffect(() => {
    if (!open || tab !== 'game') return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let raf = 0;
    let lastTime = performance.now();
    let hudTick = 0;

    const draw = (now: number) => {
      const dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;
      const playing = gameStateRef.current === 'playing';
      const elapsed = (now - startTimeRef.current) / 1000;

      if (playing) {
        const remain = Math.max(0, Math.ceil(ROUND_TIME - elapsed));
        hudTick += dt;
        if (hudTick > 0.2) {
          hudTick = 0;
          setTimeLeft(remain);
        }
        if (elapsed >= ROUND_TIME) {
          gameStateRef.current = 'ended';
          setGameState('ended');
          setBest((prevBest) => {
            const nextBest = Math.max(prevBest, scoreRef.current);
            try { localStorage.setItem('yuebi:signal-best', String(nextBest)); } catch { /* ignore */ }
            return nextBest;
          });
        }

        blipsRef.current.forEach((b) => {
          b.x += b.vx * (dt * 60);
          b.y += b.vy * (dt * 60);
          if (b.x < b.r + 8 || b.x > W - b.r - 8) b.vx *= -1;
          if (b.y < b.r + 8 || b.y > H - b.r - 32) b.vy *= -1;
          b.life -= dt * 0.085;
          if (b.life <= 0) {
            const idx = blipsRef.current.indexOf(b);
            blipsRef.current[idx] = makeBlip(nextIdRef.current++);
            comboRef.current = 0;
            setCombo(0);
          }
        });
      }

      const dpr = Math.min(2, window.devicePixelRatio || 1);
      if (canvas.width !== W * dpr || canvas.height !== H * dpr) {
        canvas.width = W * dpr;
        canvas.height = H * dpr;
      }
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, W, H);

      // Grid
      ctx.strokeStyle = 'rgba(178, 242, 187, 0.06)';
      ctx.lineWidth = 1;
      for (let x = 0; x < W; x += 20) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, H); ctx.stroke(); }
      for (let y = 0; y < H; y += 20) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke(); }

      // Range rings + sweep from antenna at bottom center
      const ax = W / 2;
      const ay = H - 18;
      ctx.strokeStyle = 'rgba(178, 242, 187, 0.13)';
      [45, 90, 135, 180].forEach((r) => { ctx.beginPath(); ctx.arc(ax, ay, r, Math.PI, Math.PI * 2); ctx.stroke(); });

      const sweepAngle = Math.PI + ((now / 1400) % 1) * Math.PI;
      ctx.strokeStyle = 'rgba(178, 242, 187, 0.45)';
      ctx.beginPath();
      ctx.moveTo(ax, ay);
      ctx.lineTo(ax + Math.cos(sweepAngle) * 195, ay + Math.sin(sweepAngle) * 195);
      ctx.stroke();

      // Antenna
      ctx.strokeStyle = '#b2f2bb';
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.moveTo(ax - 9, ay + 12);
      ctx.lineTo(ax, ay - 8);
      ctx.lineTo(ax + 9, ay + 12);
      ctx.stroke();

      // Blips
      blipsRef.current.forEach((b) => {
        const wobble = Math.sin(now / 500 + b.phase) * 2;
        const pulse = 1 + Math.sin(now / 260 + b.phase) * 0.18;
        ctx.strokeStyle = `rgba(126, 232, 216, ${0.35 + b.life * 0.45})`;
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.arc(b.x + wobble, b.y, (b.r + 5) * pulse, 0, Math.PI * 2);
        ctx.stroke();

        ctx.fillStyle = b.life < 0.3 ? '#f0c878' : '#7ee8d8';
        ctx.beginPath();
        ctx.arc(b.x + wobble, b.y, b.r * 0.55, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = 'rgba(234, 240, 235, 0.75)';
        ctx.font = '10px Consolas, monospace';
        ctx.fillText(b.freq, b.x + b.r + 6, b.y + 3);
      });

      // Crosshair
      if (mouseRef.current && playing) {
        const { x, y } = mouseRef.current;
        ctx.strokeStyle = 'rgba(178, 242, 187, 0.4)';
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(x - 12, y); ctx.lineTo(x + 12, y);
        ctx.moveTo(x, y - 12); ctx.lineTo(x, y + 12);
        ctx.stroke();
      }

      // Floating capture texts
      effectsRef.current = effectsRef.current.filter((ef) => ef.life > 0);
      effectsRef.current.forEach((ef) => {
        ef.life -= dt * 1.3;
        ef.y -= dt * 24;
        ctx.fillStyle = `rgba(178, 242, 187, ${Math.max(0, ef.life)})`;
        ctx.font = 'bold 12px Consolas, monospace';
        ctx.fillText(ef.text, ef.x - 16, ef.y);
      });

      raf = requestAnimationFrame(draw);
    };

    raf = requestAnimationFrame(draw);
    return () => cancelAnimationFrame(raf);
  }, [open, tab]);

  const startGame = () => {
    blipsRef.current = Array.from({ length: 5 }, (_, i) => makeBlip(i + 1));
    effectsRef.current = [];
    scoreRef.current = 0;
    comboRef.current = 0;
    capturedRef.current = 0;
    chargedRef.current = 0;
    startTimeRef.current = performance.now();
    gameStateRef.current = 'playing';
    setGameState('playing');
    setScore(0);
    setCombo(0);
    setCaptured(0);
    setTimeLeft(ROUND_TIME);
  };

  const handleCanvasClick = (e: React.MouseEvent<HTMLCanvasElement>) => {
    if (gameStateRef.current !== 'playing') return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * W;
    const y = ((e.clientY - rect.top) / rect.height) * H;
    let hitIndex = -1;
    blipsRef.current.forEach((b, i) => {
      const dx = b.x - x;
      const dy = b.y - y;
      if (Math.sqrt(dx * dx + dy * dy) <= b.r + 13) hitIndex = i;
    });
    if (hitIndex >= 0) {
      const b = blipsRef.current[hitIndex];
      comboRef.current += 1;
      const gain = 100 + (comboRef.current - 1) * 25;
      scoreRef.current += gain;
      capturedRef.current += 1;
      if (powerLevel < 100) {
        boostPower(5);
        chargedRef.current += 5;
        effectsRef.current.push({ x: b.x, y: b.y - 10, text: `+5% PWR`, life: 1 });
      } else {
        effectsRef.current.push({ x: b.x, y: b.y - 10, text: `+${gain}`, life: 1 });
      }
      blipsRef.current[hitIndex] = makeBlip(nextIdRef.current++);
      setScore(scoreRef.current);
      setCombo(comboRef.current);
      setCaptured(capturedRef.current);
    } else {
      comboRef.current = 0;
      setCombo(0);
    }
  };

  // --- Terminal commands ---
  const pushLines = useCallback((items: Omit<TermLine, 'id'>[]) => {
    setLines((prev) => [...prev.slice(-120), ...items.map((it) => ({ ...it, id: lineIdRef.current++ }))]);
  }, []);

  const runCommand = useCallback((raw: string) => {
    const cmdLine = raw.trim();
    if (!cmdLine) return;
    setHistory((h) => [...h, cmdLine]);
    historyIdxRef.current = -1;
    pushLines([{ kind: 'in', text: `yuebi@wasteland:~$ ${cmdLine}` }]);

    const [cmd, ...args] = cmdLine.split(/\s+/);
    const lower = cmd.toLowerCase();

    switch (lower) {
      case 'help':
        pushLines([
          { kind: 'accent', text: 'Available commands:' },
          { kind: 'out', text: '  help              show this help\n  ls / cat <file>   list or read virtual files\n  posts             list latest blog posts\n  power             battery, inverted mode & telemetry\n  charge [n]        boost battery by n% (default 15)\n  drain [n]         discharge n% to exit inverted mode\n  invert            charge to 100% for inverted mode\n  open <section>    jump to blog/works/life/contact/about\n  whoami / date     identity and current time\n  clear             clear console' },
        ]);
        break;
      case 'ls':
        pushLines([{ kind: 'out', text: 'about.txt   motto.txt   links.txt   signals.log' }]);
        break;
      case 'cat': {
        const f = (args[0] || '').toLowerCase();
        const map: Record<string, string> = {
          'about.txt': 'Yuebi — freshman, student directory builder and campus network tinkerer.\nAuthor of Surviving in the Gap.',
          'motto.txt': 'STILL SURVIVING IN THE GAP.\nTurn constraints into topology.',
          'links.txt': 'GitHub : https://github.com/YuebiTTT\nMail   : classicmcnet@outlook.com\nLegacy : https://yuebittt.github.io/',
          'signals.log': '[OK] 10.88.202.54:80 student directory online\n[OK] OpenVPN relay link stable\n[WARN] classroom AC cooling efficiency 31.4%\n[INFO] inverted protocol standby, power ' + powerLevel + '%',
        };
        pushLines([map[f] ? { kind: 'out', text: map[f] } : { kind: 'err', text: `cat: no such file "${args[0] || ''}" — try ls` }]);
        break;
      }
      case 'posts': {
        const posts = postsCacheRef.current;
        if (!posts) pushLines([{ kind: 'out', text: 'Syncing post index, please retry shortly...' }]);
        else pushLines([{ kind: 'out', text: posts.slice(0, 10).map((p) => `  ${p.date || '--------'}  ${p.title}  (/blog/${p.slug})`).join('\n') || 'No posts found' }]);
        break;
      }
      case 'power':
        pushLines([{ kind: 'accent', text: `PWR: ${powerLevel}% | INVERTED: ${isInverted ? 'ON' : 'OFF'} | UPTIME: ${runtime} | VISITS: ${totalVisits} | ONLINE: ${currentVisitors}` }]);
        break;
      case 'charge': {
        const n = Math.min(100, Math.max(1, parseInt(args[0] || '15', 10) || 15));
        boostPower(n);
        pushLines([{ kind: 'accent', text: `[+] Boosted +${n}% -> battery ${Math.min(100, powerLevel + n)}%. ${powerLevel + n >= 100 ? 'Overload imminent!' : ''}` }]);
        break;
      }
      case 'drain': {
        const n = Math.min(100, Math.max(1, parseInt(args[0] || '25', 10) || 25));
        drainPower(n);
        pushLines([{ kind: 'out', text: `Discharged ${n}% — overload cleared.` }]);
        break;
      }
      case 'invert':
        if (powerLevel >= 100) pushLines([{ kind: 'out', text: 'Already in inverted mode. Type drain to exit.' }]);
        else {
          boostPower(100);
          pushLines([{ kind: 'accent', text: 'Charging battery to 100%... overload protocol engaged!' }]);
        }
        break;

      case 'open': {
        const t = (args[0] || '').toLowerCase();
        const routes: Record<string, string> = {
          blog: '/content#blog', works: '/content#works', portfolio: '/content#works',
          life: '/content#life', contact: '/content#contact', about: '/content#about',
          exp: '/content#experience', experience: '/content#experience', home: '/',
        };
        if (routes[t]) {
          navigateTo(routes[t]);
          setOpen(false);
        } else {
          pushLines([{ kind: 'err', text: `Unknown section "${args[0] || ''}" — try blog / works / life / contact / about / home` }]);
        }
        break;
      }
      case 'whoami':
        pushLines([{ kind: 'out', text: 'yuebi · signal collector / student directory admin' }]);
        break;
      case 'date':
        pushLines([{ kind: 'out', text: new Date().toLocaleString('zh-CN') }]);
        break;
      case 'clear':
        setLines([]);
        break;
      default:
        pushLines([{ kind: 'err', text: `Unknown command "${cmd}" — type help.` }]);
    }
  }, [pushLines, powerLevel, isInverted, runtime, totalVisits, currentVisitors, boostPower, drainPower, navigateTo]);

  const handleDragStart = (e: React.PointerEvent<HTMLDivElement>) => {
    if ((e.target as HTMLElement).closest('button')) return;
    const win = (e.currentTarget.parentElement as HTMLElement).getBoundingClientRect();
    const offsetX = e.clientX - win.left;
    const offsetY = e.clientY - win.top;
    const onMove = (ev: PointerEvent) => {
      const nx = Math.max(8, Math.min(window.innerWidth - win.width - 8, ev.clientX - offsetX));
      const ny = Math.max(8, Math.min(window.innerHeight - win.height - 8, ev.clientY - offsetY));
      setPos({ x: nx, y: ny });
    };
    const onUp = () => {
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerup', onUp);
    };
    window.addEventListener('pointermove', onMove);
    window.addEventListener('pointerup', onUp);
  };

  if (!open) return null;

  return (
    <div
      className={styles.window}
      style={pos ? { left: pos.x, top: pos.y, transform: 'none' } : undefined}
      role="dialog"
      aria-label="Signal Terminal"
    >
      <div className={styles.titleBar} onPointerDown={handleDragStart}>
        <div className={styles.titleLeft}>
          <span className={styles.titleDot} />
          <span className={styles.titleText}>SIGNAL TERMINAL</span>
          <span className={styles.titleCode}>SIG-CONSOLE // DRAGGABLE</span>
        </div>
        <button type="button" className={styles.closeBtn} onClick={() => setOpen(false)} aria-label="Close terminal">
          <svg viewBox="0 0 16 16" width="12" height="12" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round"><path d="M4 4l8 8M12 4l-8 8" /></svg>
        </button>
      </div>

      <div className={styles.tabs}>
        <button
          type="button"
          className={`${styles.tab} ${tab === 'game' ? styles.tabActive : ''}`}
          onClick={() => setTab('game')}
        >
          SIGNAL HUNT <span className={styles.tabTag}>GAME</span>
        </button>
        <button
          type="button"
          className={`${styles.tab} ${tab === 'term' ? styles.tabActive : ''}`}
          onClick={() => setTab('term')}
        >
          CONSOLE <span className={styles.tabTag}>~ KEY</span>
        </button>
      </div>

      {tab === 'game' ? (
        <div className={styles.gameBody}>
          <div className={styles.hudRow}>
            <div className={styles.statBox}><span className={styles.statLabel}>SCORE</span><strong>{score}</strong></div>
            <div className={styles.statBox}><span className={styles.statLabel}>COMBO</span><strong>{combo > 1 ? `×${combo}` : '—'}</strong></div>
            <div className={styles.statBox}><span className={styles.statLabel}>CATCH</span><strong>{captured}</strong></div>
            <div className={`${styles.statBox} ${timeLeft <= 10 && gameState === 'playing' ? styles.statWarn : ''}`}>
              <span className={styles.statLabel}>TIME</span><strong>{gameState === 'playing' ? `${timeLeft}s` : '--'}</strong>
            </div>
          </div>

          <div className={styles.canvasWrap}>
            <canvas
              ref={canvasRef}
              className={styles.canvas}
              onClick={handleCanvasClick}
              onMouseMove={(e) => {
                const rect = e.currentTarget.getBoundingClientRect();
                mouseRef.current = { x: ((e.clientX - rect.left) / rect.width) * W, y: ((e.clientY - rect.top) / rect.height) * H };
              }}
              onMouseLeave={() => { mouseRef.current = null; }}
            />
            {gameState !== 'playing' && (
              <div className={styles.gameOverlay}>
                {gameState === 'idle' ? (
                  <>
                    <div className={styles.overlayTitle}>INTERCEPT LOOSE RADIO SIGNALS</div>
                    <p className={styles.overlayDesc}>Click cyan signal blips on the radar within 40s. Each catch boosts your real battery by <b>+5%</b>. Reaching 100% triggers inverted mode!</p>
                  </>
                ) : (
                  <>
                    <div className={styles.overlayTitle}>SCAN COMPLETE</div>
                    <p className={styles.overlayDesc}>Final score <b>{score}</b> · {captured} caught · Best {best}</p>
                  </>
                )}
                <button type="button" className={styles.startBtn} onClick={startGame}>
                  {gameState === 'idle' ? 'START SCAN' : 'RETRY'}
                </button>
              </div>
            )}
          </div>

          <div className={styles.gameFooter}>
            <span>BEST: {best}</span>
            <span>POWER: {powerLevel}% {isInverted ? '· INVERTED' : ''}</span>
          </div>
        </div>
      ) : (
        <div className={styles.termBody} ref={termBodyRef} onClick={() => termInputRef.current?.focus()}>
          <div className={styles.termLines}>
            {lines.map((l) => (
              <pre key={l.id} className={`${styles.termLine} ${styles[`kind_${l.kind}`] || ''}`}>{l.text}</pre>
            ))}
          </div>
          <form
            className={styles.promptRow}
            onSubmit={(e) => {
              e.preventDefault();
              runCommand(input);
              setInput('');
            }}
          >
            <span className={styles.prompt}>yuebi@wasteland:~$</span>
            <input
              ref={termInputRef}
              className={styles.termInput}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              spellCheck={false}
              autoComplete="off"
              onKeyDown={(e) => {
                if (e.key === 'ArrowUp') {
                  e.preventDefault();
                  if (!history.length) return;
                  const idx = historyIdxRef.current < 0 ? history.length - 1 : Math.max(0, historyIdxRef.current - 1);
                  historyIdxRef.current = idx;
                  setInput(history[idx]);
                } else if (e.key === 'ArrowDown') {
                  e.preventDefault();
                  if (historyIdxRef.current < 0) return;
                  const idx = historyIdxRef.current + 1;
                  if (idx >= history.length) { historyIdxRef.current = -1; setInput(''); }
                  else { historyIdxRef.current = idx; setInput(history[idx]); }
                }
              }}
            />
          </form>
        </div>
      )}
    </div>
  );
}
