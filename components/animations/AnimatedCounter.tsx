'use client';

import { animate, useInView, useReducedMotion } from 'framer-motion';
import { useEffect, useMemo, useRef, useState } from 'react';

/**
 * Counts up from 0 to the numeric portion of `value` when scrolled into view.
 * Non-numeric strings (e.g. "Free") render as-is. Preserves prefix/suffix
 * and thousands separators, e.g. "25,000+" -> counts 0 -> 25000, renders "25,000+".
 */
export default function AnimatedCounter({
  value,
  duration = 1.6,
  className,
}: {
  value: string;
  duration?: number;
  className?: string;
}) {
  const parsed = useMemo(() => {
    const match = value.match(/^([^\d]*)([\d,]+)(.*)$/);
    if (!match) return null;
    return {
      prefix: match[1],
      suffix: match[3],
      target: parseInt(match[2].replace(/,/g, ''), 10),
      useCommas: match[2].includes(','),
    };
  }, [value]);

  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-40px' });
  const prefersReducedMotion = useReducedMotion();
  const target = parsed?.target ?? 0;
  const [display, setDisplay] = useState(prefersReducedMotion ? target : 0);

  useEffect(() => {
    if (!parsed || !isInView) return;
    if (prefersReducedMotion) {
      setDisplay(target);
      return;
    }
    const controls = animate(0, target, {
      duration,
      ease: 'easeOut',
      onUpdate: (v) => setDisplay(Math.round(v)),
    });
    return () => controls.stop();
  }, [isInView, target, duration, prefersReducedMotion, parsed]);

  if (!parsed) {
    return (
      <span ref={ref} className={className}>
        {value}
      </span>
    );
  }

  const { prefix, suffix, useCommas } = parsed;
  const formatted = useCommas ? display.toLocaleString('en-IN') : String(display);

  return (
    <span ref={ref} className={className}>
      {prefix}
      {formatted}
      {suffix}
    </span>
  );
}
