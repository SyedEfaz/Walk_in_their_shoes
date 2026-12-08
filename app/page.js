'use client';

import { useState, useEffect } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import 'animate.css/animate.min.css';
import { CH, TR, AR, SYM } from './data';

const TOTAL = 9;
const STORY_CAST = {
  intro: ['📖', '👁️', '🕯️', '🌼', '🌀', '☕'],
  'poe-1': ['👁️', '🏠', '🌙', '🕯️', '🗝️', '💭'],
  'poe-2': ['🕰️', '🕯️', '🚪', '👴🏻', '😴', '🌑'],
  'poe-3': ['❤️', '📜', '🚓', '👮', '🪵', '〰️'],
  'wall-1': ['🛏️', '✍️', '📓', '👩🏻', '🩺', '🪟'],
  'wall-2': ['🌀', '👁️', '🌿', '👩🏻‍🦰', '🌼', '🔎'],
  'wall-3': ['🧻', '🚪', '🗝️', '🕯️', '👣', '👩🏻‍🦰'],
  'killers-1': ['☕', '🍽️', '👥', '🚪', '🧢', '🌙'],
  'killers-2': ['🏘️', '🛎️', '👤', '🕯️', '🚶', '⚠️'],
  'killers-3': ['🛏️', '🧱', '👤', '🪟', '🕰️', '🤫'],
};

function bounds(k) {
  let mn = 0, mx = 0;
  CH.forEach((c) => c.sc.forEach((s) => {
    const v = s.o.map((o) => o[1][k] || 0);
    mn += Math.min(...v);
    mx += Math.max(...v);
  }));
  return [mn, mx];
}

