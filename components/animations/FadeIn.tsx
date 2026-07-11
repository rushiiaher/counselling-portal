'use client';

import { motion, type Variants } from 'framer-motion';
import type { CSSProperties, ReactNode } from 'react';

type Direction = 'up' | 'down' | 'left' | 'right' | 'none';
type Tag = 'div' | 'section' | 'li' | 'footer' | 'header' | 'span';

const tagMap = {
  div: motion.div,
  section: motion.section,
  li: motion.li,
  footer: motion.footer,
  header: motion.header,
  span: motion.span,
} as const;

function getOffset(direction: Direction, distance: number) {
  switch (direction) {
    case 'up':
      return { y: distance };
    case 'down':
      return { y: -distance };
    case 'left':
      return { x: distance };
    case 'right':
      return { x: -distance };
    default:
      return {};
  }
}

/**
 * Scroll-reveal wrapper: fades + slides an element into place once when it
 * enters the viewport. Animates only opacity/transform (GPU-friendly).
 */
export default function FadeIn({
  children,
  className,
  style,
  as = 'div',
  direction = 'up',
  distance = 28,
  duration = 0.6,
  delay = 0,
  amount = 0.2,
  once = true,
}: {
  children: ReactNode;
  className?: string;
  style?: CSSProperties;
  as?: Tag;
  direction?: Direction;
  distance?: number;
  duration?: number;
  delay?: number;
  amount?: number;
  once?: boolean;
}) {
  const Component = tagMap[as];
  const offset = getOffset(direction, distance);

  const variants: Variants = {
    hidden: { opacity: 0, ...offset },
    visible: {
      opacity: 1,
      x: 0,
      y: 0,
      transition: { duration, delay, ease: 'easeOut' },
    },
  };

  return (
    <Component
      className={className}
      style={style}
      initial="hidden"
      whileInView="visible"
      viewport={{ once, amount }}
      variants={variants}
    >
      {children}
    </Component>
  );
}
