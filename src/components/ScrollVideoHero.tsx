import React, { useEffect, useRef, useState, useCallback } from 'react';
import {
  mapScrollToVideoTime,
  getStoryChapterForProgress,
  getVideoFrameMode,
  StoryChapter
} from '../utils/weddingUtils';

interface ScrollVideoHeroProps {
  onScrollProgress?: (progress: number, currentChapter: StoryChapter) => void;
}

export const ScrollVideoHero: React.FC<ScrollVideoHeroProps> = ({ onScrollProgress }) => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const frameRef = useRef<HTMLDivElement | null>(null);
  const paperRef = useRef<HTMLCanvasElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const ambientCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const [frameMode, setFrameMode] = useState<'cover' | 'cinema'>(() => {
    if (typeof window === 'undefined') return 'cover';
    return getVideoFrameMode(window.innerWidth, window.innerHeight);
  });

  const isSeekingRef = useRef(false);
  const pendingTimeRef = useRef<number | null>(null);
  const targetTimeRef = useRef<number>(0);
  const displayTimeRef = useRef<number>(0);
  const animRafRef = useRef<number | null>(null);
  const scrollRafRef = useRef<number | null>(null);
  const seekTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const lastProgressRef = useRef<number>(-1);
  const reducedMotionRef = useRef<boolean>(false);

  // Match the edges around the uncropped closing card on tall phones and wide screens.
  const syncAmbientBackdrop = useCallback(() => {
    const video = videoRef.current;
    const canvas = ambientCanvasRef.current;
    if (!video || !canvas || video.readyState < 2) return;
    // The three printed lines first appear at frame 312 in the 24 fps footage.
    // Synchronize the patch with the decoded frame, including reverse scrubbing.
    const frame = Math.floor(video.currentTime * 24);
    const patch = paperRef.current;
    if (patch) {
      patch.hidden = frame < 312;
      if (frame >= 312) {
        // Blur during the dissolve, then borrow the blank paper just above the lettering.
        const paper = patch.getContext('2d');
        paper?.clearRect(0, 0, patch.width, patch.height);
        if (frame >= 324) {
          paper?.drawImage(video, 36, 512, 626, 108, 0, 0, patch.width, patch.height);
        }
      }
    }
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    try {
      ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
    } catch {
      // Ignore transient draw errors while decoding
    }
  }, []);

  // Compute scroll fraction reliably across iOS Safari, Android Chrome, tablets, and desktops
  const calculateScrollProgress = useCallback(() => {
    const doc = document.documentElement;
    const body = document.body;

    const docHeight = Math.max(
      body.scrollHeight,
      doc.scrollHeight,
      body.offsetHeight,
      doc.offsetHeight,
      body.clientHeight,
      doc.clientHeight
    );
    const winHeight = window.innerHeight || doc.clientHeight || 1;
    const maxScroll = Math.max(1, docHeight - winHeight);
    const currentScroll =
      window.scrollY ||
      window.pageYOffset ||
      doc.scrollTop ||
      body.scrollTop ||
      0;

    return Math.max(0, Math.min(1, currentScroll / maxScroll));
  }, []);

  // Safe seek with watchdog so mobile WebKit/Blink never locks up waiting for 'seeked'
  const performSeek = useCallback((safeTime: number) => {
    const video = videoRef.current;
    if (!video || isNaN(video.duration) || video.duration <= 0) return;

    isSeekingRef.current = true;

    if (seekTimeoutRef.current) {
      clearTimeout(seekTimeoutRef.current);
    }

    seekTimeoutRef.current = setTimeout(() => {
      isSeekingRef.current = false;
      syncAmbientBackdrop();
      if (pendingTimeRef.current !== null) {
        const nextTime = pendingTimeRef.current;
        pendingTimeRef.current = null;
        performSeek(nextTime);
      }
    }, 55);

    try {
      // The names are part of the video. Ease out of the zoom during the final dissolve.
      const reveal = Math.max(0, Math.min(1, (safeTime / video.duration - 0.85) / 0.07));
      frameRef.current?.style.setProperty('--card-reveal', String(reveal));
      video.currentTime = safeTime;
    } catch {
      isSeekingRef.current = false;
    }
  }, [syncAmbientBackdrop]);

  const applySeek = useCallback((targetTime: number) => {
    const video = videoRef.current;
    if (!video || isNaN(video.duration) || video.duration <= 0) return;

    const safeTime = Math.max(0, Math.min(video.duration - 0.05, targetTime));
    if (Math.abs(video.currentTime - safeTime) < 0.008) return;

    if (!isSeekingRef.current) {
      performSeek(safeTime);
    } else {
      pendingTimeRef.current = safeTime;
    }
  }, [performSeek]);

  // Demand-driven smooth interpolation loop: silky motion while scrolling, 0% idle CPU at rest
  const startSmoothScrubLoop = useCallback(() => {
    if (animRafRef.current !== null) return;

    const step = () => {
      const target = targetTimeRef.current;
      const current = displayTimeRef.current;
      const diff = target - current;

      if (reducedMotionRef.current || Math.abs(diff) < 0.015) {
        displayTimeRef.current = target;
        applySeek(target);
        animRafRef.current = null;
        return;
      }

      // Smooth exponential ease toward scroll target
      const next = current + diff * 0.22;
      displayTimeRef.current = next;
      applySeek(next);
      animRafRef.current = requestAnimationFrame(step);
    };

    animRafRef.current = requestAnimationFrame(step);
  }, [applySeek]);

  const updateScrollTarget = useCallback((force = false) => {
    const video = videoRef.current;
    const progress = calculateScrollProgress();

    if (!force && Math.abs(progress - lastProgressRef.current) < 0.0005) {
      return;
    }
    lastProgressRef.current = progress;

    const chapter = getStoryChapterForProgress(progress);
    const duration = video && !isNaN(video.duration) && video.duration > 0 ? video.duration : 14.917;
    const targetTime = mapScrollToVideoTime(progress, duration);

    targetTimeRef.current = targetTime;
    if (containerRef.current) {
      containerRef.current.dataset.scrollProgress = progress.toFixed(3);
      containerRef.current.dataset.storyChapter = chapter.title;
      containerRef.current.dataset.videoTime = targetTime.toFixed(2);
    }

    if (onScrollProgress) {
      onScrollProgress(progress, chapter);
    }

    if (video && !isNaN(video.duration) && video.duration > 0) {
      if (force) {
        displayTimeRef.current = targetTime;
        applySeek(targetTime);
      } else {
        startSmoothScrubLoop();
      }
    }
  }, [calculateScrollProgress, onScrollProgress, applySeek, startSmoothScrubLoop]);

  useEffect(() => {
    if (typeof window !== 'undefined' && window.matchMedia) {
      reducedMotionRef.current = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    }

    const video = videoRef.current;
    if (!video) return;

    // Enforce silent playback across all browsers
    video.muted = true;
    video.defaultMuted = true;
    video.volume = 0;
    video.playsInline = true;
    video.pause();

    // Prime mobile Safari/Chrome video decoder on first touch or pointer interaction
    const unlockMedia = () => {
      if (video) {
        video.muted = true;
        video.volume = 0;
        const playPromise = video.play();
        if (playPromise !== undefined) {
          playPromise
            .then(() => {
              video.pause();
              updateScrollTarget(true);
            })
            .catch(() => {});
        }
      }
      window.removeEventListener('touchstart', unlockMedia);
      window.removeEventListener('pointerdown', unlockMedia);
    };

    window.addEventListener('touchstart', unlockMedia, { passive: true });
    window.addEventListener('pointerdown', unlockMedia, { passive: true });

    const handleSeeked = () => {
      if (seekTimeoutRef.current) {
        clearTimeout(seekTimeoutRef.current);
        seekTimeoutRef.current = null;
      }
      isSeekingRef.current = false;
      syncAmbientBackdrop();
      if (pendingTimeRef.current !== null) {
        const nextTime = pendingTimeRef.current;
        pendingTimeRef.current = null;
        performSeek(nextTime);
      }
    };

    const handleLoadedData = () => {
      if (containerRef.current) containerRef.current.dataset.videoReady = 'true';
      video.muted = true;
      video.volume = 0;
      video.pause();
      syncAmbientBackdrop();
      updateScrollTarget(true);
    };

    const handleLoadedMetadata = () => {
      if (containerRef.current) containerRef.current.dataset.videoReady = 'true';
      video.muted = true;
      video.volume = 0;
      video.pause();
      updateScrollTarget(true);
    };

    video.addEventListener('seeked', handleSeeked);
    video.addEventListener('loadeddata', handleLoadedData);
    video.addEventListener('loadedmetadata', handleLoadedMetadata);

    let ticking = false;
    const handleScrollEvent = () => {
      if (!ticking) {
        ticking = true;
        scrollRafRef.current = requestAnimationFrame(() => {
          updateScrollTarget(false);
          ticking = false;
        });
      }
    };

    const handleResize = () => {
      const nextMode = getVideoFrameMode(window.innerWidth, window.innerHeight);
      setFrameMode(nextMode);
      syncAmbientBackdrop();
      updateScrollTarget(true);
    };

    window.addEventListener('scroll', handleScrollEvent, { passive: true });
    window.addEventListener('touchmove', handleScrollEvent, { passive: true });
    window.addEventListener('resize', handleResize, { passive: true });
    window.addEventListener('orientationchange', handleResize, { passive: true });

    if (video.readyState >= 1) {
      if (containerRef.current) containerRef.current.dataset.videoReady = 'true';
      syncAmbientBackdrop();
      updateScrollTarget(true);
    }

    return () => {
      window.removeEventListener('scroll', handleScrollEvent);
      window.removeEventListener('touchmove', handleScrollEvent);
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('orientationchange', handleResize);
      window.removeEventListener('touchstart', unlockMedia);
      window.removeEventListener('pointerdown', unlockMedia);
      video.removeEventListener('seeked', handleSeeked);
      video.removeEventListener('loadeddata', handleLoadedData);
      video.removeEventListener('loadedmetadata', handleLoadedMetadata);
      if (scrollRafRef.current !== null) cancelAnimationFrame(scrollRafRef.current);
      if (animRafRef.current !== null) cancelAnimationFrame(animRafRef.current);
      if (seekTimeoutRef.current) clearTimeout(seekTimeoutRef.current);
    };
  }, [updateScrollTarget, performSeek, syncAmbientBackdrop]);

  return (
    <div
      ref={containerRef}
      data-testid="scroll-video-hero"
      data-frame-mode={frameMode}
      data-scroll-progress="0.000"
      data-story-chapter="Temple Dawn"
      data-video-time="0.00"
      data-video-ready="false"
      className="fixed inset-0 w-full h-full -z-20 overflow-hidden pointer-events-none select-none flex items-center justify-center [container-type:size]"
    >
      {/* Poster backdrop fills every viewport while the video remains uncropped on top. */}
      <img
        src="/assets/frames/wedding_story_poster.jpg"
        alt=""
        aria-hidden="true"
        className="absolute inset-0 w-full h-full object-cover scale-115 blur-2xl brightness-[0.88] saturate-115"
      />
      <canvas
        ref={ambientCanvasRef}
        width={72}
        height={128}
        aria-hidden="true"
        className="absolute inset-0 w-full h-full object-cover scale-115 blur-2xl brightness-[0.88] saturate-115"
      />

      {/* Primary Silent Scroll-Scrubbed Storytelling Video */}
      <div ref={frameRef} className="story-frame cinema-video-feather">
        <video
          ref={videoRef}
          playsInline
          muted
          preload="metadata"
          disablePictureInPicture
          disableRemotePlayback
          poster="/assets/frames/wedding_story_poster.jpg"
          className="block w-full h-full object-contain"
        >
          <source src="/assets/aistudio/wedding_story_noaudio.mp4" type="video/mp4" />
        </video>
        <canvas ref={paperRef} hidden width={626} height={128} className="closing-parchment" aria-hidden="true" />
      </div>

      {/* Feather-light Optical Scrim: Keeps the background temple video vibrant and crystal clear behind 100% transparent glass cards */}
      <div
        className="absolute inset-0 bg-gradient-to-b from-black/18 via-transparent via-50% to-black/22"
        aria-hidden="true"
      />
    </div>
  );
};