function StoryIllustration({ theme, sceneIndex, reduceMotion, motionKey, reaction }) {
  const scenePalette = {
    poe: ['#29204f', '#3b244d', '#351d46'],
    wall: ['#f7cf71', '#d2bd62', '#dc9459'],
    killers: ['#243b65', '#334b72', '#263a5b'],
  };
  const sceneBackground = scenePalette[theme]?.[Math.max(sceneIndex, 0)];
  const float = (duration = 3) => {
    if (reduceMotion) return { animate: {}, transition: { duration: 0 } };
    if (motionKey > 0) {
      const brave = reaction === 'b';
      const careful = reaction === 'f';
      return {
        animate: {
          y: brave ? [0, -18, 0] : careful ? [0, 5, 0] : [0, -8, 0],
          rotate: brave ? [0, -7, 7, 0] : careful ? [0, 4, -3, 0] : [0, -3, 3, 0],
          scale: reaction === 'p' ? [1, 1.1, 1] : [1, 1.04, 1],
        },
        transition: { duration: Math.min(duration, 0.85), ease: 'easeInOut' },
      };
    }
    return {
      animate: { y: [0, -7, 0] },
      transition: { duration, repeat: Infinity, ease: 'easeInOut' },
    };
  };

  return (
    <div className={`story-art story-art--${theme}`}>
      <svg viewBox="0 0 360 190" aria-hidden="true">
        {theme === 'poe' && (
          <>
            <rect width="360" height="190" rx="26" fill={sceneBackground} />
            {sceneIndex === 0 && (
              <g transform="translate(260 30)">
                <path d="M0 17q25-27 50 0Q25 44 0 17Z" fill="#fff3cd" />
                <circle cx="25" cy="17" r="10" fill="#f17477" />
                <circle cx="25" cy="17" r="5" fill="#38234e" />
                <circle cx="27" cy="14" r="2" fill="#fff" />
              </g>
            )}
            {sceneIndex === 1 && (
              <g transform="translate(270 78)">
                <path d="M8 3h26l-3 34H11Z" fill="#ffb452" stroke="#ffe8a6" strokeWidth="3" />
                <path d="M13 3q0-12 8-12t8 12" fill="none" stroke="#ffe8a6" strokeWidth="3" />
                <path d="M14 13h14v14H14Z" fill="#fff0a8" opacity=".8" />
                <path d="M0 41h43" stroke="#ffe8a6" strokeWidth="3" strokeLinecap="round" />
              </g>
            )}
            {sceneIndex === 2 && (
              <g transform="translate(276 34)">
                <path d="M22 44 3 27C-9 13 9-2 22 12 35-2 53 13 41 27Z" fill="#f36374" stroke="#ffc2a3" strokeWidth="3" />
                <path d="M-5 51h11l7-14 8 25 8-19 6 8h13" fill="none" stroke="#fff1ba" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
              </g>
            )}
            <path d="M0 145 75 82l36 36 50-58 72 77 48-45 79 56v42H0Z" fill="#191633" />
            <path d="M80 142V99l34-29 34 29v43Z" fill="#9b5b79" />
            <path d="M70 101 114 63l44 38Z" fill="#e89086" />
            <rect x="106" y="112" width="17" height="30" rx="8" fill="#ffe18a" />
            <g transform="translate(213 100)">
              <motion.g key={motionKey} {...float(2.7)}>
                <path d="M0 80c4-26 13-38 27-38s23 12 27 38Z" fill="#e98283" />
                <circle cx="27" cy="29" r="23" fill="#ffd7ae" />
                <path d="M5 29C6 3 48 0 51 29c-8-7-13-15-15-22-7 11-17 18-31 22Z" fill="#28203e" />
                <circle cx="19" cy="31" r="2.5" fill="#30213c" />
                <circle cx="35" cy="31" r="2.5" fill="#30213c" />
                <path d="M19 41q8 6 16 0" fill="none" stroke="#a94b65" strokeWidth="2" strokeLinecap="round" />
              </motion.g>
            </g>
            <path d="M20 157h320" stroke="#ffb5a8" strokeWidth="3" strokeDasharray="3 8" opacity=".8" />
            <path d="M218 162q8-10 16 0t16 0 16 0 16 0 16 0" fill="none" stroke="#ffb5a8" strokeWidth="2" opacity=".8" />
          </>
        )}
        {theme === 'wall' && (
          <>
            <rect width="360" height="190" rx="26" fill={sceneBackground} />
            <path d="M0 0h360v190H0Z" fill="url(#wallpaper)" opacity=".8" />
            <defs>
              <pattern id="wallpaper" width="42" height="42" patternUnits="userSpaceOnUse">
                <path d="M21 2c13 10 13 28 0 38C8 30 8 12 21 2Z" fill="none" stroke="#b37b32" strokeWidth="2" opacity=".55" />
                <circle cx="21" cy="21" r="3" fill="#fff1b0" />
              </pattern>
            </defs>
            <path d="M74 190v-91a72 72 0 0 1 144 0v91Z" fill="#d99b59" />
            <path d="M94 190v-88a52 52 0 0 1 104 0v88Z" fill="#f6e3a8" />
            <g transform="translate(138 57)">
              <motion.g key={motionKey} {...float(3.2)}>
                <circle cx="26" cy="21" r="16" fill="#eaa781" />
                <path d="M10 19q2-21 21-16 12 4 11 19-8-3-13-12-5 9-19 9Z" fill="#59445c" />
                <path d="M11 45q15-13 30 0l11 57H2Z" fill="#7f8794" />
                <path d="M16 100 8 128m29-28 9 28" stroke="#59445c" strokeWidth="8" strokeLinecap="round" />
                <path d="M13 57q12 15 26 0" fill="none" stroke="#f8d19b" strokeWidth="4" strokeLinecap="round" />
              </motion.g>
            </g>
            {sceneIndex === 0 && (
              <g>
                <path d="M34 140h69v30H34Z" fill="#f7e9c5" />
                <path d="m45 136 12-15 12 15m5 7h20" fill="none" stroke="#8f6c55" strokeWidth="3" strokeLinecap="round" />
                <path d="m62 128 25-18" stroke="#735169" strokeWidth="4" strokeLinecap="round" />
                <path d="M67 111 92 94" stroke="#f8f2d4" strokeWidth="6" strokeLinecap="round" />
              </g>
            )}
            {sceneIndex === 1 && (
              <g fill="none" stroke="#fff3bd" strokeWidth="3" opacity=".9">
                <path d="M30 50q22-23 44 0t44 0m112 18q22-23 44 0t44 0" />
                <path d="M29 79q15-16 30 0t30 0m182 19q15-16 30 0t30 0" />
                <circle cx="282" cy="48" r="9" />
                <circle cx="282" cy="48" r="3" fill="#fff3bd" />
              </g>
            )}
            {sceneIndex === 2 && (
              <g>
                <path d="M31 0 47 39 37 74 52 109 40 148 53 190M318 0l-13 35 17 35-16 37 15 38-13 45" fill="none" stroke="#fff2b7" strokeWidth="7" strokeLinecap="round" />
                <path d="M255 146h48v44h-48Z" fill="#fff0c1" />
                <path d="M266 190v-28a13 13 0 0 1 26 0v28Z" fill="#a76b50" />
                <path d="M278 162v27" stroke="#ffe29a" strokeWidth="2" />
              </g>
            )}
          </>
        )}
        {theme === 'killers' && (
          <>
            <rect width="360" height="190" rx="26" fill={sceneBackground} />
            <circle cx="53" cy="37" r="2" fill="#fff3c4" />
            <circle cx="96" cy="24" r="2" fill="#fff3c4" />
            <circle cx="303" cy="31" r="2" fill="#fff3c4" />
            <rect x="34" y="32" width="292" height="126" rx="18" fill="#ffe8be" />
            <path d="M34 79h292v68H34Z" fill="#f28a64" />
            <path d="M53 48h97v35H53Zm157 0h97v35h-97Z" fill="#86d8d0" />
            <path d="M53 69h97m60 0h97" stroke="#fff4d9" strokeWidth="4" />
            <path d="M47 117h266" stroke="#763c57" strokeWidth="7" strokeLinecap="round" />
            <path d="M91 125v31m181-31v31" stroke="#763c57" strokeWidth="7" strokeLinecap="round" />
            <g transform="translate(143 83)">
              <motion.g key={motionKey} {...float(2.9)}>
                <circle cx="22" cy="12" r="12" fill="#ffd2a4" />
                <path d="M10 10q2-15 17-11 8 2 7 12-10-1-15-8-2 5-9 7Z" fill="#413247" />
                <path d="M8 28q14-10 28 0l7 31H1Z" fill="#68c7be" />
                <path d="M9 34 0 52m35-18 10 18" stroke="#ffd2a4" strokeWidth="6" strokeLinecap="round" />
              </motion.g>
            </g>
            <path d="M218 113h31l-4 22h-23Z" fill="#fff8e9" />
            <path d="M249 118h6a8 8 0 0 1 0 15h-9" fill="none" stroke="#fff8e9" strokeWidth="4" />
            <path d="M223 108q4-8 0-13m10 13q4-8 0-13" fill="none" stroke="#fff8e9" strokeWidth="3" strokeLinecap="round" opacity=".8" />
            {sceneIndex === 0 && (
              <g>
                <circle cx="75" cy="57" r="9" fill="#493b56" />
                <path d="M62 81q3-18 13-18t13 18Z" fill="#493b56" />
                <circle cx="281" cy="57" r="9" fill="#493b56" />
                <path d="M268 81q3-18 13-18t13 18Z" fill="#493b56" />
                <path d="M169 112h22l-3 18h-16Z" fill="#fff8e9" />
                <path d="M191 116h5a6 6 0 0 1 0 11h-7" fill="none" stroke="#fff8e9" strokeWidth="3" />
              </g>
            )}
            {sceneIndex === 1 && (
              <g>
                <path d="M25 152h310" stroke="#f8bd79" strokeWidth="3" strokeDasharray="7 7" />
                <path d="M45 150V85h57v65" fill="#493c5c" stroke="#ffd99c" strokeWidth="3" />
                <path d="M57 99h32v24H57Z" fill="#ffcf83" />
                <path d="M226 125v-40l26-18 26 18v40Z" fill="#f28a64" />
                <path d="M239 124v-18a13 13 0 0 1 26 0v18Z" fill="#35405e" />
                <path d="M29 90h7m-3-7v14" stroke="#fff2c4" strokeWidth="3" strokeLinecap="round" />
              </g>
            )}
            {sceneIndex === 2 && (
              <g>
                <path d="M28 148h304" stroke="#ffd58d" strokeWidth="3" />
                <path d="M54 55h96v93H54Z" fill="#253754" stroke="#fff0ce" strokeWidth="4" />
                <path d="M63 64h78v31H63Z" fill="#8ecdd1" />
                <path d="M63 110q31-17 63 0v24H63Z" fill="#e79573" />
                <path d="M87 107q15-14 30 0v16H87Z" fill="#f7d4a0" />
                <path d="M213 145v-48a21 21 0 0 1 42 0v48Z" fill="#f6bd87" />
                <circle cx="234" cy="88" r="15" fill="#ffd2a4" />
                <path d="M219 89q1-19 17-17 12 2 13 18-13-3-19-12-4 8-11 11Z" fill="#413247" />
              </g>
            )}
          </>
        )}
        {(theme === 'intro' || theme === 'result') && (
          <>
            <rect width="360" height="190" rx="26" fill="#593b83" />
            <circle cx="180" cy="96" r="68" fill="#fff1cc" opacity=".16" />
            <motion.g key={motionKey} {...float(3)}>
              <rect x="48" y="49" width="73" height="96" rx="12" transform="rotate(-12 48 49)" fill="#f38591" />
              <rect x="144" y="35" width="73" height="106" rx="12" fill="#ffe18a" />
              <rect x="239" y="49" width="73" height="96" rx="12" transform="rotate(12 239 49)" fill="#76d4c3" />
              <path d="M62 71q18-20 36 0-18 23-36 0Z" fill="none" stroke="#fff8e9" strokeWidth="4" />
              <circle cx="80" cy="71" r="6" fill="#fff8e9" />
              <path d="M161 72q18-25 38 0m-37 18q18-25 38 0m-37 18q18-25 38 0" fill="none" stroke="#795333" strokeWidth="4" strokeLinecap="round" />
              <path d="M258 82h35v35h-35Z" fill="none" stroke="#fff8e9" strokeWidth="4" />
              <path d="M264 75v8m23-8v8" stroke="#fff8e9" strokeWidth="4" strokeLinecap="round" />
            </motion.g>
            <path d="M20 160q10-13 20 0m279-102q10-13 20 0" fill="none" stroke="#fff1cc" strokeWidth="4" strokeLinecap="round" />
            <path d="m31 41 4 9 10 1-7 7 2 10-9-5-9 5 2-10-7-7 10-1Z" fill="#fff1a8" />
            <path d="m321 131 4 9 10 1-7 7 2 10-9-5-9 5 2-10-7-7 10-1Z" fill="#fff1a8" />
          </>
        )}
      </svg>
    </div>
  );
}

