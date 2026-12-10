import { useEffect, useRef, useState, type CSSProperties } from 'react';
import { Link } from 'react-router-dom';
import { Logo } from '@/components/brand/Logo';
import { DISHES, WEEK } from './dishes';
import { INGREDIENTS, type IngredientId } from './ingredients';
import './landing.css';

/* ------------------------------------------------------------------ */
/* Story timeline (in screens of scroll)                               */
/* ------------------------------------------------------------------ */
const TOTAL = 7.5;
const DYE_MS = 760;

type Beat = 'hero' | 'pick' | 'week' | 'told';

const beatFor = (t: number): Beat | null => {
  if (t < 0.35) return 'hero';
  if (t >= 1.45 && t < 3.35) return 'pick';
  if (t >= 4.15 && t < 5.85) return 'week';
  if (t >= 6.35) return 'told';
  return null;
};

interface Pose { x: number; y: number; s: number; r: number }
const KEYS_WIDE: [number, Pose][] = [
  [0, { x: 0.5, y: 0.5, s: 0.9, r: -6 }],
  [0.4, { x: 0.5, y: 0.5, s: 1, r: 0 }],
  [1.6, { x: 0.5, y: 0.535, s: 1, r: 70 }],
  [3.4, { x: 0.5, y: 0.535, s: 1, r: 70 }],
  [4.2, { x: 0.3, y: 0.5, s: 0.74, r: 120 }],
  [5.8, { x: 0.3, y: 0.5, s: 0.74, r: 165 }],
  [6.5, { x: 0.5, y: 0.54, s: 0.8, r: 215 }],
  [7.5, { x: 0.5, y: 0.54, s: 0.82, r: 250 }],
];
const KEYS_TALL: [number, Pose][] = [
  [0, { x: 0.5, y: 0.5, s: 0.9, r: -6 }],
  [0.4, { x: 0.5, y: 0.5, s: 1, r: 0 }],
  [1.6, { x: 0.5, y: 0.5, s: 1.02, r: 70 }],
  [3.4, { x: 0.5, y: 0.5, s: 1.02, r: 70 }],
  [4.2, { x: 0.5, y: 0.34, s: 0.62, r: 120 }],
  [5.8, { x: 0.5, y: 0.34, s: 0.62, r: 165 }],
  [6.5, { x: 0.5, y: 0.56, s: 0.85, r: 215 }],
  [7.5, { x: 0.5, y: 0.56, s: 0.87, r: 250 }],
];

const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const smooth = (p: number) => p * p * (3 - 2 * p);

const poseAt = (keys: [number, Pose][], t: number): Pose => {
  if (t <= keys[0][0]) return keys[0][1];
  for (let i = 1; i < keys.length; i++) {
    if (t <= keys[i][0]) {
      const [t0, a] = keys[i - 1];
      const [t1, b] = keys[i];
      const p = smooth((t - t0) / (t1 - t0));
      return { x: a.x + (b.x - a.x) * p, y: a.y + (b.y - a.y) * p, s: a.s + (b.s - a.s) * p, r: a.r + (b.r - a.r) * p };
    }
  }
  return keys[keys.length - 1][1];
};

/** Organic blob (plate coordinates) that grows from the plate centre. */
const blobPath = (t: number, seed: number) => {
  const e = t * (1.15 - 0.15 * t);
  const R = 560 * e;
  const pts: string[] = [];
  for (let i = 0; i < 72; i++) {
    const a = (i / 72) * Math.PI * 2;
    const r = R * (1 + 0.16 * Math.sin(5 * a + seed + 5 * t) + 0.09 * Math.sin(9 * a - 1.7 * seed - 3.4 * t) + 0.05 * Math.sin(14 * a + 0.6 * seed));
    pts.push(`${(400 + Math.cos(a) * r * 1.25).toFixed(1)} ${(400 + Math.sin(a) * r * 0.9).toFixed(1)}`);
  }
  return `M${pts.join('L')}Z`;
};

/* Ingredients drifting past in the background (parallax).
   x/y: start position as a fraction of the stage; sp: scroll speed (slower = further away);
   size: longest side in px; spin: rotation speed; phone: still shown on small screens. */
