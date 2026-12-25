import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Pause } from 'lucide-react';
import { SHOWCASE_SLIDES } from '../data/agencyData';
import {
  buildLoopTrack,
  formatSlideCounter,
  getNextTrackIndex,
  normalizeSlideIndex,
} from '../utils/sliderHelpers';

const AUTO_SLIDE_MS = 3000;
const TRANSITION_MS = 750;

export function ShowcaseSliderSection() {
  const totalSlides = SHOWCASE_SLIDES.length;
  const loopSlides = useMemo(() => buildLoopTrack(SHOWCASE_SLIDES), []);

  const [trackIndex, setTrackIndex] = useState(0);
  const [isTransitioning, setIsTransitioning] = useState(true);
  const [isHovered, setIsHovered] = useState(false);
  const [isTabHidden, setIsTabHidden] = useState(false);
  const [progressCycle, setProgressCycle] = useState(0);

  const isPaused = isHovered || isTabHidden;

  const timerRef = useRef<number | null>(null);
  const resetSafetyRef = useRef<number | null>(null);
  const startTimeRef = useRef<number>(Date.now());
  const remainingRef = useRef<number>(AUTO_SLIDE_MS);

  const clearAutoTimer = useCallback(() => {
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
      timerRef.current = null;
    }
  }, []);

  const clearResetSafety = useCallback(() => {
    if (resetSafetyRef.current !== null) {
      window.clearTimeout(resetSafetyRef.current);
      resetSafetyRef.current = null;
    }
  }, []);

  const snapToStart = useCallback(() => {
    clearResetSafety();
    setIsTransitioning(false);
    setTrackIndex(0);
  }, [clearResetSafety]);

  const advanceSlide = useCallback(() => {
    remainingRef.current = AUTO_SLIDE_MS;
    startTimeRef.current = Date.now();
    setIsTransitioning(true);
    setTrackIndex((current) => {
      if (current >= totalSlides) {
        return 0;
      }
      return getNextTrackIndex(current, totalSlides);
    });
    setProgressCycle((cycle) => cycle + 1);
  }, [totalSlides]);

  // Keep track in sync when browser tab visibility changes
  useEffect(() => {
    const handleVisibility = () => {
      setIsTabHidden(document.visibilityState === 'hidden');
    };
    document.addEventListener('visibilitychange', handleVisibility);
    return () => document.removeEventListener('visibilitychange', handleVisibility);
  }, []);

  // Re-enable smooth CSS transition cleanly on the frame after an invisible snap
  useEffect(() => {
    if (!isTransitioning) {
      const frame = window.requestAnimationFrame(() => {
        setIsTransitioning(true);
      });
      return () => window.cancelAnimationFrame(frame);
    }
    return undefined;
  }, [isTransitioning]);

  // Safety fallback in case transitionend doesn't fire (e.g., reduced-motion or tab switch)
  useEffect(() => {
    if (trackIndex === totalSlides && isTransitioning) {
      clearResetSafety();
      resetSafetyRef.current = window.setTimeout(() => {
        snapToStart();
      }, TRANSITION_MS + 100);
    }
    return clearResetSafety;
  }, [trackIndex, totalSlides, isTransitioning, clearResetSafety, snapToStart]);

  // Accurate pause/resume 3-second auto-advance timer synced with the progress bar
  useEffect(() => {
    if (totalSlides <= 1) return undefined;

    if (isPaused) {
      clearAutoTimer();
      const elapsed = Date.now() - startTimeRef.current;
      remainingRef.current = Math.max(250, remainingRef.current - elapsed);
      return undefined;
    }

    startTimeRef.current = Date.now();
    timerRef.current = window.setTimeout(() => {
      advanceSlide();
    }, remainingRef.current);

    return clearAutoTimer;
  }, [isPaused, progressCycle, totalSlides, advanceSlide, clearAutoTimer]);

  const handleTrackTransitionEnd = (event: React.TransitionEvent<HTMLDivElement>) => {
    if (event.target !== event.currentTarget || event.propertyName !== 'transform') {
      return;
    }
    if (trackIndex >= totalSlides) {
      snapToStart();
    }
  };

  const activeIndex = normalizeSlideIndex(trackIndex, totalSlides);
  const activeSlide = SHOWCASE_SLIDES[activeIndex];

  return (
    <section
      id="showcase"
      aria-label="Featured showcase gallery"
      className="bg-[#FFFFFF] py-14 sm:py-18 lg:py-20 border-b border-[#E5E5E5]"
    >
      <div className="max-w-5xl mx-auto px-5 sm:px-8">
        {/* Clean editorial section header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div className="max-w-xl">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#525252]">
              Craft &amp; Vision
            </p>
            <h2 className="mt-2.5 font-display text-3xl sm:text-4xl font-bold tracking-[-0.03em] text-[#000000] leading-[1.1] text-balance">
              Designed for Clarity, Speed, and Growth
            </h2>
          </div>

          <div className="flex items-center justify-start sm:justify-end gap-3 text-sm font-medium text-[#525252] tabular-nums shrink-0">
            <span className="font-display font-bold text-[#000000] order-1 sm:order-2">
              {formatSlideCounter(activeIndex, totalSlides)}
            </span>
            <span
              className={`inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.1em] text-[#000000] transition-opacity duration-200 order-2 sm:order-1 ${
                isHovered ? 'opacity-100' : 'opacity-0 pointer-events-none'
              }`}
              aria-hidden={!isHovered}
            >
              <Pause className="w-3 h-3 fill-current" aria-hidden="true" />
              Paused
            </span>
          </div>
        </div>

        {/* Continuous infinite auto-scrolling frame */}
        <div
          role="region"
          aria-roledescription="carousel"
          aria-label="Kolvex Studio showcase highlights"
          aria-live="off"
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
          className="group relative rounded-2xl border border-[#E5E5E5] bg-[#FFFFFF] overflow-hidden shadow-[0_20px_50px_-24px_rgba(0,0,0,0.12)]"
        >
          {/* Image viewport (16:9 uniform ratio prevents layout jump and blank space) */}
          <div className="relative w-full aspect-[16/9] overflow-hidden bg-[#F5F5F5]">
            <div
              onTransitionEnd={handleTrackTransitionEnd}
              className="flex w-full h-full will-change-transform"
              style={{
                transform: `translate3d(-${trackIndex * 100}%, 0, 0)`,
                transition: isTransitioning
                  ? `transform ${TRANSITION_MS}ms cubic-bezier(0.22, 1, 0.36, 1)`
                  : 'none',
              }}
            >
              {loopSlides.map((slide, idx) => {
                const isActive = idx === trackIndex;
                const isClone = idx === totalSlides;
                return (
                  <div
                    key={isClone ? `${slide.id}-clone` : slide.id}
                    aria-hidden={isClone || !isActive}
                    className="relative w-full h-full shrink-0 overflow-hidden bg-[#FFFFFF]"
                  >
                    <img
                      src={slide.src}
                      alt={slide.alt}
                      loading="eager"
                      decoding="async"
                      draggable={false}
                      className="w-full h-full object-cover object-center select-none transition-transform ease-out"
                      style={{
                        transform: isActive ? 'scale(1)' : 'scale(1.035)',
                        transitionDuration: isActive ? `${AUTO_SLIDE_MS}ms` : '700ms',
                        transitionProperty: 'transform',
                      }}
                    />
                  </div>
                );
              })}
            </div>
          </div>

          {/* Hairline progress bar synced to 3-second auto-scroll */}
          <div className="relative w-full h-[2px] bg-[#E5E5E5] overflow-hidden" aria-hidden="true">
            <div
              key={progressCycle}
              className="h-full w-full bg-[#000000] animate-slider-progress"
              style={{
                animationDuration: `${AUTO_SLIDE_MS}ms`,
                animationPlayState: isPaused ? 'paused' : 'running',
              }}
            />
          </div>

          {/* Editorial monochrome caption bar underneath (keeps images 100% unobstructed) */}
          <div className="bg-[#FFFFFF] px-5 sm:px-7 py-4 sm:py-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="min-w-0">
              <p
                key={`title-${activeSlide.id}`}
                className="font-display text-base sm:text-lg font-bold tracking-[-0.015em] text-[#000000] leading-snug"
              >
                {activeSlide.title}
              </p>
              <p
                key={`sub-${activeSlide.id}`}
                className="mt-0.5 text-sm text-[#525252] leading-snug"
              >
                {activeSlide.subtitle}
              </p>
            </div>

            {/* Minimal monochrome slide position bars (visual indicator, non-cluttered) */}
            <div
              className="flex items-center gap-2 shrink-0"
              aria-label={`Slide ${activeIndex + 1} of ${totalSlides}`}
            >
              {SHOWCASE_SLIDES.map((slide, idx) => {
                const isCurrent = idx === activeIndex;
                return (
                  <span
                    key={slide.id}
                    aria-hidden="true"
                    className={`block h-1 rounded-full transition-all duration-500 ease-out ${
                      isCurrent ? 'w-8 bg-[#000000]' : 'w-2.5 bg-[#D4D4D4]'
                    }`}
                  />
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
