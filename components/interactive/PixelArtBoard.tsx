import { useCallback, useEffect, useRef, useState } from 'react';
import styles from './PixelArtBoard.module.scss';

const SIZE = 16;
const STORAGE_KEY = 'yuebi:pixel-art-v1';

const PALETTE = [
  { name: 'Eraser', color: 'transparent' },
  { name: 'Green', color: '#b2f2bb' },
  { name: 'Cyan', color: '#7ee8d8' },
  { name: 'Amber', color: '#f0c878' },
  { name: 'Violet', color: '#d9a7f2' },
  { name: 'Coral', color: '#f28b82' },
];

interface Preset {
  name: string;
  rows: string[];
}

const PRESETS: Preset[] = [
  {
    name: 'Signal Heart',
    rows: [
      '................',
      '................',
      '...55......55...',
      '..5555....5555..',
      '..5445....4455..',
      '..544444444455..',
      '...5444444455...',
      '....54444455....',
      '.....544455.....',
      '......5455......',
      '.......55.......',
      '...............',
      '...1...11...1...',
      '................',
      '................',
      '................',
    ],
  },
  {
    name: 'Beacon',
    rows: [
      '.......11.......',
      '......1111......',
      '....11.11.11....',
      '...11..11..11...',
      '..11...11...11..',
      '.....1.11.1.....',
      '......1111......',
      '.......11.......',
      '......1221......',
      '.....122221.....',
      '.....12..21.....',
      '....122..221....',
      '....12....21....',
      '...122....221...',
      '..1222....2221..',
      '................',
    ],
  },
  {
    name: 'Mushroom',
    rows: [
      '................',
      '................',
      '.....333333.....',
      '...3333333333...',
      '..331133333133..',
      '.33113333311333.',
      '.33113333311333.',
      '.33333333333333.',
      '..333333333333..',
      '...4444444444...',
      '....44444444....',
      '....44333444....',
      '....43333334....',
      '....44444444....',
      '.....444444.....',
      '................',
    ],
  },
  {
    name: 'Orbit',
    rows: [
      '................',
      '..............22',
      '....4444444..22.',
      '..445555555442..',
      '.4555555555554..',
      '.4554555555554..',
      '455544555555554.',
      '2222222222222211',
      '.22222222222221.',
      '..4455555554422.',
      '...44444444..2..',
      '..............2.',
      '................',
      '...2......2.....',
      '................',
      '................',
    ],
  },
];

function decodeRows(rows: string[]): number[] {
  const flat: number[] = [];
  for (let y = 0; y < SIZE; y++) {
    const row = (rows[y] || '').padEnd(SIZE, '.').slice(0, SIZE);
    for (let x = 0; x < SIZE; x++) {
      const ch = row[x];
      flat.push(ch === '.' ? 0 : Math.min(PALETTE.length - 1, parseInt(ch, 10) || 0));
    }
  }
  return flat;
}

