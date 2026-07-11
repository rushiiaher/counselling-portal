'use client';

import { motion } from 'framer-motion';
import type { ReactNode } from 'react';

/**
 * Gentle lift-on-hover wrapper for cards. Pass your existing Tailwind
 * classes (background, border, shadow, etc.) via `className` — this only
 * adds the transform micro-interaction on top.
 */
export default function MotionCard({
  children,
  className,
  onClick,
}: {
  children: ReactNode;
  className?: string;
  onClick?: () => void;
}) {
  return (
    <motion.div
      className={className}
      onClick={onClick}
      whileHover={{ y: -6, scale: 1.015 }}
      whileTap={{ scale: 0.985 }}
      transition={{ type: 'spring', stiffness: 300, damping: 22 }}
    >
      {children}
    </motion.div>
  );
}
