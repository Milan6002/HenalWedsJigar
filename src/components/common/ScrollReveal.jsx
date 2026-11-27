import { useEffect, useRef, useState } from 'react';

/**
 * Bidirectional Scroll Reveal Component
 * Triggers smooth entrance animations when scrolling top-to-bottom AND bottom-to-top!
 */
export default function ScrollReveal({
  children,
  animation = 'fade-up', // 'fade-up' | 'fade-down' | 'fade-left' | 'fade-right' | 'zoom-in'
  delay = 0,
  threshold = 0.08,
  className = '',
  style = {},
}) {
  const ref = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        // Triggers in both directions: entering viewport shows animation, leaving resets it!
        setIsVisible(entry.isIntersecting);
      },
      {
        threshold: threshold,
        rootMargin: '15px 0px -15px 0px',
      }
    );

    observer.observe(el);

    return () => {
      observer.disconnect();
    };
  }, [threshold]);

  return (
    <div
      ref={ref}
      className={`scroll-reveal-item ${animation} ${isVisible ? 'is-in-view' : ''} ${className}`}
      style={{
        transitionDelay: `${delay}ms`,
        ...style,
      }}
    >
      {children}
    </div>
  );
}