export default function PixelArtBoard() {
  const [cells, setCells] = useState<number[]>(() => decodeRows(PRESETS[1].rows));
  const [brush, setBrush] = useState(1);
  const [hoverCell, setHoverCell] = useState<{ x: number; y: number } | null>(null);
  const [copied, setCopied] = useState(false);
  const [loaded, setLoaded] = useState(false);
  const drawingRef = useRef(false);
  const modeRef = useRef<'paint' | 'erase'>('paint');
  const gridRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed) && parsed.length === SIZE * SIZE) {
          setCells(parsed.map(v => Math.min(PALETTE.length - 1, Math.max(0, Number(v) || 0))));
        }
      }
    } catch {
      // 忽略本地缓存读取异常
    }
    setLoaded(true);
  }, []);

  useEffect(() => {
    if (!loaded) return;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(cells));
    } catch {
      // 存储已满时静默降级
    }
  }, [cells, loaded]);

  useEffect(() => {
    const stop = () => { drawingRef.current = false; };
    window.addEventListener('pointerup', stop);
    window.addEventListener('pointercancel', stop);
    return () => {
      window.removeEventListener('pointerup', stop);
      window.removeEventListener('pointercancel', stop);
    };
  }, []);

  const paintCell = useCallback((idx: number, value: number) => {
    setCells(prev => {
      if (prev[idx] === value) return prev;
      const next = [...prev];
      next[idx] = value;
      return next;
    });
  }, []);

  const applyPreset = (preset: Preset) => {
    setCells(decodeRows(preset.rows));
  };

  const randomize = () => {
    const next = Array.from({ length: SIZE * SIZE }, (_, i) => {
      const cx = i % SIZE - 7.5;
      const cy = Math.floor(i / SIZE) - 7.5;
      const dist = Math.sqrt(cx * cx + cy * cy);
      if (dist < 3.2) return 1 + (i % 3);
      return Math.random() < 0.22 ? 1 + Math.floor(Math.random() * 5) : 0;
    });
    setCells(next);
  };

  const clearAll = () => setCells(new Array(SIZE * SIZE).fill(0));

  const exportPng = () => {
    const scale = 24;
    const canvas = document.createElement('canvas');
    canvas.width = SIZE * scale;
    canvas.height = SIZE * scale;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    ctx.fillStyle = '#151818';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    cells.forEach((value, i) => {
      if (value === 0) return;
      ctx.fillStyle = PALETTE[value].color;
      const x = (i % SIZE) * scale;
      const y = Math.floor(i / SIZE) * scale;
      ctx.fillRect(x + 1, y + 1, scale - 2, scale - 2);
    });
    const a = document.createElement('a');
    a.href = canvas.toDataURL('image/png');
    a.download = 'yuebi-pixel-signal.png';
    a.click();
  };

  const copyCode = async () => {
    const rows: string[] = [];
    for (let y = 0; y < SIZE; y++) {
      let line = '';
      for (let x = 0; x < SIZE; x++) {
        const v = cells[y * SIZE + x];
        line += v === 0 ? '.' : String(v);
      }
      rows.push(line);
    }
    try {
      await navigator.clipboard.writeText(rows.join('\n'));
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // 剪贴板不可用时忽略
    }
  };

  return (
    <div className={styles.boardCard}>
      <div className={styles.boardMain}>
        <div
          ref={gridRef}
          className={styles.grid}
          onPointerLeave={() => setHoverCell(null)}
          role="grid"
          aria-label="16×16 pixel board"
        >
          {cells.map((value, idx) => {
            const x = idx % SIZE;
            const y = Math.floor(idx / SIZE);
            return (
              <button
                key={idx}
                type="button"
                className={styles.cell}
                style={{ backgroundColor: value === 0 ? undefined : PALETTE[value].color }}
                aria-label={`pixel ${x + 1},${y + 1}`}
                onPointerDown={(e) => {
                  e.preventDefault();
                  drawingRef.current = true;
                  const erase = e.button === 2 || brush === 0;
                  modeRef.current = erase ? 'erase' : 'paint';
                  paintCell(idx, erase ? 0 : brush);
                }}
                onPointerEnter={() => {
                  setHoverCell({ x, y });
                  if (drawingRef.current) {
                    paintCell(idx, modeRef.current === 'erase' ? 0 : brush);
                  }
                }}
                onContextMenu={(e) => e.preventDefault()}
              />
            );
          })}
        </div>
        <div className={styles.statusLine}>
          <span>{hoverCell ? `POS (${String(hoverCell.x + 1).padStart(2, '0')}, ${String(hoverCell.y + 1).padStart(2, '0')})` : 'Drag to draw · Right-click to erase'}</span>
          <span>Auto-saved</span>
        </div>
      </div>

      <div className={styles.controls}>
        <div className={styles.controlGroup}>
          <div className={styles.groupLabel}>PALETTE</div>
          <div className={styles.swatches}>
            {PALETTE.map((item, idx) => (
              <button
                key={item.name}
                type="button"
                title={item.name}
                aria-label={item.name}
                className={`${styles.swatch} ${idx === 0 ? styles.swatchEraser : ''} ${brush === idx ? styles.swatchActive : ''}`}
                style={idx === 0 ? undefined : { backgroundColor: item.color }}
                onClick={() => setBrush(idx)}
              >
                {idx === 0 ? '×' : ''}
              </button>
            ))}
          </div>
          <span className={styles.currentBrush}>Brush: {PALETTE[brush].name}</span>
        </div>

        <div className={styles.controlGroup}>
          <div className={styles.groupLabel}>PRESETS</div>
          <div className={styles.btnGrid}>
            {PRESETS.map(p => (
              <button key={p.name} type="button" className={styles.actionBtn} onClick={() => applyPreset(p)}>
                {p.name}
              </button>
            ))}
          </div>
        </div>

        <div className={styles.controlGroup}>
          <div className={styles.groupLabel}>ACTIONS</div>
          <div className={styles.btnGrid}>
            <button type="button" className={styles.actionBtn} onClick={randomize}>Random</button>
            <button type="button" className={styles.actionBtn} onClick={clearAll}>Clear</button>
            <button type="button" className={`${styles.actionBtn} ${styles.actionPrimary}`} onClick={exportPng}>Export PNG</button>
            <button type="button" className={styles.actionBtn} onClick={copyCode}>{copied ? 'Code Copied' : 'Copy Code'}</button>
          </div>
        </div>
      </div>
    </div>
  );
}
