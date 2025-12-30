import { useEffect, useRef, useState } from "react";

interface ScrollProgress {
  progress: number; // 0 to 1 of total document height
  isInView: boolean;
  scrollY: number;
  ref?: React.RefObject<HTMLDivElement>;
}

export const useScrollProgress = (
  elementRef?: React.RefObject<HTMLDivElement>,
): ScrollProgress => {
  const [progress, setProgress] = useState(0);
  const [isInView, setIsInView] = useState(false);
  const [scrollY, setScrollY] = useState(0);
  const internalRef = useRef<HTMLDivElement>(null);
  const ref = elementRef || internalRef;

  useEffect(() => {
    if (typeof window === "undefined") return;

    const handleScroll = () => {
      const currentScroll = window.scrollY;
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      const scrollPercent = docHeight > 0 ? currentScroll / docHeight : 0;

      setProgress(Math.max(0, Math.min(1, scrollPercent)));
      setScrollY(currentScroll);

      // Check if ref is in view
      if (ref.current) {
        const rect = ref.current.getBoundingClientRect();
        setIsInView(rect.top < window.innerHeight && rect.bottom > 0);
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll(); // Initial call

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, [ref]);

  return { progress, isInView, scrollY, ref };
};

export const useScrollRef = () => {
  const ref = useRef<HTMLDivElement>(null);
  return ref;
};

// Hook for pinning sections
export const useScrollPin = (
  containerRef: React.RefObject<HTMLDivElement>,
  height: number = 500,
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
        const progress =
          (currentScroll - containerTop) / container.offsetHeight;
        setPinnedStyle({
          transform: `translateY(${progress * height}px)`,
        });
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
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

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();

    return () => window.removeEventListener("scroll", handleScroll);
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
      { threshold },
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => observer.disconnect();
  }, [threshold]);

  return { ref, opacity };
};
