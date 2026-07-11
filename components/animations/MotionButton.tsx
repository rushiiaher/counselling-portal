'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import type { ButtonHTMLAttributes, ReactNode } from 'react';

const MotionLink = motion.create(Link);

type CommonProps = {
  children: ReactNode;
  className?: string;
  lift?: boolean;
};

type ButtonProps = CommonProps &
  ButtonHTMLAttributes<HTMLButtonElement> & { href?: undefined };

type LinkProps = CommonProps & {
  href: string;
  onClick?: () => void;
  target?: string;
  rel?: string;
};

/**
 * Drop-in replacement for a <button> or <Link> (pass `href` for the latter)
 * with a consistent hover scale/lift + press-down micro-interaction.
 * Pass your existing Tailwind classes via `className` — visuals are untouched.
 */
export default function MotionButton(props: ButtonProps | LinkProps) {
  const { children, className, lift = true, ...rest } = props;

  const hover = lift ? { scale: 1.04, y: -2 } : { scale: 1.04 };

  if ('href' in props && props.href) {
    const { href, onClick, target, rel } = rest as LinkProps;
    return (
      <MotionLink
        href={href}
        onClick={onClick}
        target={target}
        rel={rel}
        className={className}
        whileHover={hover}
        whileTap={{ scale: 0.96 }}
        transition={{ type: 'spring', stiffness: 400, damping: 20 }}
      >
        {children}
      </MotionLink>
    );
  }

  return (
    <motion.button
      className={className}
      whileHover={hover}
      whileTap={{ scale: 0.96 }}
      transition={{ type: 'spring', stiffness: 400, damping: 20 }}
      {...(rest as ButtonHTMLAttributes<HTMLButtonElement>)}
    >
      {children}
    </motion.button>
  );
}
