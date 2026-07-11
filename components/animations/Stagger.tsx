'use client';

import { motion, type Variants } from 'framer-motion';
import type { HTMLAttributes, ReactNode } from 'react';

/**
 * Wrap a grid/list with StaggerContainer and each child with StaggerItem
 * to have items reveal one after another as the group scrolls into view.
 */
export function StaggerContainer({
  children,
  className,
  as = 'div',
  staggerDelay = 0.12,
  amount = 0.15,
  once = true,
}: {
  children: ReactNode;
  className?: string;
  as?: 'div' | 'ul' | 'section';
  staggerDelay?: number;
  amount?: number;
  once?: boolean;
}) {
  const Component = as === 'ul' ? motion.ul : as === 'section' ? motion.section : motion.div;

  const containerVariants: Variants = {
    hidden: {},
    visible: {
      transition: { staggerChildren: staggerDelay },
    },
  };

  return (
    <Component
      className={className}
      initial="hidden"
      whileInView="visible"
      viewport={{ once, amount }}
      variants={containerVariants}
    >
      {children}
    </Component>
  );
}

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: 'easeOut' },
  },
};

export function StaggerItem({
  children,
  className,
  as = 'div',
  ...rest
}: {
  children: ReactNode;
  className?: string;
  as?: 'div' | 'li';
} & Omit<HTMLAttributes<HTMLElement>, 'className' | 'children'>) {
  const Component = as === 'li' ? motion.li : motion.div;
  return (
    <Component className={className} variants={itemVariants} {...rest}>
      {children}
    </Component>
  );
}
