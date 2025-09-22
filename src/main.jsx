import React, { useMemo, useState, useEffect } from 'react';
import { createRoot } from 'react-dom/client';
import 'bootstrap/dist/css/bootstrap.min.css';

const STORAGE_KEY = 'display-lab-config-v3';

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

const Labeled = ({ label, children, hint }) => (
  <div className="mb-3">
    <label className="form-label fw-semibold small text-secondary d-block">{label}</label>
    {children}
    {hint ? <div className="form-text">{hint}</div> : null}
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

  // Transform
  const [rotate, setRotate] = useState(0);
  const [scaleX, setScaleX] = useState(1);
  const [scaleY, setScaleY] = useState(1);
  const [translateX, setTranslateX] = useState(0);
  const [translateY, setTranslateY] = useState(0);
  const [skewX, setSkewX] = useState(0);
  const [skewY, setSkewY] = useState(0);
  const [transformOrigin, setTransformOrigin] = useState('center');
  const [transformIndices, setTransformIndices] = useState('');

  // Transition
  const [transitionProp, setTransitionProp] = useState('transform');
  const [transitionDuration, setTransitionDuration] = useState(300);
  const [transitionTiming, setTransitionTiming] = useState('ease');
  const [transitionDelay, setTransitionDelay] = useState(0);

  // Filter & opacity
  const [blur, setBlur] = useState(0);
  const [brightness, setBrightness] = useState(100);
  const [contrast, setContrast] = useState(100);
  const [grayscale, setGrayscale] = useState(0);
  const [hueRotate, setHueRotate] = useState(0);
  const [invert, setInvert] = useState(0);
  const [saturate, setSaturate] = useState(100);
  const [sepia, setSepia] = useState(0);
  const [opacity, setOpacity] = useState(100);
  const [filterIndices, setFilterIndices] = useState('');

  // Overflow & cursor
  const [containerOverflow, setContainerOverflow] = useState('visible');
  const [boxOverflow, setBoxOverflow] = useState('visible');
  const [cursor, setCursor] = useState('default');

  // Typography
  const [fontSize, setFontSize] = useState(14);
  const [fontWeight, setFontWeight] = useState(600);
  const [textColor, setTextColor] = useState('#334155');
  const [textAlign, setTextAlign] = useState('center');

  // Flex/Grid item
  const [flexGrow, setFlexGrow] = useState(0);
  const [flexShrink, setFlexShrink] = useState(1);
  const [flexBasis, setFlexBasis] = useState(0);
  const [alignSelf, setAlignSelf] = useState('auto');
  const [placeSelf, setPlaceSelf] = useState('auto');

  // Outline
  const [outlineWidth, setOutlineWidth] = useState(0);
  const [outlineStyle, setOutlineStyle] = useState('solid');
  const [outlineColor, setOutlineColor] = useState('#94a3b8');
  const [outlineOffset, setOutlineOffset] = useState(0);

  // Beginner UX & responsive controls
  const [beginner, setBeginner] = useState(true);
  const [showControls, setShowControls] = useState(true);

  // Persist
  const stateSetters = {
    display: setDisplay, items: setItems,
    gap: setGap, flexDirection: setFlexDirection, flexWrap: setFlexWrap, justifyContent: setJustifyContent, alignItems: setAlignItems,
    gridCols: setGridCols, gridAutoRows: setGridAutoRows, rowGap: setRowGap, colGap: setColGap,
    boxMinW: setBoxMinW, boxMinH: setBoxMinH, borderRadius: setBorderRadius, borderWidth: setBorderWidth, borderStyle: setBorderStyle, borderColor: setBorderColor, showIndex: setShowIndex,
    positionMode: setPositionMode, top: setTop, right: setRight, bottom: setBottom, left: setLeft, zIndex: setZIndex, positionIndices: setPositionIndices,
    animName: setAnimName, animDuration: setAnimDuration, animDelay: setAnimDelay, animTiming: setAnimTiming, animIteration: setAnimIteration, animInfinite: setAnimInfinite, animationIndices: setAnimationIndices,
    rotate: setRotate, scaleX: setScaleX, scaleY: setScaleY, translateX: setTranslateX, translateY: setTranslateY, skewX: setSkewX, skewY: setSkewY, transformOrigin: setTransformOrigin, transformIndices: setTransformIndices,
    transitionProp: setTransitionProp, transitionDuration: setTransitionDuration, transitionTiming: setTransitionTiming, transitionDelay: setTransitionDelay,
    blur: setBlur, brightness: setBrightness, contrast: setContrast, grayscale: setGrayscale, hueRotate: setHueRotate, invert: setInvert, saturate: setSaturate, sepia: setSepia, opacity: setOpacity, filterIndices: setFilterIndices,
    containerOverflow: setContainerOverflow, boxOverflow: setBoxOverflow, cursor: setCursor,
    fontSize: setFontSize, fontWeight: setFontWeight, textColor: setTextColor, textAlign: setTextAlign,
    flexGrow: setFlexGrow, flexShrink: setFlexShrink, flexBasis: setFlexBasis, alignSelf: setAlignSelf, placeSelf: setPlaceSelf,
    outlineWidth: setOutlineWidth, outlineStyle: setOutlineStyle, outlineColor: setOutlineColor, outlineOffset: setOutlineOffset,
  };
  const getState = () => ({ display, items, gap, flexDirection, flexWrap, justifyContent, alignItems, gridCols, gridAutoRows, rowGap, colGap, boxMinW, boxMinH, borderRadius, borderWidth, borderStyle, borderColor, showIndex, positionMode, top, right, bottom, left, zIndex, positionIndices, animName, animDuration, animDelay, animTiming, animIteration, animInfinite, animationIndices, rotate, scaleX, scaleY, translateX, translateY, skewX, skewY, transformOrigin, transformIndices, transitionProp, transitionDuration, transitionTiming, transitionDelay, blur, brightness, contrast, grayscale, hueRotate, invert, saturate, sepia, opacity, filterIndices, containerOverflow, boxOverflow, cursor, fontSize, fontWeight, textColor, textAlign, flexGrow, flexShrink, flexBasis, alignSelf, placeSelf, outlineWidth, outlineStyle, outlineColor, outlineOffset });

  useEffect(() => {
    try { const str = localStorage.getItem(STORAGE_KEY); if (str) { const s = JSON.parse(str); Object.entries(s).forEach(([k, v]) => { if (k in stateSetters) stateSetters[k](v); }); } } catch {}
  }, []);
  useEffect(() => { try { localStorage.setItem(STORAGE_KEY, JSON.stringify(getState())); } catch {} });

  const parseIndices = (s) => {
    const t = (s || '').trim(); if (!t) return new Set();
    const arr = t.split(',').map(x => parseInt(x.trim(), 10)).filter(n => Number.isFinite(n) && n >= 1 && n <= items);
    return new Set(arr);
  };

  const positionTargets = useMemo(() => parseIndices(positionIndices), [positionIndices, items]);
  const animationTargets = useMemo(() => parseIndices(animationIndices), [animationIndices, items]);
  const transformTargets = useMemo(() => parseIndices(transformIndices), [transformIndices, items]);
  const filterTargets = useMemo(() => parseIndices(filterIndices), [filterIndices, items]);

  const needRelativeContainer = useMemo(() => positionMode === 'absolute' && (positionTargets.size >= 0), [positionMode, positionTargets]);

  const containerStyle = useMemo(() => {
    const s = { background: '#fff', border: '1px solid #e5e7eb', borderRadius: 16, minHeight: 220, padding: 12, overflow: containerOverflow };
    if (needRelativeContainer) s.position = 'relative';
    if (display === 'flex') Object.assign(s, { display: 'flex', gap: `${gap}px`, flexDirection, flexWrap, justifyContent, alignItems });
    else if (display === 'grid') Object.assign(s, { display: 'grid', gridTemplateColumns: `repeat(${gridCols}, minmax(0, 1fr))`, gridAutoRows: `${gridAutoRows}px`, rowGap: `${rowGap}px`, columnGap: `${colGap}px` });
    else Object.assign(s, { display });
    return s;
  }, [display, gap, flexDirection, flexWrap, justifyContent, alignItems, gridCols, gridAutoRows, rowGap, colGap, containerOverflow, needRelativeContainer]);

  const transformStr = useMemo(() => {
    const parts = [];
    if (translateX) parts.push(`translateX(${translateX}px)`);
    if (translateY) parts.push(`translateY(${translateY}px)`);
    if (rotate) parts.push(`rotate(${rotate}deg)`);
    if (skewX) parts.push(`skewX(${skewX}deg)`);
    if (skewY) parts.push(`skewY(${skewY}deg)`);
    if (scaleX !== 1) parts.push(`scaleX(${scaleX})`);
    if (scaleY !== 1) parts.push(`scaleY(${scaleY})`);
    return parts.join(' ');
  }, [translateX, translateY, rotate, skewX, skewY, scaleX, scaleY]);

  const filterStr = useMemo(() => {
    const parts = [];
    if (blur) parts.push(`blur(${blur}px)`);
    if (brightness !== 100) parts.push(`brightness(${brightness}%)`);
    if (contrast !== 100) parts.push(`contrast(${contrast}%)`);
    if (grayscale) parts.push(`grayscale(${grayscale}%)`);
    if (hueRotate) parts.push(`hue-rotate(${hueRotate}deg)`);
    if (invert) parts.push(`invert(${invert}%)`);
    if (saturate !== 100) parts.push(`saturate(${saturate}%)`);
    if (sepia) parts.push(`sepia(${sepia}%)`);
    return parts.join(' ');
  }, [blur, brightness, contrast, grayscale, hueRotate, invert, saturate, sepia]);

  const transitionStr = useMemo(() => `${transitionProp} ${transitionDuration}ms ${transitionTiming} ${transitionDelay}ms`, [transitionProp, transitionDuration, transitionTiming, transitionDelay]);

  const boxBaseStyle = useMemo(() => ({
    minWidth: `${boxMinW}px`, minHeight: `${boxMinH}px`, borderRadius: `${borderRadius}px`, border: `${borderWidth}px ${borderStyle} ${borderColor}`,
    display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'linear-gradient(180deg, #f9fafb, #f3f4f6)',
    overflow: boxOverflow, cursor, color: textColor, fontSize: `${fontSize}px`, fontWeight, textAlign,
    outline: outlineWidth ? `${outlineWidth}px ${outlineStyle} ${outlineColor}` : undefined, outlineOffset: outlineOffset || undefined,
  }), [boxMinW, boxMinH, borderRadius, borderWidth, borderStyle, borderColor, boxOverflow, cursor, textColor, fontSize, fontWeight, textAlign, outlineWidth, outlineStyle, outlineColor, outlineOffset]);

  const animStr = useMemo(() => {
    if (animName === 'none') return '';
    const iter = animInfinite ? 'infinite' : Math.max(1, animIteration);
    return `${animName} ${animDuration}ms ${animTiming} ${animDelay}ms ${iter}`;
  }, [animName, animDuration, animTiming, animDelay, animIteration, animInfinite]);

  const copy = async (text) => { try { await navigator.clipboard.writeText(text); } catch {} };
  const download = (filename, content, type = 'text/plain') => { const blob = new Blob([content], { type }); const url = URL.createObjectURL(blob); const a = document.createElement('a'); a.href = url; a.download = filename; a.click(); URL.revokeObjectURL(url); };
  const resetAll = () => {
    setDisplay('flex'); setItems(3);
    setGap(12); setFlexDirection('row'); setFlexWrap('nowrap'); setJustifyContent('flex-start'); setAlignItems('stretch');
    setGridCols(3); setGridAutoRows(120); setRowGap(12); setColGap(12);
    setBoxMinW(80); setBoxMinH(80); setBorderRadius(12); setBorderWidth(1); setBorderStyle('solid'); setBorderColor('#e5e7eb'); setShowIndex(true);
    setPositionMode('static'); setTop(0); setRight(0); setBottom(0); setLeft(0); setZIndex(1); setPositionIndices('');
    setAnimName('none'); setAnimDuration(800); setAnimDelay(0); setAnimTiming('ease'); setAnimIteration(1); setAnimInfinite(false); setAnimationIndices('');
    setRotate(0); setScaleX(1); setScaleY(1); setTranslateX(0); setTranslateY(0); setSkewX(0); setSkewY(0); setTransformOrigin('center'); setTransformIndices('');
    setTransitionProp('transform'); setTransitionDuration(300); setTransitionTiming('ease'); setTransitionDelay(0);
    setBlur(0); setBrightness(100); setContrast(100); setGrayscale(0); setHueRotate(0); setInvert(0); setSaturate(100); setSepia(0); setOpacity(100); setFilterIndices('');
    setContainerOverflow('visible'); setBoxOverflow('visible'); setCursor('default');
    setFontSize(14); setFontWeight(600); setTextColor('#334155'); setTextAlign('center');
    setFlexGrow(0); setFlexShrink(1); setFlexBasis(0); setAlignSelf('auto'); setPlaceSelf('auto');
    setOutlineWidth(0); setOutlineStyle('solid'); setOutlineColor('#94a3b8'); setOutlineOffset(0);
  };

  const applyPreset = (name) => {
    switch (name) {
      case 'flex-basic':
        setDisplay('flex'); setItems(5); setGap(12); setFlexDirection('row'); setFlexWrap('nowrap'); setJustifyContent('flex-start'); setAlignItems('center'); break;
      case 'flex-wrap':
        setDisplay('flex'); setItems(12); setGap(8); setFlexDirection('row'); setFlexWrap('wrap'); setJustifyContent('flex-start'); setAlignItems('stretch'); break;
      case 'grid-3x3':
        setDisplay('grid'); setItems(9); setGridCols(3); setGridAutoRows(120); setRowGap(12); setColGap(12); break;
      case 'center-all':
        setDisplay('flex'); setItems(4); setGap(12); setFlexDirection('row'); setFlexWrap('nowrap'); setJustifyContent('center'); setAlignItems('center'); break;
      case 'absolute-1':
        setPositionMode('absolute'); setPositionIndices('1'); setTop(16); setLeft(16); setZIndex(10); break;
      case 'fade-in':
        setAnimName('fade-in'); setAnimDuration(800); setAnimDelay(0); setAnimTiming('ease'); setAnimInfinite(false); setAnimationIndices(''); break;
      default:
        break;
    }
  };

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
    if (containerOverflow !== 'visible') lines.push(`  overflow: ${containerOverflow};`);
    lines.push(`}`);

    const keyframes = [];
    if (animName === 'fade-in') keyframes.push(`@keyframes fade-in { 0% { opacity: 0; } 100% { opacity: 1; } }`);
    if (animName === 'slide-up') keyframes.push(`@keyframes slide-up { 0% { transform: translateY(10px); opacity: 0; } 100% { transform: translateY(0); opacity: 1; } }`);
    if (animName === 'pulse') keyframes.push(`@keyframes pulse { 0%, 100% { opacity: 1; } 50% { opacity: 0.5; } }`);
    if (animName === 'spin') keyframes.push(`@keyframes spin { to { transform: rotate(360deg); } }`);
    if (animName === 'bounce') keyframes.push(`@keyframes bounce { 0%, 100% { transform: translateY(-6%); animation-timing-function: cubic-bezier(0.8,0,1,1); } 50% { transform: translateY(0); animation-timing-function: cubic-bezier(0,0,0.2,1); } }`);

    const perItem = [];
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

    const transCss = () => `  transition: ${transitionStr};`;
    const transformCss = () => {
      const out = [];
      if (transformStr) out.push(`  transform: ${transformStr};`);
      if (transformOrigin && transformOrigin !== 'center') out.push(`  transform-origin: ${transformOrigin};`);
      return out;
    };
    const filterCss = () => {
      const out = [];
      if (filterStr) out.push(`  filter: ${filterStr};`);
      if (opacity !== 100) out.push(`  opacity: ${opacity / 100};`);
      return out;
    };

    const itemBox = [
      `.box {`,
      `  min-width: ${boxMinW}px;`,
      `  min-height: ${boxMinH}px;`,
      `  border-radius: ${borderRadius}px;`,
      `  border: ${borderWidth}px ${borderStyle} ${borderColor};`,
      `  display: flex;`,
      `  align-items: center;`,
      `  justify-content: center;`,
      `  background: linear-gradient(180deg, #f9fafb, #f3f4f6);`,
      boxOverflow !== 'visible' ? `  overflow: ${boxOverflow};` : null,
      cursor !== 'default' ? `  cursor: ${cursor};` : null,
      `  color: ${textColor};`,
      `  font-size: ${fontSize}px;`,
      `  font-weight: ${fontWeight};`,
      `  text-align: ${textAlign};`,
      outlineWidth ? `  outline: ${outlineWidth}px ${outlineStyle} ${outlineColor};` : null,
      outlineOffset ? `  outline-offset: ${outlineOffset}px;` : null,
      display === 'flex' ? `  flex: ${flexGrow} ${flexShrink} ${flexBasis ? `${flexBasis}px` : '0'};` : null,
      alignSelf !== 'auto' ? `  align-self: ${alignSelf};` : null,
      display === 'grid' && placeSelf !== 'auto' ? `  place-self: ${placeSelf};` : null,
      transCss(),
    ].filter(Boolean);

    const posTargets = Array.from(positionTargets);
    const animTargets = Array.from(animationTargets);
    const tfTargets = Array.from(transformTargets);
    const flTargets = Array.from(filterTargets);

    if (positionMode !== 'static') {
      if (posTargets.length === 0) itemBox.push(...posCss());
      else posTargets.forEach(n => { perItem.push(`.playground > .box:nth-child(${n}) {`); perItem.push(...posCss()); perItem.push('}'); });
    }
    if (animName !== 'none') {
      const animRule = `  animation: ${animStr};`;
      if (animTargets.length === 0) itemBox.push(animRule);
      else animTargets.forEach(n => { perItem.push(`.playground > .box:nth-child(${n}) {`); perItem.push(animRule); perItem.push('}'); });
    }
    if (transformStr || transformOrigin) {
      const tcss = transformCss();
      if (tfTargets.length === 0) itemBox.push(...tcss);
      else tfTargets.forEach(n => { perItem.push(`.playground > .box:nth-child(${n}) {`); perItem.push(...tcss); perItem.push('}'); });
    }
    if (filterStr || opacity !== 100) {
      const fcss = filterCss();
      if (flTargets.length === 0) itemBox.push(...fcss);
      else flTargets.forEach(n => { perItem.push(`.playground > .box:nth-child(${n}) {`); perItem.push(...fcss); perItem.push('}'); });
    }

    itemBox.push('}');

    return [
      ...keyframes,
      ...lines,
      ...itemBox,
      ...perItem,
    ].join('\n');
  }, [display, gap, flexDirection, flexWrap, justifyContent, alignItems, gridCols, gridAutoRows, rowGap, colGap, containerOverflow, needRelativeContainer, boxMinW, boxMinH, borderRadius, borderWidth, borderStyle, borderColor, boxOverflow, cursor, textColor, fontSize, fontWeight, textAlign, outlineWidth, outlineStyle, outlineColor, outlineOffset, flexGrow, flexShrink, flexBasis, alignSelf, placeSelf, positionMode, top, right, bottom, left, zIndex, positionTargets, animName, animStr, animationTargets, transformStr, transformOrigin, transformTargets, filterStr, opacity, filterTargets, transitionStr]);

  const tailwindHtml = useMemo(() => {
    const cont = [];
    if (display === 'flex') cont.push('flex', `gap-[${gap}px]`, flexDirection === 'row' ? 'flex-row' : flexDirection === 'row-reverse' ? 'flex-row-reverse' : flexDirection === 'column' ? 'flex-col' : 'flex-col-reverse', flexWrap === 'nowrap' ? 'flex-nowrap' : flexWrap === 'wrap' ? 'flex-wrap' : 'flex-wrap-reverse', justifyContent.replace('flex-', 'justify-').replace('space-', 'justify-'), alignItems === 'stretch' ? 'items-stretch' : `items-${alignItems.replace('flex-', '')}`);
    else if (display === 'grid') cont.push('grid', `grid-cols-${gridCols}`, `[grid-auto-rows:${gridAutoRows}px]`, `gap-y-[${rowGap}px]`, `gap-x-[${colGap}px]`);
    else cont.push(`[display:${display}]`);
    if (needRelativeContainer) cont.push('relative');
    if (containerOverflow !== 'visible') cont.push(`overflow-${containerOverflow}`);

    const box = [
      `min-w-[${boxMinW}px]`, `min-h-[${boxMinH}px]`, `rounded-[${borderRadius}px]`, `border-[${borderWidth}px]`, borderStyle === 'dashed' ? 'border-dashed' : borderStyle === 'dotted' ? 'border-dotted' : borderStyle === 'double' ? 'border-double' : 'border-solid', `border-[${borderColor}]`,
      'flex', 'items-center', 'justify-center', `bg-[linear-gradient(180deg,#f9fafb,#f3f4f6)]`,
      boxOverflow !== 'visible' ? `overflow-${boxOverflow}` : null,
      cursor !== 'default' ? `[cursor:${cursor}]` : null,
      `text-[${fontSize}px]`, `font-[${fontWeight}]`, textAlign === 'center' ? 'text-center' : textAlign === 'right' ? 'text-end' : 'text-start', `text-[${textColor}]`,
      outlineWidth ? `[outline:${outlineWidth}px_${outlineStyle}_${outlineColor}]` : null,
      outlineOffset ? `[outline-offset:${outlineOffset}px]` : null,
      display === 'flex' ? (flexGrow === 0 && flexShrink === 1 && !flexBasis ? 'flex-none' : `[flex:${flexGrow}_${flexShrink}_${flexBasis ? `${flexBasis}px` : 0}]`) : null,
      alignSelf !== 'auto' ? `self-${alignSelf}` : null,
      display === 'grid' && placeSelf !== 'auto' ? `place-self-${placeSelf}` : null,
      transitionStr ? `[transition:${transitionStr.replaceAll(' ', '_')}]` : null,
    ].filter(Boolean);

    const t = transformStr ? `[transform:${transformStr.replaceAll(' ', '_')}]` : null;
    const to = transformOrigin && transformOrigin !== 'center' ? `[transform-origin:${transformOrigin.replaceAll(' ', '_')}]` : null;
    const f = filterStr ? `[filter:${filterStr.replaceAll(' ', '_')}]` : null;
    const o = opacity !== 100 ? `opacity-[${opacity}%]` : null;

    const boxes = Array.from({ length: items }).map((_, i) => {
      const idx = i + 1;
      const cls = [...box];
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
      const tfApplies = !transformStr || transformTargets.size === 0 || transformTargets.has(idx);
      if (t && tfApplies) cls.push(t);
      if (to && tfApplies) cls.push(to);
      const flApplies = (!filterStr && opacity === 100) || filterTargets.size === 0 || filterTargets.has(idx);
      if (f && flApplies) cls.push(f);
      if (o && flApplies) cls.push(o);
      return `  <div class="box ${cls.join(' ')}">${showIndex ? `Box ${idx}` : ''}</div>`;
    }).join('\n');

    return `<div class="playground ${cont.join(' ')}">\n${boxes}\n</div>`;
  }, [display, gap, flexDirection, flexWrap, justifyContent, alignItems, gridCols, gridAutoRows, rowGap, colGap, needRelativeContainer, containerOverflow, items, boxMinW, boxMinH, borderRadius, borderWidth, borderStyle, borderColor, boxOverflow, cursor, textColor, fontSize, fontWeight, textAlign, outlineWidth, outlineStyle, outlineColor, outlineOffset, flexGrow, flexShrink, flexBasis, alignSelf, placeSelf, transitionStr, transformStr, transformOrigin, filterStr, opacity, positionMode, positionTargets, top, right, bottom, left, zIndex, animName, animationTargets, animDuration, animTiming, animDelay, animIteration, animInfinite, transformTargets, filterTargets]);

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
            <div className="d-flex flex-wrap gap-2 align-items-center">
              <button type="button" className="btn btn-outline-secondary btn-sm d-xl-none" onClick={() => setShowControls(v => !v)}>{showControls ? 'Hide Controls' : 'Show Controls'}</button>
              <div className="btn-group" role="group" aria-label="Mode">
                <button type="button" className={`btn btn-sm ${beginner ? 'btn-primary' : 'btn-outline-secondary'}`} onClick={() => setBeginner(true)}>Beginner</button>
                <button type="button" className={`btn btn-sm ${!beginner ? 'btn-primary' : 'btn-outline-secondary'}`} onClick={() => setBeginner(false)}>Advanced</button>
              </div>
              <button type="button" className="btn btn-outline-secondary btn-sm" onClick={resetAll}>Reset</button>
              <button type="button" className="btn btn-outline-secondary btn-sm" onClick={() => download('playground.html', htmlCode, 'text/html')}>Download HTML</button>
              <button type="button" className="btn btn-outline-secondary btn-sm" onClick={() => download('styles.css', cssCode, 'text/css')}>Download CSS</button>
              <button className="btn btn-primary" onClick={() => { const data = { title: 'Css‑Labs', html: htmlCode, css: cssCode, editors: '110', layout: 'left' }; const f = document.createElement('form'); f.method = 'POST'; f.action = 'https://codepen.io/pen/define'; f.target = '_blank'; const i = document.createElement('input'); i.type = 'hidden'; i.name = 'data'; i.value = JSON.stringify(data); f.appendChild(i); document.body.appendChild(f); f.submit(); document.body.removeChild(f); }}>Export to CodePen</button>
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
              {beginner && (
                <div className="alert alert-info small mb-3" role="note">
                  Tip — Change Items and Display. For Grid, try Columns and Row height. Adjust Border radius to see corner changes.
                </div>
              )}
              <div style={containerStyle}>
                {Array.from({ length: items }).map((_, i) => {
                  const idx = i + 1;
                  const style = { ...boxBaseStyle };
                  // Position
                  const posApplies = positionMode !== 'static' && (positionTargets.size === 0 || positionTargets.has(idx));
                  if (posApplies) {
                    style.position = positionMode;
                    if (top) style.top = `${top}px`;
                    if (right) style.right = `${right}px`;
                    if (bottom) style.bottom = `${bottom}px`;
                    if (left) style.left = `${left}px`;
                    style.zIndex = zIndex;
                  }
                  // Animation
                  const animApplies = animName !== 'none' && (animationTargets.size === 0 || animationTargets.has(idx));
                  if (animApplies) style.animation = animStr;
                  // Transform
                  const tfApplies = !transformStr || transformTargets.size === 0 || transformTargets.has(idx);
                  if (tfApplies) {
                    if (transformStr) style.transform = transformStr;
                    if (transformOrigin && transformOrigin !== 'center') style.transformOrigin = transformOrigin;
                  }
                  // Filter / opacity
                  const flApplies = (!filterStr && opacity === 100) || filterTargets.size === 0 || filterTargets.has(idx);
                  if (flApplies) {
                    if (filterStr) style.filter = filterStr;
                    if (opacity !== 100) style.opacity = opacity / 100;
                  }
                  // Transition
                  style.transition = transitionStr;
                  // Flex/Grid item
                  if (display === 'flex') style.flex = `${flexGrow} ${flexShrink} ${flexBasis ? `${flexBasis}px` : 0}`;
                  if (alignSelf !== 'auto') style.alignSelf = alignSelf;
                  if (display === 'grid' && placeSelf !== 'auto') style.placeSelf = placeSelf;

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

            <Section title="Learn CSS (Quick Guide)">
              <div className="accordion" id="learnCSS">
                <div className="accordion-item">
                  <h2 className="accordion-header" id="lc1"><button className="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#lc1c">Display modes</button></h2>
                  <div id="lc1c" className="accordion-collapse collapse" data-bs-parent="#learnCSS"><div className="accordion-body small text-secondary">flex lays items on a main axis (row/column). grid creates rows/columns. block/inline(-block) follow normal flow.</div></div>
                </div>
                <div className="accordion-item">
                  <h2 className="accordion-header" id="lc2"><button className="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#lc2c">Flex alignment</button></h2>
                  <div id="lc2c" className="accordion-collapse collapse" data-bs-parent="#learnCSS"><div className="accordion-body small text-secondary">justify-content aligns along the main axis; align-items along the cross axis. flex-wrap can create multiple lines; then align-content aligns the lines.</div></div>
                </div>
                <div className="accordion-item">
                  <h2 className="accordion-header" id="lc3"><button className="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#lc3c">Gap</button></h2>
                  <div id="lc3c" className="accordion-collapse collapse" data-bs-parent="#learnCSS"><div className="accordion-body small text-secondary">gap adds spacing between items for both flex and grid (row-gap/column-gap for grid).</div></div>
                </div>
                <div className="accordion-item">
                  <h2 className="accordion-header" id="lc4"><button className="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#lc4c">Grid basics</button></h2>
                  <div id="lc4c" className="accordion-collapse collapse" data-bs-parent="#learnCSS"><div className="accordion-body small text-secondary">grid-template-columns defines tracks; grid-auto-rows sets implicit row size. place-self aligns a single grid item.</div></div>
                </div>
                <div className="accordion-item">
                  <h2 className="accordion-header" id="lc5"><button className="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#lc5c">Position</button></h2>
                  <div id="lc5c" className="accordion-collapse collapse" data-bs-parent="#learnCSS"><div className="accordion-body small text-secondary">relative offsets from its normal spot; absolute positions inside the nearest positioned ancestor; fixed pins to the viewport; sticky toggles between flow and fixed when crossing a threshold.</div></div>
                </div>
                <div className="accordion-item">
                  <h2 className="accordion-header" id="lc6"><button className="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#lc6c">Transform vs Transition vs Animation</button></h2>
                  <div id="lc6c" className="accordion-collapse collapse" data-bs-parent="#learnCSS"><div className="accordion-body small text-secondary">transform changes geometry (scale/rotate/translate/skew). transition animates a property when it changes. animation runs keyframes over time, can loop.</div></div>
                </div>
                <div className="accordion-item">
                  <h2 className="accordion-header" id="lc7"><button className="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#lc7c">Filters & Opacity</button></h2>
                  <div id="lc7c" className="accordion-collapse collapse" data-bs-parent="#learnCSS"><div className="accordion-body small text-secondary">filter applies visual effects (blur, brightness, etc.). opacity controls transparency (also affects children).</div></div>
                </div>
                <div className="accordion-item">
                  <h2 className="accordion-header" id="lc8"><button className="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#lc8c">Border vs Outline</button></h2>
                  <div id="lc8c" className="accordion-collapse collapse" data-bs-parent="#learnCSS"><div className="accordion-body small text-secondary">border affects layout and can have radius; outline does not take space and doesn’t curve with border-radius.</div></div>
                </div>
              </div>
            </Section>
          </div>

          <div className={`col-xl-4 ${showControls ? '' : 'd-none d-xl-block'}`}>
            <Section title="Quick Controls">
              <div className="row g-2">
                <div className="col-12">
                  <Labeled label="Items"><input type="range" className="form-range" min={1} max={24} value={items} onChange={(e)=>setItems(parseInt(e.target.value))} /></Labeled>
                </div>
                {/* Presets */}
                <div className="col-12">
                  <Labeled label="Presets" hint="One-click examples to explore behaviors">
                    <div className="d-flex flex-wrap gap-2">
                      <button type="button" className="btn btn-sm btn-outline-secondary" onClick={() => applyPreset('flex-basic')}>Flex basic</button>
                      <button type="button" className="btn btn-sm btn-outline-secondary" onClick={() => applyPreset('flex-wrap')}>Flex wrap</button>
                      <button type="button" className="btn btn-sm btn-outline-secondary" onClick={() => applyPreset('grid-3x3')}>Grid 3×3</button>
                      <button type="button" className="btn btn-sm btn-outline-secondary" onClick={() => applyPreset('center-all')}>Center</button>
                      <button type="button" className="btn btn-sm btn-outline-secondary" onClick={() => applyPreset('absolute-1')}>Absolute #1</button>
                      <button type="button" className="btn btn-sm btn-outline-secondary" onClick={() => applyPreset('fade-in')}>Fade-in</button>
                    </div>
                  </Labeled>
                </div>
                {display === 'grid' ? (
                  <>
                    <div className="col-6"><Labeled label="Columns" hint="Number of grid tracks"><input type="number" className="form-control" min={1} max={12} value={gridCols} onChange={(e)=>setGridCols(parseInt(e.target.value||1))} /></Labeled></div>
                    <div className="col-6"><Labeled label="Row height (px)" hint="Implicit row size"><input type="number" className="form-control" min={40} max={300} step={10} value={gridAutoRows} onChange={(e)=>setGridAutoRows(parseInt(e.target.value||120))} /></Labeled></div>
                    <div className="col-6"><Labeled label="Row gap (px)" hint="Space between rows"><input type="number" className="form-control" min={0} max={64} step={2} value={rowGap} onChange={(e)=>setRowGap(parseInt(e.target.value||0))} /></Labeled></div>
                    <div className="col-6"><Labeled label="Column gap (px)" hint="Space between columns"><input type="number" className="form-control" min={0} max={64} step={2} value={colGap} onChange={(e)=>setColGap(parseInt(e.target.value||0))} /></Labeled></div>
                  </>
                ) : (
                  <div className="col-12"><Labeled label="Gap (px)" hint="Space between items"><input type="number" className="form-control" min={0} max={64} step={2} value={gap} onChange={(e)=>setGap(parseInt(e.target.value||0))} /></Labeled></div>
                )}

                <div className="col-6"><Labeled label="Box min-width (px)"><input type="number" className="form-control" min={20} max={300} step={10} value={boxMinW} onChange={(e)=>setBoxMinW(parseInt(e.target.value||80))} /></Labeled></div>
                <div className="col-6"><Labeled label="Box min-height (px)"><input type="number" className="form-control" min={20} max={300} step={10} value={boxMinH} onChange={(e)=>setBoxMinH(parseInt(e.target.value||80))} /></Labeled></div>

                <div className="col-12"><Labeled label="Border radius (px)" hint="Adjust box corner roundness"><input type="range" className="form-range" min={0} max={32} value={borderRadius} onChange={(e)=>setBorderRadius(parseInt(e.target.value))} /></Labeled></div>
                <div className="col-12"><Labeled label="Show box index"><div className="form-check form-switch"><input className="form-check-input" type="checkbox" checked={showIndex} onChange={(e)=>setShowIndex(e.target.checked)} /></div></Labeled></div>
                <div className="col-4"><Labeled label="Border width (px)"><input type="number" className="form-control" min={0} max={16} value={borderWidth} onChange={(e)=>setBorderWidth(parseInt(e.target.value||0))} /></Labeled></div>
                <div className="col-4"><Labeled label="Border style"><select className="form-select" value={borderStyle} onChange={(e)=>setBorderStyle(e.target.value)}><option>solid</option><option>dashed</option><option>dotted</option><option>double</option></select></Labeled></div>
                <div className="col-4"><Labeled label="Border color"><input type="color" className="form-control form-control-color" value={borderColor} onChange={(e)=>setBorderColor(e.target.value)} /></Labeled></div>

                {!beginner && (
                  <>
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

                <div className="col-12"><hr className="my-2" /></div>
                <div className="col-12"><h6 className="fw-bold small text-secondary">Transform</h6></div>
                <div className="col-6"><Labeled label="rotate (deg)"><input type="number" className="form-control" value={rotate} onChange={(e)=>setRotate(parseInt(e.target.value||0))} /></Labeled></div>
                <div className="col-6"><Labeled label="origin"><select className="form-select" value={transformOrigin} onChange={(e)=>setTransformOrigin(e.target.value)}><option>center</option><option>top left</option><option>top</option><option>top right</option><option>left</option><option>right</option><option>bottom left</option><option>bottom</option><option>bottom right</option></select></Labeled></div>
                <div className="col-4"><Labeled label="scaleX"><input type="number" className="form-control" step={0.1} value={scaleX} onChange={(e)=>setScaleX(parseFloat(e.target.value||1))} /></Labeled></div>
                <div className="col-4"><Labeled label="scaleY"><input type="number" className="form-control" step={0.1} value={scaleY} onChange={(e)=>setScaleY(parseFloat(e.target.value||1))} /></Labeled></div>
                <div className="col-4"><Labeled label="translateX (px)"><input type="number" className="form-control" value={translateX} onChange={(e)=>setTranslateX(parseInt(e.target.value||0))} /></Labeled></div>
                <div className="col-4"><Labeled label="translateY (px)"><input type="number" className="form-control" value={translateY} onChange={(e)=>setTranslateY(parseInt(e.target.value||0))} /></Labeled></div>
                <div className="col-4"><Labeled label="skewX (deg)"><input type="number" className="form-control" value={skewX} onChange={(e)=>setSkewX(parseInt(e.target.value||0))} /></Labeled></div>
                <div className="col-4"><Labeled label="skewY (deg)"><input type="number" className="form-control" value={skewY} onChange={(e)=>setSkewY(parseInt(e.target.value||0))} /></Labeled></div>
                <div className="col-12"><Labeled label="Apply to indices (e.g. 1,2)"><input type="text" className="form-control" value={transformIndices} onChange={(e)=>setTransformIndices(e.target.value)} /></Labeled></div>
                <div className="col-12"><Labeled label="transition"><div className="row g-2"><div className="col-6"><select className="form-select" value={transitionProp} onChange={(e)=>setTransitionProp(e.target.value)}><option>transform</option><option>all</option><option>opacity</option><option>filter</option><option>background-color</option><option>color</option><option>border-radius</option></select></div><div className="col-6"><select className="form-select" value={transitionTiming} onChange={(e)=>setTransitionTiming(e.target.value)}><option>ease</option><option>linear</option><option>ease-in</option><option>ease-out</option><option>ease-in-out</option></select></div><div className="col-6"><input type="number" className="form-control" min={0} step={50} value={transitionDuration} onChange={(e)=>setTransitionDuration(parseInt(e.target.value||0))} /></div><div className="col-6"><input type="number" className="form-control" min={0} step={50} value={transitionDelay} onChange={(e)=>setTransitionDelay(parseInt(e.target.value||0))} /></div></div></Labeled></div>

                <div className="col-12"><hr className="my-2" /></div>
                <div className="col-12"><h6 className="fw-bold small text-secondary">Filter & Opacity</h6></div>
                <div className="col-4"><Labeled label="blur (px)"><input type="number" className="form-control" min={0} value={blur} onChange={(e)=>setBlur(parseInt(e.target.value||0))} /></Labeled></div>
                <div className="col-4"><Labeled label="brightness (%)"><input type="number" className="form-control" min={0} value={brightness} onChange={(e)=>setBrightness(parseInt(e.target.value||100))} /></Labeled></div>
                <div className="col-4"><Labeled label="contrast (%)"><input type="number" className="form-control" min={0} value={contrast} onChange={(e)=>setContrast(parseInt(e.target.value||100))} /></Labeled></div>
                <div className="col-4"><Labeled label="grayscale (%)"><input type="number" className="form-control" min={0} max={100} value={grayscale} onChange={(e)=>setGrayscale(parseInt(e.target.value||0))} /></Labeled></div>
                <div className="col-4"><Labeled label="hue-rotate (deg)"><input type="number" className="form-control" value={hueRotate} onChange={(e)=>setHueRotate(parseInt(e.target.value||0))} /></Labeled></div>
                <div className="col-4"><Labeled label="invert (%)"><input type="number" className="form-control" min={0} max={100} value={invert} onChange={(e)=>setInvert(parseInt(e.target.value||0))} /></Labeled></div>
                <div className="col-4"><Labeled label="saturate (%)"><input type="number" className="form-control" min={0} value={saturate} onChange={(e)=>setSaturate(parseInt(e.target.value||100))} /></Labeled></div>
                <div className="col-4"><Labeled label="sepia (%)"><input type="number" className="form-control" min={0} max={100} value={sepia} onChange={(e)=>setSepia(parseInt(e.target.value||0))} /></Labeled></div>
                <div className="col-4"><Labeled label="opacity (%)"><input type="number" className="form-control" min={0} max={100} value={opacity} onChange={(e)=>setOpacity(parseInt(e.target.value||100))} /></Labeled></div>
                <div className="col-12"><Labeled label="Apply to indices (e.g. 1,2)"><input type="text" className="form-control" value={filterIndices} onChange={(e)=>setFilterIndices(e.target.value)} /></Labeled></div>

                <div className="col-12"><hr className="my-2" /></div>
                <div className="col-12"><h6 className="fw-bold small text-secondary">Overflow, Cursor, Typography</h6></div>
                <div className="col-6"><Labeled label="container overflow"><select className="form-select" value={containerOverflow} onChange={(e)=>setContainerOverflow(e.target.value)}><option>visible</option><option>hidden</option><option>auto</option><option>scroll</option></select></Labeled></div>
                <div className="col-6"><Labeled label="box overflow"><select className="form-select" value={boxOverflow} onChange={(e)=>setBoxOverflow(e.target.value)}><option>visible</option><option>hidden</option><option>auto</option><option>scroll</option></select></Labeled></div>
                <div className="col-6"><Labeled label="cursor"><select className="form-select" value={cursor} onChange={(e)=>setCursor(e.target.value)}><option>default</option><option>pointer</option><option>move</option><option>crosshair</option><option>not-allowed</option><option>grab</option></select></Labeled></div>
                <div className="col-6"><Labeled label="text color"><input type="color" className="form-control form-control-color" value={textColor} onChange={(e)=>setTextColor(e.target.value)} /></Labeled></div>
                <div className="col-6"><Labeled label="font size (px)"><input type="number" className="form-control" min={8} max={48} value={fontSize} onChange={(e)=>setFontSize(parseInt(e.target.value||14))} /></Labeled></div>
                <div className="col-6"><Labeled label="font weight"><select className="form-select" value={fontWeight} onChange={(e)=>setFontWeight(parseInt(e.target.value||600))}><option value={400}>400</option><option value={500}>500</option><option value={600}>600</option><option value={700}>700</option><option value={800}>800</option></select></Labeled></div>
                <div className="col-6"><Labeled label="text align"><select className="form-select" value={textAlign} onChange={(e)=>setTextAlign(e.target.value)}><option>left</option><option>center</option><option>right</option></select></Labeled></div>

                <div className="col-12"><hr className="my-2" /></div>
                <div className="col-12"><h6 className="fw-bold small text-secondary">Flex/Grid item</h6></div>
                <div className="col-4"><Labeled label="flex-grow"><input type="number" className="form-control" min={0} max={10} value={flexGrow} onChange={(e)=>setFlexGrow(parseInt(e.target.value||0))} /></Labeled></div>
                <div className="col-4"><Labeled label="flex-shrink"><input type="number" className="form-control" min={0} max={10} value={flexShrink} onChange={(e)=>setFlexShrink(parseInt(e.target.value||1))} /></Labeled></div>
                <div className="col-4"><Labeled label="flex-basis (px)"><input type="number" className="form-control" min={0} max={600} step={10} value={flexBasis} onChange={(e)=>setFlexBasis(parseInt(e.target.value||0))} /></Labeled></div>
                <div className="col-6"><Labeled label="align-self"><select className="form-select" value={alignSelf} onChange={(e)=>setAlignSelf(e.target.value)}><option>auto</option><option>stretch</option><option>flex-start</option><option>center</option><option>flex-end</option></select></Labeled></div>
                <div className="col-6"><Labeled label="place-self (grid)"><select className="form-select" value={placeSelf} onChange={(e)=>setPlaceSelf(e.target.value)}><option>auto</option><option>stretch</option><option>start</option><option>center</option><option>end</option></select></Labeled></div>

                <div className="col-12"><hr className="my-2" /></div>
                <div className="col-12"><h6 className="fw-bold small text-secondary">Outline</h6></div>
                <div className="col-3"><Labeled label="width (px)"><input type="number" className="form-control" min={0} max={20} value={outlineWidth} onChange={(e)=>setOutlineWidth(parseInt(e.target.value||0))} /></Labeled></div>
                <div className="col-3"><Labeled label="style"><select className="form-select" value={outlineStyle} onChange={(e)=>setOutlineStyle(e.target.value)}><option>solid</option><option>dashed</option><option>dotted</option><option>double</option></select></Labeled></div>
                <div className="col-3"><Labeled label="color"><input type="color" className="form-control form-control-color" value={outlineColor} onChange={(e)=>setOutlineColor(e.target.value)} /></Labeled></div>
                <div className="col-3"><Labeled label="offset (px)"><input type="number" className="form-control" min={0} max={20} value={outlineOffset} onChange={(e)=>setOutlineOffset(parseInt(e.target.value||0))} /></Labeled></div>
                  </>
                )}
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
