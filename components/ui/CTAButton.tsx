'use client';

import { motion } from 'framer-motion';
import React from 'react';

interface CTAButtonProps {
  variant?: 'primary' | 'secondary' | 'ghost';
  children: React.ReactNode;
  onClick?: () => void;
  href?: string;
  className?: string;
  type?: 'button' | 'submit' | 'reset';
}

export default function CTAButton({
  variant = 'primary',
  children,
  onClick,
  href,
  className = '',
  type = 'button',
}: CTAButtonProps) {
  const base =
    'inline-flex items-center justify-center gap-2 px-8 py-3 font-teko text-base uppercase tracking-wider rounded-none transition-all duration-250 cursor-pointer select-none';

  const variants = {
    primary:
      'bg-mustard text-brown-deep font-bold border-2 border-mustard hover:bg-mustard-light',
    secondary:
      'bg-transparent border-2 border-mustard text-mustard hover:bg-mustard/10',
    ghost:
      'bg-transparent border-none text-cream/60 hover:text-cream',
  };

  const motionProps = {
    whileHover: { scale: 1.03, boxShadow: '0 0 24px rgba(232,185,35,0.45)' },
    whileTap: { scale: 0.97 },
    transition: { type: 'spring', stiffness: 300, damping: 20 },
  };

  const classes = `${base} ${variants[variant]} ${className}`;

  if (href) {
    return (
      <motion.a href={href} className={classes} {...motionProps}>
        {children}
      </motion.a>
    );
  }

  return (
    <motion.button type={type} onClick={onClick} className={classes} {...motionProps}>
      {children}
    </motion.button>
  );
}
