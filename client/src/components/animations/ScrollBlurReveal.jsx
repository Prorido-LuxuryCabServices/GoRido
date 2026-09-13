import React from 'react';
import { motion } from 'motion/react';

/**
 * ScrollBlurReveal
 * High-performance scroll-triggered blur & fade reveal animation.
 * Smoothly transitions from soft blur + slight Y offset into sharp focus.
 */
export const ScrollBlurReveal = ({
  children,
  delay = 0,
  duration = 0.65,
  yOffset = 28,
  blur = '12px',
  scale = 0.98,
  amount = 0.15,
  once = true,
  className = '',
  style = {},
  as = 'div',
  ...props
}) => {
  const Component = motion[as] || motion.div;

  return (
    <Component
      initial={{
        opacity: 0,
        filter: `blur(${blur})`,
        y: yOffset,
        scale,
      }}
      whileInView={{
        opacity: 1,
        filter: 'blur(0px)',
        y: 0,
        scale: 1,
      }}
      viewport={{ once, amount }}
      transition={{
        duration,
        delay,
        ease: [0.22, 1, 0.36, 1], // Smooth cubic ease-out
      }}
      style={{
        willChange: 'transform, opacity, filter',
        ...style,
      }}
      className={className}
      {...props}
    >
      {children}
    </Component>
  );
};

/**
 * BlurRevealItem
 * Child item designed to work seamlessly in grids, lists, or steps
 * with an index-based delay stagger.
 */
export const BlurRevealItem = ({
  children,
  index = 0,
  baseDelay = 0.05,
  stagger = 0.08,
  duration = 0.6,
  yOffset = 24,
  blur = '10px',
  scale = 0.98,
  className = '',
  style = {},
  as = 'div',
  ...props
}) => {
  const delay = baseDelay + index * stagger;
  const Component = motion[as] || motion.div;

  return (
    <Component
      initial={{
        opacity: 0,
        filter: `blur(${blur})`,
        y: yOffset,
        scale,
      }}
      whileInView={{
        opacity: 1,
        filter: 'blur(0px)',
        y: 0,
        scale: 1,
      }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{
        duration,
        delay,
        ease: [0.22, 1, 0.36, 1],
      }}
      style={{
        willChange: 'transform, opacity, filter',
        ...style,
      }}
      className={className}
      {...props}
    >
      {children}
    </Component>
  );
};

export default ScrollBlurReveal;