const FLOATERS: {
  id: IngredientId;
  x: number;
  y: number;
  sp: number;
  size: number;
  spin: number;
  phone: boolean;
}[] = [
  { id: 'tomato', x: 0.06, y: 0.18, sp: 1.0, size: 84, spin: 1, phone: true },
  { id: 'pepper', x: 0.93, y: 0.3, sp: 1.4, size: 74, spin: -1, phone: true },
  { id: 'leaf', x: 0.04, y: 0.5, sp: 0.8, size: 112, spin: 0.6, phone: true },
  { id: 'onion', x: 0.95, y: 0.7, sp: 1.2, size: 86, spin: -0.8, phone: true },
  { id: 'leaves', x: 0.9, y: 0.06, sp: 0.9, size: 118, spin: 0.7, phone: false },
  { id: 'peppers', x: 0.15, y: 0.66, sp: 1.1, size: 92, spin: -1.2, phone: true },
  { id: 'garlic', x: 0.03, y: 0.36, sp: 0.7, size: 62, spin: 1.4, phone: false },
  { id: 'tatashe', x: 0.88, y: 0.5, sp: 0.6, size: 70, spin: 0.9, phone: false },
  { id: 'ginger', x: 0.93, y: 0.9, sp: 1.3, size: 96, spin: -0.6, phone: false },
  { id: 'plantain', x: 0.13, y: 0.04, sp: 1.5, size: 104, spin: 0.5, phone: false },
];

/* ------------------------------------------------------------------ */

