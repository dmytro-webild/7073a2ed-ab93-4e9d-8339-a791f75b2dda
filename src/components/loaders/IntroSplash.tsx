"use client";

import { useEffect, useState, useCallback } from "react";
import { motion, useReducedMotion } from "motion/react";

const STORAGE_KEY = "akshay_intro_splash_seen";
const LINE_1 = "Akshay Jain";
const LINE_2 = "Brand Strategist and Marketer";

type IntroSplashProps = {
  onComplete?: () => void;
};

export default function IntroSplash({ onComplete }: IntroSplashProps) {
  const reduceMotion = useReducedMotion();
  const [showSplash] = useState(() => {
    if (typeof window === "undefined") return false;
    try {
      return !sessionStorage.getItem(STORAGE_KEY);
    } catch {
      return true;
    }
  });

  const [isSplitting, setIsSplitting] = useState(false);
  const [done, setDone] = useState(false);

  const finishSplash = useCallback(() => {
    try {
      sessionStorage.setItem(STORAGE_KEY, "true");
    } catch {
      // Storage access disabled or quota exceeded
    }
    setDone(true);
    onComplete?.();
  }, [onComplete]);

  const closeImmediately = useCallback(() => {
    finishSplash();
  }, [finishSplash]);

  // Handle scroll lock while splash is active
  useEffect(() => {
    if (!showSplash || done) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [showSplash, done]);

  // Handle Escape key
  useEffect(() => {
    if (!showSplash || done) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        closeImmediately();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [showSplash, done, closeImmediately]);

  // Timeline orchestration
  useEffect(() => {
    if (!showSplash || done) return;

    if (reduceMotion) {
      // Reduced motion fallback: 0.5s simple fade
      const t = window.setTimeout(() => {
        finishSplash();
      }, 500);
      return () => window.clearTimeout(t);
    }

    // 1.8s: start middle door split reveal
    const splitTimer = window.setTimeout(() => {
      setIsSplitting(true);
    }, 1800);

    // 2.5s: finish splash completely
    const finishTimer = window.setTimeout(() => {
      finishSplash();
    }, 2500);

    // 3.0s hard safety fallback timeout
    const hardLimitTimer = window.setTimeout(() => {
      finishSplash();
    }, 3000);

    return () => {
      window.clearTimeout(splitTimer);
      window.clearTimeout(finishTimer);
      window.clearTimeout(hardLimitTimer);
    };
  }, [showSplash, done, reduceMotion, finishSplash]);

  if (!showSplash || done) return null;

  // Render for reduced motion
  if (reduceMotion) {
    return (
      <motion.div
        initial={{ opacity: 1 }}
        animate={{ opacity: 0 }}
        transition={{ duration: 0.5, ease: "easeInOut" }}
        className="fixed inset-0 z-[250] flex items-center justify-center bg-[#0A0A0A] text-[#F7EDE0]"
      >
        <div className="font-['Space_Grotesk',sans-serif] text-center px-4">
          <h1 className="text-4xl font-bold tracking-tight text-[#F7EDE0]">{LINE_1}</h1>
          <div className="h-[2px] w-32 my-3 mx-auto bg-[#F4A63A]" />
          <p className="text-sm font-medium uppercase tracking-widest text-[#F4A63A]">{LINE_2}</p>
        </div>
      </motion.div>
    );
  }

  const line1Chars = LINE_1.split("");

  const renderContent = () => (
    <div className="font-['Space_Grotesk',sans-serif] relative flex flex-col items-center justify-center text-center px-4 z-10 select-none">
      {/* Soft maroon glow centered behind text */}
      <div aria-hidden="true" className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[320px] h-[320px] sm:w-[520px] sm:h-[520px] rounded-full bg-[#7A1F2E]/40 blur-[100px] sm:blur-[140px] pointer-events-none -z-10" />

      {/* Line 1: Akshay Jain (staggered letters 0.0s - 0.8s) */}
      <h1 className="flex items-center justify-center text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight text-[#F7EDE0]">
        {line1Chars.map((char, index) => (
          <motion.span
            key={`${char}-${index}`}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.35,
              delay: index * 0.04,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="inline-block"
          >
            {char === " " ? "\u00A0" : char}
          </motion.span>
        ))}
      </h1>

      {/* Thin saffron line (draws 0.8s - 1.3s) */}
      <motion.div
        initial={{ scaleX: 0 }}
        animate={{ scaleX: 1 }}
        transition={{ duration: 0.5, delay: 0.8, ease: "easeInOut" }}
        className="h-[2px] w-full max-w-[16rem] sm:max-w-[22rem] md:max-w-[28rem] my-3 sm:my-4 bg-[#F4A63A] origin-left rounded-full"
      />

      {/* Line 2: Brand Strategist and Marketer (fades in 1.0s - 1.5s) */}
      <motion.p
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 1.0, ease: [0.22, 1, 0.36, 1] }}
        className="text-xs sm:text-sm md:text-base lg:text-lg font-medium tracking-[0.18em] text-[#F4A63A] uppercase"
      >
        {LINE_2}
      </motion.p>
    </div>
  );

  return (
    <>
      {/* Left Door Panel */}
      <motion.div
        initial={{ x: "0%" }}
        animate={{ x: isSplitting ? "-100%" : "0%" }}
        transition={{ duration: 0.7, ease: [0.76, 0, 0.24, 1] }}
        className="fixed top-0 bottom-0 left-0 w-[50vw] bg-[#0A0A0A] overflow-hidden z-[250] pointer-events-none"
      >
        {/* Inner viewport container to keep left half of splash aligned */}
        <div className="absolute top-0 bottom-0 left-0 w-[100vw] flex items-center justify-center">
          {renderContent()}
        </div>
      </motion.div>

      {/* Right Door Panel */}
      <motion.div
        initial={{ x: "0%" }}
        animate={{ x: isSplitting ? "100%" : "0%" }}
        transition={{ duration: 0.7, ease: [0.76, 0, 0.24, 1] }}
        className="fixed top-0 bottom-0 right-0 w-[50vw] bg-[#0A0A0A] overflow-hidden z-[250] pointer-events-none"
      >
        {/* Inner viewport container to keep right half of splash aligned */}
        <div className="absolute top-0 bottom-0 right-0 w-[100vw] flex items-center justify-center">
          {renderContent()}
        </div>
      </motion.div>

      {/* Skip Button (bottom right corner, easy to tap on mobile) */}
      {!isSplitting && (
        <button
          type="button"
          onClick={closeImmediately}
          className="fixed bottom-5 right-5 z-[260] flex items-center justify-center px-4 py-2.5 rounded-full border border-[#F4A63A]/40 bg-[#0A0A0A]/80 text-[#F7EDE0] hover:text-[#F4A63A] hover:border-[#F4A63A] text-xs sm:text-sm font-mono uppercase tracking-wider transition-all duration-200 cursor-pointer shadow-lg active:scale-95 pointer-events-auto"
          aria-label="Skip intro splash"
        >
          Skip
        </button>
      )}
    </>
  );
}
