"use client";

import { useEffect, useRef, useState } from "react";
import type { ElementType, ReactNode } from "react";

type Props = {
  children: ReactNode;
  as?: ElementType;
  className?: string;
  /** Adds stagger behavior to direct children. */
  stagger?: boolean;
  /** Delay (ms) before this element reveals. */
  delay?: number;
  /** rootMargin for IntersectionObserver — trigger earlier with e.g. "-80px". */
  rootMargin?: string;
};

/**
 * Reveals its children when scrolled into view.
 * Uses IntersectionObserver, so animations stay off the main thread.
 * Once triggered, stays visible — no flicker on scroll-back.
 */
export default function Reveal({
  children,
  as: Tag = "div",
  className = "",
  stagger = false,
  delay = 0,
  rootMargin = "-60px",
}: Props) {
  const ref = useRef<HTMLElement | null>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    // If already in view on mount (e.g. hero), reveal immediately.
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { rootMargin, threshold: 0.05 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [rootMargin]);

  const style = delay ? { ["--reveal-delay" as string]: `${delay}ms` } : undefined;

  return (
    <Tag
      ref={ref as React.Ref<HTMLElement>}
      data-visible={visible || undefined}
      className={`${stagger ? "stagger" : "reveal"} ${className}`.trim()}
      style={style}
    >
      {children}
    </Tag>
  );
}