export const Landing = () => {
  const storyRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const plateRef = useRef<SVGGElement>(null);
  const blobRef = useRef<SVGPathElement>(null);
  const floatRefs = useRef<(SVGGElement | null)[]>([]);
  const rowRefs = useRef<(HTMLLIElement | null)[]>([]);

  const [loaded, setLoaded] = useState(false);
  const [beat, setBeat] = useState<Beat | null>('hero');
  const [sel, setSel] = useState(0);
  const [layers, setLayers] = useState<{ base: number; over: number | null }>({ base: 0, over: null });

  const layersRef = useRef(layers);
  const dyeRef = useRef<{ start: number; seed: number } | null>(null);
  const reducedRef = useRef(false);
  const dirtyRef = useRef(true);

  /* ---------------- engine ---------------- */
  useEffect(() => {
    const story = storyRef.current!;
    const stage = stageRef.current!;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    reducedRef.current = reduce;

    let target = 0;
    let shown = 0;
    let last = performance.now();
    let raf = 0;
    let W = 0;
    let H = 0;
    let tall = false;
    let currentBeat: Beat | null = 'hero';

    const measure = () => {
      W = stage.clientWidth;
      H = stage.clientHeight;
      tall = W <= 820 || H > W;
      dirtyRef.current = true;
    };
    const readScroll = () => {
      const r = story.getBoundingClientRect();
      const span = r.height - window.innerHeight;
      target = clamp(-r.top / span) * TOTAL;
      dirtyRef.current = true;
    };

    measure();
    readScroll();
    shown = target;

    const apply = (now: number) => {
      // beats react to the raw target so text responds at once
      const b = beatFor(target);
      if (b !== currentBeat) {
        currentBeat = b;
        setBeat(b);
      }

      // plate pose from the smoothed value
      const pose = poseAt(tall ? KEYS_TALL : KEYS_WIDE, shown);
      const diameter = tall ? Math.min(H * 0.5, W * 0.92) : Math.min(H * 0.6, W * 0.8);
      const sc = (diameter / 660) * pose.s;
      plateRef.current?.setAttribute(
        'transform',
        `translate(${(pose.x * W).toFixed(1)} ${(pose.y * H).toFixed(1)}) rotate(${pose.r.toFixed(2)}) scale(${sc.toFixed(4)}) translate(-400 -400)`
      );

      // parallax ingredients; fade the ones that would sit behind the swatches or the week list
      const ramp = (a: number, b: number, c: number, d: number) =>
        smooth(clamp((shown - a) / (b - a))) * (1 - smooth(clamp((shown - c) / (d - c))));
      const pickAmt = ramp(1.2, 1.6, 3.4, 3.8);
      const weekAmt = ramp(3.9, 4.3, 5.8, 6.2);
      for (let i = 0; i < FLOATERS.length; i++) {
        const el = floatRefs.current[i];
        if (!el) continue;
        const fl = FLOATERS[i];
        const yf = ((((fl.y - shown * 0.07 * fl.sp) % 1.2) + 1.2) % 1.2) - 0.1;
        const k = tall ? 0.7 : 1;
        el.style.display = tall && !fl.phone ? 'none' : '';
        const avoid = tall ? weekAmt : Math.max(fl.x < 0.15 ? pickAmt : 0, fl.x > 0.6 ? weekAmt : 0);
        el.style.opacity = String((tall ? 0.9 : 1) - 0.8 * avoid);
        el.setAttribute('transform', `translate(${(fl.x * W).toFixed(1)} ${(yf * H).toFixed(1)}) rotate(${(shown * 30 * fl.spin).toFixed(1)}) scale(${k})`);
      }

      // week rows are scrubbed by scroll
      const pw = clamp((shown - 4.25) / (5.5 - 4.25));
      for (let i = 0; i < WEEK.length; i++) {
        const row = rowRefs.current[i];
        if (!row) continue;
        const v = clamp(pw * 8 - i);
        row.style.opacity = String(v);
        row.style.transform = `translateX(${((1 - v) * 24).toFixed(1)}px)`;
      }

      // dye
      const d = dyeRef.current;
      if (d) {
        const t = clamp((now - d.start) / DYE_MS);
        blobRef.current?.setAttribute('d', blobPath(t, d.seed));
        if (t >= 1) {
          dyeRef.current = null;
          const over = layersRef.current.over;
          if (over !== null) {
            layersRef.current = { base: over, over: null };
            setLayers(layersRef.current);
          }
        }
      }
    };

    const frame = (now: number) => {
      const dt = Math.min(64, now - last);
      last = now;
      const k = reduce ? 1 : 1 - Math.exp(-dt / 150);
      const gap = target - shown;
      const moving = Math.abs(gap) > 0.0005;
      if (moving) shown += gap * k;
      else shown = target;

      if (moving || dirtyRef.current || dyeRef.current) {
        apply(now);
        dirtyRef.current = false;
      }
      raf = requestAnimationFrame(frame);
    };

    const onScroll = () => readScroll();
    const onResize = () => {
      measure();
      readScroll();
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onResize);
    raf = requestAnimationFrame(frame);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onResize);
    };
  }, []);

  /* Wait for the first plate (max 2.5 s), then warm the cache for the rest. */
  useEffect(() => {
    let alive = true;
    const preload = (src: string) =>
      new Promise<void>((resolve) => {
        const im = new Image();
        im.onload = () => resolve();
        im.onerror = () => resolve();
        im.src = src;
      });
    Promise.race([preload(DISHES[0].image), new Promise<void>((r) => setTimeout(r, 2500))]).then(() => {
      if (alive) setLoaded(true);
    });
    DISHES.slice(1).forEach((d) => preload(d.image));
    return () => {
      alive = false;
    };
  }, []);

  /* ---------------- interactions ---------------- */
  const chooseDish = (i: number) => {
    if (i === sel) return;
    setSel(i);
    if (reducedRef.current) {
      dyeRef.current = null;
      layersRef.current = { base: i, over: null };
      setLayers(layersRef.current);
      return;
    }
    const L = layersRef.current;
    let base = L.base;
    if (L.over !== null && dyeRef.current) {
      const t = (performance.now() - dyeRef.current.start) / DYE_MS;
      if (t > 0.5) base = L.over;
    }
    if (i === base) {
      dyeRef.current = null;
      layersRef.current = { base, over: null };
      setLayers(layersRef.current);
      return;
    }
    layersRef.current = { base, over: i };
    setLayers(layersRef.current);
    dyeRef.current = { start: performance.now(), seed: Math.random() * Math.PI * 2 };
    dirtyRef.current = true;
  };

  const scrollToPick = () => {
    const story = storyRef.current;
    if (!story) return;
    const top = story.getBoundingClientRect().top + window.scrollY;
    const span = story.offsetHeight - window.innerHeight;
    window.scrollTo({ top: top + (1.55 / TOTAL) * span, behavior: reducedRef.current ? 'auto' : 'smooth' });
  };

  const dish = DISHES[sel];
  const on = (b: Beat) => (beat === b ? ' on' : '');

  return (
    <div className={`lp${loaded ? ' loaded' : ''}`}>
      <section ref={storyRef} className="lp-story" style={{ '--screens': TOTAL + 1 } as CSSProperties}>
        <div ref={stageRef} className="lp-stage">
          <svg className="lp-scene" aria-hidden="true">
            <defs>
              <filter id="lp-soft" filterUnits="userSpaceOnUse" x="-300" y="-300" width="1400" height="1400">
                <feGaussianBlur stdDeviation="7" />
              </filter>
              <filter id="lp-shadow" filterUnits="userSpaceOnUse" x="-100" y="-100" width="1000" height="1000">
                <feGaussianBlur stdDeviation="16" />
              </filter>
              <mask id="lp-blobmask" maskUnits="userSpaceOnUse" x="-300" y="-300" width="1400" height="1400">
                <path ref={blobRef} d="M0 0" fill="#fff" filter="url(#lp-soft)" />
              </mask>
            </defs>

            {FLOATERS.map((fl, i) => {
              const ing = INGREDIENTS[fl.id];
              const k = fl.size / Math.max(ing.w, ing.h);
              const w = ing.w * k;
              const h = ing.h * k;
              return (
                <g key={fl.id} ref={(el) => (floatRefs.current[i] = el)}>
                  <image href={ing.src} x={-w / 2} y={-h / 2} width={w} height={h} decoding="async" />
                </g>
              );
            })}

            <g ref={plateRef}>
              <circle cx="412" cy="426" r="330" fill="rgba(20,35,28,.16)" filter="url(#lp-shadow)" />
              <image href={DISHES[layers.base].image} x="70" y="70" width="660" height="660" />
              {layers.over !== null && (
                <g mask="url(#lp-blobmask)">
                  <image href={DISHES[layers.over].image} x="70" y="70" width="660" height="660" />
                </g>
              )}
            </g>
          </svg>

          <header className="lp-nav">
            <Link to="/" aria-label="Naija Chop home">
              <Logo />
            </Link>
            <nav className="lp-nav-actions">
              <Link to="/auth" className="lp-link">Sign in</Link>
              <Link to="/auth?mode=signup" className="lp-btn lp-btn-sm">Get started</Link>
            </nav>
          </header>

          {/* Beat 0: hero */}
          <div className={`lp-beat${on('hero')}`} data-beat="hero">
            <div className="lp-top">
              <p className="lp-eyebrow">Naija Chop · Weekly meal planner</p>
              <p className="lp-copy fx d1">
                Tell us your calories and what you can’t eat. We plan seven days of real Nigerian food, with recipes and a market list in naira.
              </p>
            </div>
            <h1 className={`lp-big lp-hero-head${loaded && beat === 'hero' ? ' rise' : ''}`} aria-label="Good chop, all week.">
              <span className="ln"><span>GOOD CHOP,</span></span>
              <span className="ln"><span>ALL WEEK.</span></span>
            </h1>
            <button type="button" className="lp-badge fx d2" aria-label="Scroll down" onClick={scrollToPick}>
              <svg viewBox="0 0 120 120" aria-hidden="true">
                <defs><path id="lp-circ" d="M60 60m-47 0a47 47 0 1 1 94 0a47 47 0 1 1-94 0" /></defs>
                <text><textPath href="#lp-circ">SCROLL · TO CHOP · SCROLL · TO CHOP · </textPath></text>
              </svg>
              <span className="lp-badge-dot">
                <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 5v14M6 13l6 6 6-6" fill="none" stroke="#fff" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" /></svg>
              </span>
            </button>
          </div>

          {/* Beat 2: pick a pot */}
          <div className={`lp-beat${on('pick')}`} data-beat="pick">
            <div className="lp-top">
              <p className="lp-eyebrow">The menu</p>
              <p className="lp-copy fx d1">Jollof, egusi, suya, akara. Tap a dish and watch the plate change. Every plan is built from dishes like these.</p>
            </div>
            <div className="lp-info fx d1" aria-live="polite">
              <p className="lp-info-name">{dish.name}</p>
              <p className="lp-info-sub">{dish.kcal} KCAL · {dish.mins} MIN</p>
            </div>
            <div className="lp-swatches fx d2" role="group" aria-label="Choose a dish">
              {DISHES.map((d, i) => (
                <button
                  key={d.id}
                  type="button"
                  className="lp-sw"
                  style={{ '--c': d.swatch } as CSSProperties}
                  aria-pressed={sel === i}
                  aria-label={d.name}
                  title={d.name}
                  onClick={() => chooseDish(i)}
                />
              ))}
            </div>
            <Link to="/auth?mode=signup" className="lp-btn lp-pick-cta fx d3">Plan my week</Link>
            <h2 className="lp-big lp-title">PICK A POT.</h2>
          </div>

          {/* Beat 4: the week */}
          <div className={`lp-beat${on('week')}`} data-beat="week">
            <div className="lp-top">
              <p className="lp-eyebrow">A sample week</p>
              <p className="lp-copy fx d1">Built around your calorie goal, your diet and your allergies. Don’t fancy a meal? Swap it for another.</p>
            </div>
            <ul className="lp-week fx d1">
              {WEEK.map((w, i) => (
                <li key={w.day} ref={(el) => (rowRefs.current[i] = el)}>
                  <span className="dow">{w.day}</span>
                  <span className="nm">{w.name}</span>
                  <span className="kc">{w.kcal} kcal</span>
                </li>
              ))}
            </ul>
            <h2 className="lp-big lp-title sm">SEVEN DAYS. NO REPEATS.</h2>
          </div>

          {/* Beat 6: told */}
          <div className={`lp-beat${on('told')}`} data-beat="told">
            <div className="lp-top">
              <p className="lp-eyebrow">Free to start</p>
              <p className="lp-copy fx d1">Pick your calories, diet and allergies. Your first week is ready in about a minute.</p>
              <div className="lp-cta fx d2">
                <Link to="/auth?mode=signup" className="lp-btn">Start planning</Link>
                <Link to="/auth" className="lp-link">I already have an account</Link>
              </div>
            </div>
            <h2 className="lp-big lp-title sm">WHAT’S FOR DINNER?{' '}<br />SORTED.</h2>
          </div>
        </div>
      </section>

      <footer className="lp-foot">
        <Logo size={24} />
        <p>Weekly Nigerian meal plans, recipes and market lists.</p>
        <Link to="/auth" className="lp-link">Sign in</Link>
      </footer>
    </div>
  );
};

export default Landing;
