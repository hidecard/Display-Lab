import React, { useMemo, useState, useEffect, useRef } from 'react';
import { createRoot } from 'react-dom/client';
import 'bootstrap/dist/css/bootstrap.min.css';

const STORAGE_KEY = 'display-lab-config-v2';

const Icon = (props) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props} />
);

const Section = ({ title, children }) => (
  <div className="rounded-3 border border-secondary-subtle bg-white shadow-sm p-3 p-md-4 mb-4">
    <div className="d-flex align-items-center gap-2 pb-2 mb-3 border-bottom">
      <div className="rounded-2 bg-primary p-1 d-inline-flex align-items-center justify-content-center" style={{ width: 28, height: 28 }}>
        <Icon className="text-white" viewBox="0 0 24 24">
          <rect x="3" y="3" width="18" height="18" rx="2" />
          <path d="M3 9h18" />
          <path d="M9 21V9" />
        </Icon>
      </div>
      <h2 className="h5 m-0">{title}</h2>
    </div>
    {children}
  </div>
);

const Labeled = ({ label, children }) => (
  <div className="mb-3">
    <label className="form-label fw-semibold small text-secondary d-block">{label}</label>
    {children}
  </div>
);

function App() {
  // Core
  const [display, setDisplay] = useState('flex');
  const [items, setItems] = useState(3);

  // Flex
  const [gap, setGap] = useState(12);
  const [flexDirection, setFlexDirection] = useState('row');
  const [flexWrap, setFlexWrap] = useState('nowrap');
  const [justifyContent, setJustifyContent] = useState('flex-start');
  const [alignItems, setAlignItems] = useState('stretch');

  // Grid
  const [gridCols, setGridCols] = useState(3);
  const [gridAutoRows, setGridAutoRows] = useState(120);
  const [rowGap, setRowGap] = useState(12);
  const [colGap, setColGap] = useState(12);

  // Box styling
  const [boxMinW, setBoxMinW] = useState(80);
  const [boxMinH, setBoxMinH] = useState(80);
  const [borderRadius, setBorderRadius] = useState(12);
  const [borderWidth, setBorderWidth] = useState(1);
  const [borderStyle, setBorderStyle] = useState('solid');
  const [borderColor, setBorderColor] = useState('#e5e7eb');
  const [showIndex, setShowIndex] = useState(true);

  // Position
  const [positionMode, setPositionMode] = useState('static');
  const [top, setTop] = useState(0);
  const [right, setRight] = useState(0);
  const [bottom, setBottom] = useState(0);
  const [left, setLeft] = useState(0);
  const [zIndex, setZIndex] = useState(1);
  const [positionIndices, setPositionIndices] = useState('');

  // Animation
  const [animName, setAnimName] = useState('none');
  const [animDuration, setAnimDuration] = useState(800);
  const [animDelay, setAnimDelay] = useState(0);
  const [animTiming, setAnimTiming] = useState('ease');
  const [animIteration, setAnimIteration] = useState(1);
  const [animInfinite, setAnimInfinite] = useState(false);
  const [animationIndices, setAnimationIndices] = useState('');

  // Persist
  useEffect(() => {
    try {
      const str = localStorage.getItem(STORAGE_KEY);
      if (str) {
        const s = JSON.parse(str);
        Object.entries(s).forEach(([k, v]) => {
          if (k in stateSetters) stateSetters[k](v);
        });
      }
    } catch {}
  }, []);
  useEffect(() => {
    const s = getState();
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(s)); } catch {}
  });

  const stateSetters = {
    display: setDisplay, items: setItems, gap: setGap, flexDirection: setFlexDirection, flexWrap: setFlexWrap,
    justifyContent: setJustifyContent, alignItems: setAlignItems, gridCols: setGridCols, gridAutoRows: setGridAutoRows,
    rowGap: setRowGap, colGap: setColGap, boxMinW: setBoxMinW, boxMinH: setBoxMinH, borderRadius: setBorderRadius,
    borderWidth: setBorderWidth, borderStyle: setBorderStyle, borderColor: setBorderColor, showIndex: setShowIndex,
    positionMode: setPositionMode, top: setTop, right: setRight, bottom: setBottom, left: setLeft, zIndex: setZIndex,
    positionIndices: setPositionIndices, animName: setAnimName, animDuration: setAnimDuration, animDelay: setAnimDelay,
    animTiming: setAnimTiming, animIteration: setAnimIteration, animInfinite: setAnimInfinite, animationIndices: setAnimationIndices,
  };
  const getState = () => ({ display, items, gap, flexDirection, flexWrap, justifyContent, alignItems, gridCols, gridAutoRows, rowGap, colGap, boxMinW, boxMinH, borderRadius, borderWidth, borderStyle, borderColor, showIndex, positionMode, top, right, bottom, left, zIndex, positionIndices, animName, animDuration, animDelay, animTiming, animIteration, animInfinite, animationIndices });

  const parseIndices = (s) => {
    const trimmed = (s || '').trim();
    if (!trimmed) return new Set();
    const idxs = trimmed.split(',').map(x => parseInt(x.trim(), 10)).filter(n => Number.isFinite(n) && n >= 1 && n <= items);
    return new Set(idxs);
  };

  const positionTargets = useMemo(() => parseIndices(positionIndices), [positionIndices, items]);
  const animationTargets = useMemo(() => parseIndices(animationIndices), [animationIndices, items]);

  const needRelativeContainer = useMemo(() => positionMode === 'absolute' && (positionTargets.size === 0 || positionTargets.size > 0), [positionMode, positionTargets]);

  const containerStyle = useMemo(() => {
    const s = { background: '#fff', border: '1px solid #e5e7eb', borderRadius: 16, minHeight: 220, padding: 12 };
    if (needRelativeContainer) s.position = 'relative';
    if (display === 'flex') {
      Object.assign(s, { display: 'flex', gap: `${gap}px`, flexDirection, flexWrap, justifyContent, alignItems });
    } else if (display === 'grid') {
      Object.assign(s, { display: 'grid', gridTemplateColumns: `repeat(${gridCols}, minmax(0, 1fr))`, gridAutoRows: `${gridAutoRows}px`, rowGap: `${rowGap}px`, columnGap: `${colGap}px` });
    } else {
      Object.assign(s, { display });
    }
    return s;
  }, [display, gap, flexDirection, flexWrap, justifyContent, alignItems, gridCols, gridAutoRows, rowGap, colGap, needRelativeContainer]);

  const boxBaseStyle = useMemo(() => ({
    minWidth: `${boxMinW}px`, minHeight: `${boxMinH}px`, borderRadius: `${borderRadius}px`, border: `${borderWidth}px ${borderStyle} ${borderColor}`, display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'linear-gradient(180deg, #f9fafb, #f3f4f6)'
  }), [boxMinW, boxMinH, borderRadius, borderWidth, borderStyle, borderColor]);

  const animationString = useMemo(() => {
    if (animName === 'none') return '';
    const iter = animInfinite ? 'infinite' : Math.max(1, animIteration);
    return `${animName} ${animDuration}ms ${animTiming} ${animDelay}ms ${iter}`;
  }, [animName, animDuration, animTiming, animDelay, animIteration, animInfinite]);

  const htmlCode = useMemo(() => {
    const boxes = Array.from({ length: items }).map((_, i) => `  <div class="box">${showIndex ? `Box ${i + 1}` : ''}</div>`).join('\n');
    return `<div class="playground">\n${boxes}\n</div>`;
  }, [items, showIndex]);

  const cssCode = useMemo(() => {
    const lines = [`.playground {`];
    if (display === 'flex') {
      lines.push(`  display: flex;`, `  gap: ${gap}px;`, `  flex-direction: ${flexDirection};`, `  flex-wrap: ${flexWrap};`, `  justify-content: ${justifyContent};`, `  align-items: ${alignItems};`);
    } else if (display === 'grid') {
      lines.push(`  display: grid;`, `  grid-template-columns: repeat(${gridCols}, minmax(0, 1fr));`, `  grid-auto-rows: ${gridAutoRows}px;`, `  row-gap: ${rowGap}px;`, `  column-gap: ${colGap}px;`);
    } else {
      lines.push(`  display: ${display};`);
    }
    if (needRelativeContainer) lines.push(`  position: relative;`);
    lines.push(`}`);

    const keyframes = [];
    if (animName === 'fade-in') keyframes.push(`@keyframes fade-in { 0% { opacity: 0; } 100% { opacity: 1; } }`);
    if (animName === 'slide-up') keyframes.push(`@keyframes slide-up { 0% { transform: translateY(10px); opacity: 0; } 100% { transform: translateY(0); opacity: 1; } }`);
    if (animName === 'pulse') keyframes.push(`@keyframes pulse { 0%, 100% { opacity: 1; } 50% { opacity: 0.5; } }`);
    if (animName === 'spin') keyframes.push(`@keyframes spin { to { transform: rotate(360deg); } }`);
    if (animName === 'bounce') keyframes.push(`@keyframes bounce { 0%, 100% { transform: translateY(-6%); animation-timing-function: cubic-bezier(0.8,0,1,1); } 50% { transform: translateY(0); animation-timing-function: cubic-bezier(0,0,0.2,1); } }`);

    const animCss = () => `  animation: ${animName} ${animDuration}ms ${animTiming} ${animDelay}ms ${animInfinite ? 'infinite' : Math.max(1, animIteration)};`;

    const posCss = () => {
      const out = [];
      out.push(`  position: ${positionMode};`);
      if (top) out.push(`  top: ${top}px;`);
      if (right) out.push(`  right: ${right}px;`);
      if (bottom) out.push(`  bottom: ${bottom}px;`);
      if (left) out.push(`  left: ${left}px;`);
      out.push(`  z-index: ${zIndex};`);
      return out;
    };

    const perItem = [];
    const posTargets = Array.from(positionTargets);
    const animTargets = Array.from(animationTargets);

    const boxBase = [
      `.box {`,
      `  min-width: ${boxMinW}px;`,
      `  min-height: ${boxMinH}px;`,
      `  border-radius: ${borderRadius}px;`,
      `  border: ${borderWidth}px ${borderStyle} ${borderColor};`,
      `  display: flex;`,
      `  align-items: center;`,
      `  justify-content: center;`,
      `  background: linear-gradient(180deg, #f9fafb, #f3f4f6);`,
    ];

    if (positionMode !== 'static') {
      if (posTargets.length === 0) boxBase.push(...posCss()); else posTargets.forEach(n => { perItem.push(`.playground > .box:nth-child(${n}) {`); perItem.push(...posCss()); perItem.push('}'); });
    }
    if (animName !== 'none') {
      if (animTargets.length === 0) boxBase.push(animCss()); else animTargets.forEach(n => { perItem.push(`.playground > .box:nth-child(${n}) {`); perItem.push(animCss()); perItem.push('}'); });
    }
    boxBase.push('}');

    return [
      ...keyframes,
      ...lines,
      ...boxBase,
      ...perItem,
    ].join('\n');
  }, [display, gap, flexDirection, flexWrap, justifyContent, alignItems, gridCols, gridAutoRows, rowGap, colGap, needRelativeContainer, boxMinW, boxMinH, borderRadius, borderWidth, borderStyle, borderColor, positionMode, top, right, bottom, left, zIndex, positionTargets, animName, animDuration, animDelay, animTiming, animIteration, animInfinite, animationTargets]);

  const tailwindHtml = useMemo(() => {
    const cont = [];
    if (display === 'flex') cont.push('flex', `gap-[${gap}px]`, flexDirection === 'row' ? 'flex-row' : flexDirection === 'row-reverse' ? 'flex-row-reverse' : flexDirection === 'column' ? 'flex-col' : 'flex-col-reverse', flexWrap === 'nowrap' ? 'flex-nowrap' : flexWrap === 'wrap' ? 'flex-wrap' : 'flex-wrap-reverse', justifyContent.replace('flex-', 'justify-').replace('space-', 'justify-'), alignItems === 'stretch' ? 'items-stretch' : `items-${alignItems.replace('flex-', '')}`);
    else if (display === 'grid') cont.push('grid', `grid-cols-${gridCols}`, `[grid-auto-rows:${gridAutoRows}px]`, `gap-y-[${rowGap}px]`, `gap-x-[${colGap}px]`);
    else cont.push(`[display:${display}]`);
    if (needRelativeContainer) cont.push('relative');

    const box = [`min-w-[${boxMinW}px]`, `min-h-[${boxMinH}px]`, `rounded-[${borderRadius}px]`, `border-[${borderWidth}px]`, borderStyle === 'dashed' ? 'border-dashed' : borderStyle === 'dotted' ? 'border-dotted' : borderStyle === 'double' ? 'border-double' : 'border-solid', `border-[${borderColor}]`, 'flex', 'items-center', 'justify-center', `bg-[linear-gradient(180deg,#f9fafb,#f3f4f6)]`];

    const boxes = Array.from({ length: items }).map((_, i) => {
      const cls = [...box];
      const idx = i + 1;
      const posApplies = positionMode !== 'static' && (positionTargets.size === 0 || positionTargets.has(idx));
      if (posApplies) {
        cls.push(positionMode);
        if (top) cls.push(`top-[${top}px]`);
        if (right) cls.push(`right-[${right}px]`);
        if (bottom) cls.push(`bottom-[${bottom}px]`);
        if (left) cls.push(`left-[${left}px]`);
        if (zIndex) cls.push(`z-[${zIndex}]`);
      }
      const animApplies = animName !== 'none' && (animationTargets.size === 0 || animationTargets.has(idx));
      if (animApplies) {
        if (['spin', 'pulse', 'bounce'].includes(animName)) cls.push(`animate-${animName}`);
        else cls.push(`[animation:${animName}_${animDuration}ms_${animTiming}_${animDelay}ms_${animInfinite ? 'infinite' : Math.max(1, animIteration)}]`);
      }
      return `  <div class="box ${cls.join(' ')}">${showIndex ? `Box ${idx}` : ''}</div>`;
    }).join('\n');

    return `<div class="playground ${cont.join(' ')}">\n${boxes}\n</div>`;
  }, [display, gap, flexDirection, flexWrap, justifyContent, alignItems, gridCols, gridAutoRows, rowGap, colGap, needRelativeContainer, items, boxMinW, boxMinH, borderRadius, borderWidth, borderStyle, borderColor, showIndex, positionMode, positionTargets, top, right, bottom, left, zIndex, animName, animationTargets, animDuration, animTiming, animDelay, animIteration, animInfinite]);

  const exportToCodePen = () => {
    const data = { title: 'Css‑Labs', html: htmlCode, css: cssCode, editors: '110', layout: 'left' };
    const f = document.createElement('form');
    f.method = 'POST'; f.action = 'https://codepen.io/pen/define'; f.target = '_blank';
    const i = document.createElement('input'); i.type = 'hidden'; i.name = 'data'; i.value = JSON.stringify(data);
    f.appendChild(i); document.body.appendChild(f); f.submit(); document.body.removeChild(f);
  };

  const CodePanel = ({ title, code }) => (
    <div className="rounded-3 border border-secondary-subtle bg-dark-subtle overflow-hidden">
      <div className="d-flex justify-content-between align-items-center px-3 py-2 bg-white border-bottom">
        <div className="d-flex align-items-center gap-2 fw-semibold small text-secondary">
          <Icon className="text-primary" viewBox="0 0 24 24"><polyline points="16 18 22 12 16 6" /><polyline points="8 6 2 12 8 18" /><line x1="12" y1="2" x2="12" y2="22" /></Icon>
          {title}
        </div>
        <button type="button" className="btn btn-sm btn-outline-secondary" onClick={() => navigator.clipboard.writeText(code)}>Copy</button>
      </div>
      <pre className="m-0 p-3 small bg-dark text-white overflow-auto"><code>{code}</code></pre>
    </div>
  );

  return (
    <div className="min-vh-100 bg-body-tertiary py-3 py-md-4">
      <div className="container-xxl">
        <header className="rounded-3 border border-secondary-subtle bg-white p-3 p-md-4 mb-4">
          <div className="d-flex flex-wrap align-items-center justify-content-between gap-3">
            <div className="d-flex align-items-center gap-2">
              <div className="rounded-2 bg-primary text-white d-inline-flex align-items-center justify-content-center" style={{ width: 36, height: 36 }}>
                <Icon viewBox="0 0 24 24"><rect x="3" y="3" width="18" height="18" rx="2" /><path d="M3 9h18" /><path d="M9 21V9" /></Icon>
              </div>
              <div>
                <h1 className="h4 m-0">Css‑Labs</h1>
                <div className="text-secondary small">Interactive CSS Playground</div>
              </div>
            </div>
            <div className="d-flex gap-2">
              <button className="btn btn-primary" onClick={exportToCodePen}>Export to CodePen</button>
            </div>
          </div>
        </header>

        <div className="row g-3 g-md-4">
          <div className="col-xl-8">
            <Section title="Live Preview">
              <div className="d-flex flex-wrap align-items-center justify-content-between gap-2 mb-3">
                <div className="small text-secondary">Display</div>
                <div className="btn-group">
                  {['flex','grid','block','inline-block'].map(v => (
                    <button key={v} type="button" className={`btn btn-sm ${display===v?'btn-primary':'btn-outline-secondary'}`} onClick={() => setDisplay(v)}>{v}</button>
                  ))}
                </div>
              </div>
              <div style={containerStyle}>
                {Array.from({ length: items }).map((_, i) => {
                  const idx = i + 1;
                  const style = { ...boxBaseStyle };
                  const posApplies = positionMode !== 'static' && (positionTargets.size === 0 || positionTargets.has(idx));
                  if (posApplies) {
                    style.position = positionMode;
                    if (top) style.top = `${top}px`;
                    if (right) style.right = `${right}px`;
                    if (bottom) style.bottom = `${bottom}px`;
                    if (left) style.left = `${left}px`;
                    style.zIndex = zIndex;
                  }
                  const animApplies = animName !== 'none' && (animationTargets.size === 0 || animationTargets.has(idx));
                  if (animApplies) style.animation = animationString;

                  return <div key={i} style={style}>{showIndex ? `Box ${idx}` : ''}</div>;
                })}
              </div>
            </Section>

            <Section title="Generated Code">
              <div className="row g-3">
                <div className="col-md-6"><CodePanel title="HTML" code={htmlCode} /></div>
                <div className="col-md-6"><CodePanel title="CSS" code={cssCode} /></div>
                <div className="col-12"><CodePanel title="Tailwind HTML" code={tailwindHtml} /></div>
              </div>
            </Section>
          </div>

          <div className="col-xl-4">
            <Section title="Quick Controls">
              <div className="row g-2">
                <div className="col-12">
                  <Labeled label="Items">
                    <input type="range" className="form-range" min={1} max={24} value={items} onChange={(e)=>setItems(parseInt(e.target.value))} />
                  </Labeled>
                </div>
                {display === 'grid' ? (
                  <>
                    <div className="col-6"><Labeled label="Columns"><input type="number" className="form-control" min={1} max={12} value={gridCols} onChange={(e)=>setGridCols(parseInt(e.target.value||1))} /></Labeled></div>
                    <div className="col-6"><Labeled label="Row height (px)"><input type="number" className="form-control" min={40} max={300} step={10} value={gridAutoRows} onChange={(e)=>setGridAutoRows(parseInt(e.target.value||120))} /></Labeled></div>
                    <div className="col-6"><Labeled label="Row gap (px)"><input type="number" className="form-control" min={0} max={64} step={2} value={rowGap} onChange={(e)=>setRowGap(parseInt(e.target.value||0))} /></Labeled></div>
                    <div className="col-6"><Labeled label="Column gap (px)"><input type="number" className="form-control" min={0} max={64} step={2} value={colGap} onChange={(e)=>setColGap(parseInt(e.target.value||0))} /></Labeled></div>
                  </>
                ) : (
                  <div className="col-12"><Labeled label="Gap (px)"><input type="number" className="form-control" min={0} max={64} step={2} value={gap} onChange={(e)=>setGap(parseInt(e.target.value||0))} /></Labeled></div>
                )}

                {display === 'flex' && (
                  <>
                    <div className="col-6"><Labeled label="flex-direction"><select className="form-select" value={flexDirection} onChange={(e)=>setFlexDirection(e.target.value)}><option>row</option><option>row-reverse</option><option>column</option><option>column-reverse</option></select></Labeled></div>
                    <div className="col-6"><Labeled label="flex-wrap"><select className="form-select" value={flexWrap} onChange={(e)=>setFlexWrap(e.target.value)}><option>nowrap</option><option>wrap</option><option>wrap-reverse</option></select></Labeled></div>
                    <div className="col-6"><Labeled label="justify-content"><select className="form-select" value={justifyContent} onChange={(e)=>setJustifyContent(e.target.value)}><option>flex-start</option><option>center</option><option>flex-end</option><option>space-between</option><option>space-around</option><option>space-evenly</option></select></Labeled></div>
                    <div className="col-6"><Labeled label="align-items"><select className="form-select" value={alignItems} onChange={(e)=>setAlignItems(e.target.value)}><option>stretch</option><option>flex-start</option><option>center</option><option>flex-end</option><option>baseline</option></select></Labeled></div>
                  </>
                )}

                <div className="col-6"><Labeled label="Box min-width (px)"><input type="number" className="form-control" min={20} max={300} step={10} value={boxMinW} onChange={(e)=>setBoxMinW(parseInt(e.target.value||80))} /></Labeled></div>
                <div className="col-6"><Labeled label="Box min-height (px)"><input type="number" className="form-control" min={20} max={300} step={10} value={boxMinH} onChange={(e)=>setBoxMinH(parseInt(e.target.value||80))} /></Labeled></div>

                <div className="col-12"><Labeled label="Border radius (px)"><input type="range" className="form-range" min={0} max={32} value={borderRadius} onChange={(e)=>setBorderRadius(parseInt(e.target.value))} /></Labeled></div>
                <div className="col-4"><Labeled label="Border width (px)"><input type="number" className="form-control" min={0} max={16} value={borderWidth} onChange={(e)=>setBorderWidth(parseInt(e.target.value||0))} /></Labeled></div>
                <div className="col-4"><Labeled label="Border style"><select className="form-select" value={borderStyle} onChange={(e)=>setBorderStyle(e.target.value)}><option>solid</option><option>dashed</option><option>dotted</option><option>double</option></select></Labeled></div>
                <div className="col-4"><Labeled label="Border color"><input type="color" className="form-control form-control-color" value={borderColor} onChange={(e)=>setBorderColor(e.target.value)} /></Labeled></div>

                <div className="col-12"><Labeled label="Show box index"><div className="form-check form-switch"><input className="form-check-input" type="checkbox" checked={showIndex} onChange={(e)=>setShowIndex(e.target.checked)} /></div></Labeled></div>

                <div className="col-12"><hr className="my-2" /></div>
                <div className="col-12"><h6 className="fw-bold small text-secondary">Position</h6></div>
                <div className="col-6"><Labeled label="position"><select className="form-select" value={positionMode} onChange={(e)=>setPositionMode(e.target.value)}><option>static</option><option>relative</option><option>absolute</option><option>fixed</option><option>sticky</option></select></Labeled></div>
                <div className="col-6"><Labeled label="z-index"><input type="number" className="form-control" value={zIndex} onChange={(e)=>setZIndex(parseInt(e.target.value||0))} /></Labeled></div>
                <div className="col-3"><Labeled label="top"><input type="number" className="form-control" value={top} onChange={(e)=>setTop(parseInt(e.target.value||0))} /></Labeled></div>
                <div className="col-3"><Labeled label="right"><input type="number" className="form-control" value={right} onChange={(e)=>setRight(parseInt(e.target.value||0))} /></Labeled></div>
                <div className="col-3"><Labeled label="bottom"><input type="number" className="form-control" value={bottom} onChange={(e)=>setBottom(parseInt(e.target.value||0))} /></Labeled></div>
                <div className="col-3"><Labeled label="left"><input type="number" className="form-control" value={left} onChange={(e)=>setLeft(parseInt(e.target.value||0))} /></Labeled></div>
                <div className="col-12"><Labeled label="Apply to indices (e.g. 1,3,5)"><input type="text" className="form-control" value={positionIndices} onChange={(e)=>setPositionIndices(e.target.value)} /></Labeled></div>

                <div className="col-12"><hr className="my-2" /></div>
                <div className="col-12"><h6 className="fw-bold small text-secondary">Animation</h6></div>
                <div className="col-6"><Labeled label="name"><select className="form-select" value={animName} onChange={(e)=>setAnimName(e.target.value)}><option>none</option><option>fade-in</option><option>slide-up</option><option>pulse</option><option>spin</option><option>bounce</option></select></Labeled></div>
                <div className="col-6"><Labeled label="timing"><select className="form-select" value={animTiming} onChange={(e)=>setAnimTiming(e.target.value)}><option>ease</option><option>linear</option><option>ease-in</option><option>ease-out</option><option>ease-in-out</option></select></Labeled></div>
                <div className="col-4"><Labeled label="duration (ms)"><input type="number" className="form-control" min={50} max={10000} step={50} value={animDuration} onChange={(e)=>setAnimDuration(parseInt(e.target.value||800))} /></Labeled></div>
                <div className="col-4"><Labeled label="delay (ms)"><input type="number" className="form-control" min={0} max={5000} step={50} value={animDelay} onChange={(e)=>setAnimDelay(parseInt(e.target.value||0))} /></Labeled></div>
                <div className="col-4"><Labeled label="iterations"><input type="number" className="form-control" min={1} max={50} step={1} value={animIteration} onChange={(e)=>setAnimIteration(parseInt(e.target.value||1))} /></Labeled></div>
                <div className="col-12"><Labeled label="infinite"><div className="form-check form-switch"><input className="form-check-input" type="checkbox" checked={animInfinite} onChange={(e)=>setAnimInfinite(e.target.checked)} /></div></Labeled></div>
                <div className="col-12"><Labeled label="Apply to indices (e.g. 2,4)"><input type="text" className="form-control" value={animationIndices} onChange={(e)=>setAnimationIndices(e.target.value)} /></Labeled></div>
              </div>
            </Section>
          </div>
        </div>

        <footer className="rounded-3 border border-secondary-subtle bg-white p-3 p-md-4 mt-4">
          <div className="d-flex flex-wrap align-items-center justify-content-between gap-2 small text-secondary">
            <div>Css‑Labs • Open source educational tool</div>
            <div>© 2025</div>
          </div>
        </footer>
      </div>
    </div>
  );
}

const root = createRoot(document.getElementById('root'));
root.render(<App />);
