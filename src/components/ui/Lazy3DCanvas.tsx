import { useRef, useState, useEffect, type ReactNode } from "react";

interface Lazy3DCanvasProps {
  children: ReactNode;
  fallback: ReactNode;
  className?: string;
}

export default function Lazy3DCanvas({ children, fallback, className = "" }: Lazy3DCanvasProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);
  const [useFallback, setUseFallback] = useState(false);

  useEffect(() => {
    // Check if phone screen or reduced motion
    const mediaReduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const mediaMobile = window.matchMedia("(max-width: 767px)");

    const checkFallback = () => {
      setUseFallback(mediaReduced.matches || mediaMobile.matches);
    };

    checkFallback();

    mediaReduced.addEventListener("change", checkFallback);
    mediaMobile.addEventListener("change", checkFallback);

    // IntersectionObserver to pause when off screen
    const observer = new IntersectionObserver(
      ([entry]) => {
        setInView(entry.isIntersecting);
      },
      { rootMargin: "80px" }
    );

    if (containerRef.current) {
      observer.observe(containerRef.current);
    }

    return () => {
      mediaReduced.removeEventListener("change", checkFallback);
      mediaMobile.removeEventListener("change", checkFallback);
      observer.disconnect();
    };
  }, []);

  if (useFallback) {
    return (
      <div className={`relative w-full h-full flex items-center justify-center p-4 bg-[color-mix(in_srgb,var(--background)_90%,transparent)] border border-border rounded-xl ${className}`}>
        {fallback}
      </div>
    );
  }

  return (
    <div ref={containerRef} className={`relative w-full h-full ${className}`}>
      {inView ? children : fallback}
    </div>
  );
}
