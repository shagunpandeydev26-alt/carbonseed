import { useEffect, useRef, useState, useCallback } from 'react';

interface ScrollProgress {
  progress: number; // 0 to 1 within element viewport
  isInView: boolean;
  scrollY: number;
}

export const useScrollProgress = (): ScrollProgress => {
  const [progress, setProgress] = useState(0);
  const [isInView, setIsInView] = useState(false);
  const [scrollY, setScrollY] = useState(0);
  const elementRef = useRef<HTMLDivElement>(null);

  const handleScroll = useCallback(() => {
    if (typeof window === 'undefined' || !elementRef.current) return;

    const element = elementRef.current;
    const rect = element.getBoundingClientRect();
    const elementTop = rect.top;
    const elementHeight = rect.height;
    const windowHeight = window.innerHeight;

    // Calculate progress (0 to 1)
    const startTrigger = windowHeight;
    const endTrigger = -elementHeight;
    const rawProgress = (startTrigger - elementTop) / (startTrigger - endTrigger);
    const clampedProgress = Math.max(0, Math.min(1, rawProgress));

    setProgress(clampedProgress);
    setIsInView(elementTop < windowHeight && elementTop + elementHeight > 0);
    setScrollY(window.scrollY);
  }, []);

  useEffect(() => {
    if (typeof window === 'undefined') return;

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll(); // Initial call

    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, [handleScroll]);

  return { progress, isInView, scrollY };
};

export const useScrollRef = () => {
  const ref = useRef<HTMLDivElement>(null);
  return ref;
};

// Hook for pinning sections
export const useScrollPin = (
  containerRef: React.RefObject<HTMLDivElement>,
  height: number = 500
) => {
  const [pinnedStyle, setPinnedStyle] = useState<React.CSSProperties>({});

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const handleScroll = () => {
      const rect = container.getBoundingClientRect();
      const offset = window.scrollY;
      const containerTop = container.offsetTop;
      const containerBottom = containerTop + container.offsetHeight;
      const currentScroll = offset + window.innerHeight / 2;

      if (currentScroll >= containerTop && currentScroll <= containerBottom) {
        const progress = (currentScroll - containerTop) / container.offsetHeight;
        setPinnedStyle({
          transform: `translateY(${progress * height}px)`,
        });
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [height]);

  return pinnedStyle;
};

// Hook for parallax effect
export const useParallax = (speed: number = 0.5) => {
  const ref = useRef<HTMLDivElement>(null);
  const [translateY, setTranslateY] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      if (!ref.current) return;
      const rect = ref.current.getBoundingClientRect();
      const elementCenter = rect.top + rect.height / 2;
      const windowCenter = window.innerHeight / 2;
      const distance = elementCenter - windowCenter;
      setTranslateY(distance * speed * -0.1);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();

    return () => window.removeEventListener('scroll', handleScroll);
  }, [speed]);

  return { ref, translateY };
};

// Hook for fade in based on scroll position
export const useFadeIn = (threshold: number = 0.3) => {
  const ref = useRef<HTMLDivElement>(null);
  const [opacity, setOpacity] = useState(0);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setOpacity(1);
        }
      },
      { threshold }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => observer.disconnect();
  }, [threshold]);

  return { ref, opacity };
};
