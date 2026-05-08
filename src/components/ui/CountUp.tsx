"use client";

import { useEffect, useState, useRef } from 'react';

interface CountUpProps {
  end: number;
  duration?: number;
  delay?: number;
  repeat?: boolean;
}

export default function CountUp({ end, duration = 2, delay = 0, repeat = true }: CountUpProps) {
  const [count, setCount] = useState(0);
  const [hasAnimated, setHasAnimated] = useState(false);
  const elementRef = useRef<HTMLSpanElement>(null);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    const element = elementRef.current;
    if (!element) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && (!hasAnimated || repeat)) {
            setHasAnimated(true);
            let start = 0;
            const increment = end / (duration * 60);
            if (intervalRef.current) clearInterval(intervalRef.current);
            intervalRef.current = setInterval(() => {
              start += increment;
              if (start >= end) {
                setCount(end);
                if (intervalRef.current) clearInterval(intervalRef.current);
              } else {
                setCount(Math.floor(start));
              }
            }, 16);
          } else if (!entry.isIntersecting && repeat) {
            // Reset count when element leaves viewport (for repeat animation)
            setCount(0);
            setHasAnimated(false);
            if (intervalRef.current) clearInterval(intervalRef.current);
          }
        });
      },
      { threshold: 0.3, rootMargin: '0px' }
    );

    observer.observe(element);
    return () => {
      observer.disconnect();
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [end, duration, repeat, hasAnimated]);

  return <span ref={elementRef}>{count}</span>;
}