export default function Page() {
  const [ph, setPh] = useState('intro');
  const [ci, setCi] = useState(0);
  const [si, setSi] = useState(0);
  const [S, setS] = useState({ c: 0, b: 0, f: 0, p: 0 });
  const [done, setDone] = useState(0);
  const [parts, setParts] = useState([]);
  const [anim, setAnim] = useState(false);
  const reduceMotion = useReducedMotion();

  const ch = CH[ci];
  const sc = ch.sc[si];
  const theme = ph === 'intro' || ph === 'result' ? 'intro' : ch.theme;
  const sceneIndex = ph === 'scene' ? si : ph === 'title' ? 0 : -1;
  const sceneKey = sceneIndex >= 0 ? `${ch.id}-${sceneIndex + 1}` : theme;
  const mood = sceneIndex >= 0 && sc.mood ? 'dark' : '';
  const progress = Math.round((done / TOTAL) * 100);
  useEffect(() => {
    document.body.dataset.theme = theme;
    document.body.dataset.mood = mood;
    document.body.dataset.scene = sceneKey;
    const s = SYM[mood ? 'dark' : theme] || SYM.intro;
    setParts(Array.from({ length: 20 }, (_, i) => ({
      s: s[i % s.length],
      l: Math.random() * 100,
      z: 14 + Math.random() * 30,
      d: 9 + Math.random() * 14,
      dl: -Math.random() * 20,
    })));
  }, [theme, mood, sceneKey]);

  useEffect(() => {
    if (ph !== 'result') return;
    setAnim(false);
    const t = setTimeout(() => setAnim(true), 100);
    return () => clearTimeout(t);
  }, [ph]);

  function pick(i) {
    const x = sc.o[i];
    setS((prev) => {
      const n = { ...prev };
      for (const k in x[1]) n[k] += x[1][k];
      return n;
    });
    setDone((d) => d + 1);
    advance();
  }

  function advance() {
    if (si < 2) { setSi(si + 1); setPh('scene'); }
    else if (ci < 2) { setCi(ci + 1); setSi(0); setPh('title'); }
    else setPh('result');
  }

  function restart() {
    setS({ c: 0, b: 0, f: 0, p: 0 });
    setCi(0); setSi(0); setDone(0); setPh('intro');
  }

  useEffect(() => {
    function onKey(e) {
      if (ph === 'scene' && /^[1-3]$/.test(e.key)) pick(Number(e.key) - 1);
      else if (e.key === 'Enter' && document.activeElement.tagName !== 'BUTTON') {
        if (ph === 'intro') setPh('title');
        else if (ph === 'title') { setSi(0); setPh('scene'); }
        else if (ph === 'result') restart();
      }
    }
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  });

  let card = null;

  if (ph === 'intro') {
    card = (
      <>
        <p className="kicker">A storybook of choices · ENG115</p>
        <h1>Walk in Their Shoes</h1>
        <p>Step inside three famous stories. Become the protagonist. Make nine hard choices, then discover what they reveal about <b>you</b>.</p>
        <div className="tags"><span>The Tell-Tale Heart</span><span>The Yellow Wall-Paper</span><span>The Killers</span></div>
        <button className="go animate__animated animate__pulse" onClick={() => setPh('title')}>Begin the journey <span aria-hidden="true">✦</span></button>
      </>
    );
  } else if (ph === 'title') {
    card = (
      <>
        <p className="kicker">Chapter {ci + 1} of 3</p>
        <h2>{ch.title}</h2>
        <p className="by">{ch.by}</p>
        <p><b>{ch.role}</b></p>
        <div className="q">“{ch.q}”</div>
        <button className="go animate__animated animate__pulse" onClick={() => { setSi(0); setPh('scene'); }}>Enter the story <span aria-hidden="true">→</span></button>
      </>
    );
  } else if (ph === 'scene') {
    card = (
      <>
        <p className="kicker">{ch.title} <span aria-hidden="true">·</span> Decision {si + 1} of 3</p>
        <h2>{sc.h}</h2>
        <p>{sc.t}</p>
        <div className="options">
          {sc.o.map((x, i) => (
            <button
              className="opt animate__animated animate__fadeInUp"
              key={i}
              style={{ animationDelay: `${i * 90}ms` }}
              onClick={() => pick(i)}
            >
              <b>{i + 1}</b><span>{x[0]}</span><span className="opt-arrow" aria-hidden="true">↗</span>
            </button>
          ))}
        </div>
        <p className="keyboard-hint">Tip: press 1, 2, or 3 to choose</p>
      </>
    );
  } else {
    const pct = {};
    Object.keys(TR).forEach((k) => {
      const b = bounds(k);
      pct[k] = Math.round(((S[k] - b[0]) / (b[1] - b[0])) * 100);
    });
    let best = 'c';
    Object.keys(TR).forEach((k) => { if (pct[k] > pct[best]) best = k; });
    const a = AR[best];
    card = (
      <>
        <span className="big animate__animated animate__bounceIn" aria-hidden="true">{a[1]}</span>
        <p className="kicker">Your moral profile</p>
        <h1>{a[0]}</h1>
        <p>{a[2]}</p>
        {Object.keys(TR).map((k) => (
          <div className="trait" key={k}>
            <div><span>{TR[k][1]} {TR[k][0]}</span><span>{pct[k]}%</span></div>
            <u><i style={{ width: anim ? pct[k] + '%' : '0%' }} /></u>
          </div>
        ))}
        <p className="by">There are no right answers. Poe, Gilman and Hemingway each ask what happens when guilt, control or fear takes hold of a person, and what the rest of us do about it.</p>
        <button className="go" onClick={restart}>Play again <span aria-hidden="true">↺</span></button>
      </>
    );
  }

  return (
    <>
      <div id="bg" />
      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          className="story-backdrop"
          key={`${sceneKey}-${done}`}
          aria-hidden="true"
          initial={reduceMotion ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={reduceMotion ? undefined : { opacity: 0 }}
          transition={{ duration: reduceMotion ? 0 : 0.25 }}
        >
          <motion.div
            className="story-backdrop__art"
            initial={reduceMotion ? false : { opacity: 0, x: 24, scale: 0.96 }}
            animate={{
              opacity: 1,
              x: 0,
              y: done > 0 ? [0, -4, 0] : 0,
              scale: 1,
            }}
            transition={{ duration: reduceMotion ? 0 : 0.72, ease: 'easeOut' }}
          >
            <StoryIllustration theme={theme} sceneIndex={sceneIndex} reduceMotion={reduceMotion} motionKey={done} reaction={null} />
          </motion.div>
          <div className="story-stickers">
            {(STORY_CAST[sceneKey] || STORY_CAST.intro).map((sticker, index) => (
              <motion.span
                className={`story-sticker story-sticker--${index + 1}`}
                key={`${sceneKey}-${done}-${index}`}
                initial={reduceMotion ? false : { opacity: 0, scale: 0.5, rotate: index % 2 ? 12 : -12 }}
                animate={reduceMotion ? {} : {
                  opacity: 1,
                  y: [0, index % 2 ? 7 : -7, 0],
                  rotate: [index % 2 ? 4 : -4, index % 2 ? -4 : 4, index % 2 ? 4 : -4],
                  scale: [1, 1.04, 1],
                }}
                transition={{
                  duration: reduceMotion ? 0 : 2.8 + index * 0.15,
                  repeat: reduceMotion ? 0 : Infinity,
                  delay: index * 0.07,
                  ease: 'easeInOut',
                }}
              >
                {sticker}
              </motion.span>
            ))}
          </div>
        </motion.div>
      </AnimatePresence>
      <div id="fx" aria-hidden="true">
        {parts.map((p, i) => (
          <span key={i} style={{ left: p.l + '%', fontSize: p.z + 'px', animationDuration: p.d + 's', animationDelay: p.dl + 's' }}>{p.s}</span>
        ))}
      </div>
      <div id="bar" role="progressbar" aria-label="Story progress" aria-valuemin="0" aria-valuemax={TOTAL} aria-valuenow={done}>
        <i style={{ width: progress + '%' }} />
      </div>
      <main id="app">
        <div className="journey">
          <header className="journey-top">
            <div className="brand-mark"><span aria-hidden="true">✦</span> Little Big Choices</div>
            <span className="journey-label">An interactive storybook</span>
          </header>
          <div className="progress-copy">
            <span>{ph === 'intro' ? 'Your story starts here' : ph === 'result' ? 'Journey complete' : `Chapter ${ci + 1} · ${ch.title}`}</span>
            <span>{done} <span aria-hidden="true">/</span> {TOTAL} choices</span>
          </div>
          <div className="progress-track" aria-hidden="true"><i style={{ width: progress + '%' }} /></div>
          <AnimatePresence mode="wait" initial={false}>
            <motion.section
              className="card"
              key={ph + ci + si}
              aria-live="polite"
              aria-atomic="true"
              initial={reduceMotion ? false : { opacity: 0, y: 18, scale: 0.985 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={reduceMotion ? undefined : { opacity: 0, y: -12, scale: 0.99 }}
              transition={{ duration: reduceMotion ? 0 : 0.28, ease: 'easeOut' }}
            >
              {card}
            </motion.section>
          </AnimatePresence>
          <footer className="journey-footer">
            <span aria-hidden="true">✧</span> Your choices shape the story <span aria-hidden="true">✧</span>
          </footer>
        </div>
      </main>
    </>
  );
}
