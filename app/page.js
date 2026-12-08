'use client';
import { useState, useEffect } from 'react';
import { CH, TR, AR, SYM } from './data';

const TOTAL = 9;

function bounds(k) {
  let mn = 0, mx = 0;
  CH.forEach((c) => c.sc.forEach((s) => {
    const v = s.o.map((o) => o[1][k] || 0);
    mn += Math.min(...v);
    mx += Math.max(...v);
  }));
  return [mn, mx];
}

export default function Page() {
  const [ph, setPh] = useState('intro');
  const [ci, setCi] = useState(0);
  const [si, setSi] = useState(0);
  const [S, setS] = useState({ c: 0, b: 0, f: 0, p: 0 });
  const [last, setLast] = useState(null);
  const [done, setDone] = useState(0);
  const [parts, setParts] = useState([]);
  const [anim, setAnim] = useState(false);

  const ch = CH[ci];
  const sc = ch.sc[si];
  const theme = ph === 'intro' || ph === 'result' ? 'intro' : ch.theme;
  const mood = (ph === 'scene' || ph === 'echo') && sc.mood ? 'dark' : '';

  useEffect(() => {
    document.body.dataset.theme = theme;
    document.body.dataset.mood = mood;
    const s = SYM[mood ? 'dark' : theme] || SYM.intro;
    setParts(Array.from({ length: 20 }, (_, i) => ({
      s: s[i % s.length],
      l: Math.random() * 100,
      z: 14 + Math.random() * 30,
      d: 9 + Math.random() * 14,
      dl: -Math.random() * 20,
    })));
  }, [theme, mood]);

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
    setLast(x);
    setPh('echo');
  }

  function next() {
    if (si < 2) { setSi(si + 1); setPh('scene'); }
    else if (ci < 2) { setCi(ci + 1); setSi(0); setPh('title'); }
    else setPh('result');
  }

  function restart() {
    setS({ c: 0, b: 0, f: 0, p: 0 });
    setCi(0); setSi(0); setDone(0); setLast(null); setPh('intro');
  }

  useEffect(() => {
    function onKey(e) {
      if (ph === 'scene' && /^[1-3]$/.test(e.key)) pick(Number(e.key) - 1);
      else if (e.key === 'Enter' && document.activeElement.tagName !== 'BUTTON') {
        if (ph === 'intro') setPh('title');
        else if (ph === 'title') { setSi(0); setPh('scene'); }
        else if (ph === 'echo') next();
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
        <span className="big">📖</span>
        <p className="kicker">An interactive moral experience · ENG115</p>
        <h1>Walk in Their Shoes</h1>
        <p>Step inside three famous stories. Become the protagonist. Make nine hard choices, then discover what they reveal about <b>you</b>.</p>
        <div className="tags"><span>The Tell-Tale Heart</span><span>The Yellow Wall-Paper</span><span>The Killers</span></div>
        <button className="go" onClick={() => setPh('title')}>Begin the journey ✦</button>
      </>
    );
  } else if (ph === 'title') {
    card = (
      <>
        <span className="big">{ch.ico}</span>
        <p className="kicker">Chapter {ci + 1} of 3</p>
        <h2>{ch.title}</h2>
        <p className="by">{ch.by}</p>
        <p><b>{ch.role}</b></p>
        <div className="q">“{ch.q}”</div>
        <button className="go" onClick={() => { setSi(0); setPh('scene'); }}>Enter the story →</button>
      </>
    );
  } else if (ph === 'scene') {
    card = (
      <>
        <p className="kicker">{ch.title} · Decision {si + 1} of 3</p>
        <h2>{sc.h}</h2>
        <p>{sc.t}</p>
        {sc.o.map((x, i) => (
          <button className="opt" key={i} onClick={() => pick(i)}><b>{i + 1}</b>{x[0]}</button>
        ))}
      </>
    );
  } else if (ph === 'echo') {
    card = (
      <>
        <p className="kicker">You chose</p>
        <h2>“{last[0]}”</h2>
        <div className="echo"><b>Echo from the text</b><br />{last[2]}</div>
        <div className="tags">
          {Object.keys(last[1]).map((k) => (
            <span key={k}>{TR[k][1]} {TR[k][0]}{last[1][k] > 0 ? ' +' : ' '}{last[1][k]}</span>
          ))}
        </div>
        <button className="go" onClick={next}>Continue →</button>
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
        <span className="big">{a[1]}</span>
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
        <button className="go" onClick={restart}>Play again ↺</button>
      </>
    );
  }

  return (
    <>
      <div id="bg" />
      <div id="fx">
        {parts.map((p, i) => (
          <span key={i} style={{ left: p.l + '%', fontSize: p.z + 'px', animationDuration: p.d + 's', animationDelay: p.dl + 's' }}>{p.s}</span>
        ))}
      </div>
      <div id="bar"><i style={{ width: (done / TOTAL) * 100 + '%' }} /></div>
      <main id="app">
        <section className="card" key={ph + ci + si}>{card}</section>
      </main>
    </>
  );
}
