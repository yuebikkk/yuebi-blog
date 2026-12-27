import React, { useEffect, useState, useRef } from 'react';
import styles from '../../styles/HomeLoadingScreen.module.scss';
import gsap from 'gsap';
import { useLoadingSystem } from '../../hooks/useLoadingSystem';
import TerminalConsole, { TerminalConsoleRef } from './LoadingScreen/TerminalConsole';
import IndustrialHud, { IndustrialHudRef } from './LoadingScreen/IndustrialHud';
import LogoTitle, { LogoTitleRef } from './LoadingScreen/LogoTitle';
import SplitTransition, { SplitTransitionRef } from './LoadingScreen/SplitTransition';

const HomeLoadingScreen = ({ onComplete }: { onComplete: () => void }) => {
  const [visible, setVisible] = useState(true);
  const [startLogging, setStartLogging] = useState(false);
  const { progress, logLines, showSplitLines, loading } = useLoadingSystem(startLogging);

  const onCompleteRef = useRef(onComplete);
  onCompleteRef.current = onComplete;
  const completedRef = useRef(false);

  const finishImmediately = () => {
    if (completedRef.current) return;
    completedRef.current = true;
    setStartLogging(false);
    try { sessionStorage.setItem('yuebi:booted', '1'); } catch {}
    onCompleteRef.current();
    setVisible(false);
  };

  useEffect(() => {
    try {
      if (sessionStorage.getItem('yuebi:booted') === '1') {
        finishImmediately();
        return;
      }
    } catch {}

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') finishImmediately();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  // DOM refs
  const wastelandBgRef = useRef<HTMLDivElement>(null);
  const loadingScreenRef = useRef<HTMLDivElement>(null);
  const progressAreaRef = useRef<HTMLDivElement>(null);

  // Component refs
  const consoleRef = useRef<TerminalConsoleRef>(null);
  const hudRef = useRef<IndustrialHudRef>(null);
  const logoRef = useRef<LogoTitleRef>(null);
  const splitRef = useRef<SplitTransitionRef>(null);

  // ===================== Master entrance + loop animations =====================
  useEffect(() => {
    if (!visible) return;

    const reducedMotion = typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const timelines: gsap.core.Timeline[] = [];

    const isMobile = typeof window !== 'undefined' && window.matchMedia('(max-width: 767px)').matches;
    const logoTransform = isMobile
      ? { yPercent: -50 }
      : { xPercent: -50, yPercent: -50 };

    // --- Reduced motion: show everything immediately ---
    if (reducedMotion) {
      gsap.set([wastelandBgRef.current, loadingScreenRef.current], { opacity: 1 });
      if (hudRef.current?.container) gsap.set(hudRef.current.container, { opacity: 1 });
      if (logoRef.current?.container) gsap.set(logoRef.current.container, { opacity: 1, scaleY: 1, ...logoTransform });
      if (consoleRef.current?.container) gsap.set(consoleRef.current.container, { opacity: 1 });
      gsap.set(progressAreaRef.current, { opacity: 1, y: 0 });
      logoRef.current?.animateIn(0);
      return () => {};
    }

    // --- Entrance timeline ---
    const entranceTl = gsap.timeline();
    timelines.push(entranceTl);

    gsap.set([wastelandBgRef.current, loadingScreenRef.current], { opacity: 0 });
    if (hudRef.current?.container) gsap.set(hudRef.current.container, { opacity: 0 });
    if (logoRef.current?.container) gsap.set(logoRef.current.container, { opacity: 1, scaleY: 0, transformOrigin: 'center center', ...logoTransform });
    if (consoleRef.current?.container) gsap.set(consoleRef.current.container, { opacity: 0 });
    gsap.set(progressAreaRef.current, { opacity: 0, y: 15 });

    entranceTl
      .to([wastelandBgRef.current, loadingScreenRef.current], { opacity: 1, duration: 0.5, ease: 'power1.out' }, 0)
      .to(logoRef.current?.container || null, { scaleY: 1, duration: 0.6, ease: 'power2.out' }, 0.2)
      .to(hudRef.current?.container || null, { opacity: 1, duration: 1.0, ease: 'power1.out' }, 0.3)
      .call(() => {
        // Call Logo component animation method
        logoRef.current?.animateIn(0.5);
        // Call HUD animations
        hudRef.current?.initAnimations();
      }, [], 0.5)
      .to(logoRef.current?.container || null, { opacity: 0.15, duration: 0.6, ease: 'power2.inOut' }, 1.2)
      .to(consoleRef.current?.container || null, { opacity: 1, duration: 0.45, ease: 'none' }, 1.2)
      .to(progressAreaRef.current, { opacity: 1, y: 0, duration: 0.45, ease: 'power2.out' }, 1.25)
      .call(() => { if (!completedRef.current) setStartLogging(true); }, [], 1.4);

    return () => {
      timelines.forEach(tl => tl.kill());
    };
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  // ===================== Split lines animation =====================
  useEffect(() => {
    if (showSplitLines && splitRef.current) {
      splitRef.current.animateOut();
    }
  }, [showSplitLines]);

  // ===================== Exit animation (reveal wipe) =====================
  useEffect(() => {
    if (loading) return;

    if (completedRef.current || !visible || !loadingScreenRef.current) {
      if (!completedRef.current) {
        completedRef.current = true;
        try { sessionStorage.setItem('yuebi:booted', '1'); } catch {}
        if (onCompleteRef.current) onCompleteRef.current();
      }
      setVisible(false);
      return;
    }

    const reducedMotion = typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const wipeDur = reducedMotion ? 0.6 : 1.2;
    const subDur = reducedMotion ? 0.3 : 0.5;

    const wipeTargets = [wastelandBgRef.current, loadingScreenRef.current].filter(Boolean);
    const exitTl = gsap.timeline({
      onComplete: () => setVisible(false),
    });

    exitTl.fromTo(wipeTargets,
      { clipPath: 'polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)' },
      { clipPath: 'polygon(0% 0%, 0% 0%, 0% 100%, 0% 100%)', duration: wipeDur, ease: 'power2.inOut' },
      0,
    );

    exitTl.to(wipeTargets, {
      opacity: 0, duration: wipeDur + 0.3, ease: 'power2.inOut',
    }, 0);

    // Make HUD, logo, and console disappear slightly faster (more compact)
    if (hudRef.current?.container) exitTl.to(hudRef.current.container, { opacity: 0, duration: subDur * 0.7 }, 0);
    if (logoRef.current?.container) exitTl.to(logoRef.current.container, { opacity: 0, duration: subDur * 0.7 }, 0);
    if (consoleRef.current?.container) exitTl.to(consoleRef.current.container, { opacity: 0, duration: subDur * 0.7 }, 0);
    if (progressAreaRef.current) exitTl.to(progressAreaRef.current, { opacity: 0, duration: subDur * 0.7 }, 0);
    if (hudRef.current?.hudElements) exitTl.to(hudRef.current.hudElements, { opacity: 0, duration: subDur * 0.7 }, 0);

    const extraElements = splitRef.current?.getElements() || [];
    if (extraElements.length > 0) exitTl.to(extraElements, { opacity: 0, duration: subDur * 0.7 }, 0);

    return () => { exitTl.kill(); };
  }, [loading, visible]);

  return visible ? (
    <>
      <div ref={wastelandBgRef} className={styles.wasteland_background} style={{ opacity: 0 }} />

      <div ref={loadingScreenRef} className={styles.loading_screen} style={{ opacity: 0 }}>
        <SplitTransition ref={splitRef} show={showSplitLines} />

        <div className={styles.grid_overlay}></div>

        <IndustrialHud ref={hudRef} />

        <div className={styles.loading_content}>
          <LogoTitle ref={logoRef} />
          <TerminalConsole ref={consoleRef} logLines={logLines} />
        </div>

        <div ref={progressAreaRef} className={styles.progress_area} style={{ opacity: 0, transform: 'translateY(15px)' }}>
          <div className={styles.text_progress_container}>
            <div className={styles.text_progress_base}>
              <span className={styles.progress_prefix}>&gt; SYSTEM INITIALIZING... [</span>
              <span className={styles.progress_bar_chars}>{"/".repeat(300)}</span>
              <span className={styles.progress_suffix}>] {Math.floor(progress).toString().padStart(3, ' ')}%</span>
            </div>
            <div className={styles.text_progress_fill} style={{ clipPath: `inset(0 ${100 - progress}% 0 0)` }}>
              <span className={styles.progress_prefix}>&gt; SYSTEM INITIALIZING... [</span>
              <span className={styles.progress_bar_chars}>{"/".repeat(300)}</span>
              <span className={styles.progress_suffix}>] {Math.floor(progress).toString().padStart(3, ' ')}%</span>
            </div>
          </div>
        </div>

        <button type="button" className={styles.skipButton} onClick={finishImmediately}>
          跳过引导 <span>ESC</span>
        </button>
      </div>
    </>
  ) : null;
};

export default HomeLoadingScreen;
