import React from 'react';
import { motion } from 'motion/react';

/**
 * ScrollBlurReveal
 * Ultra-smooth, hardware-accelerated scroll reveal.
 * Animates GPU compositor-only properties (opacity, transform) for 60-120 FPS buttery scrolling.
 */
export const ScrollBlurReveal = ({
  children,
  delay = 0,
  duration = 0.5,
  yOffset = 20,
  scale = 0.99,
  amount = 0.12,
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
        y: yOffset,
        scale,
      }}
      whileInView={{
        opacity: 1,
        y: 0,
        scale: 1,
      }}
      viewport={{ once, amount }}
      transition={{
        duration,
        delay,
        ease: [0.25, 1, 0.5, 1], // Crisp cubic ease-out
      }}
      style={style}
      className={className}
      {...props}
    >
      {children}
    </Component>
  );
};

/**
 * BlurRevealItem
 * Hardware-accelerated stagger item for lists and grids.
 */
export const BlurRevealItem = ({
  children,
  index = 0,
  baseDelay = 0.04,
  stagger = 0.05,
  duration = 0.45,
  yOffset = 18,
  scale = 0.99,
  className = '',
  style = {},
  as = 'div',
  ...props
}) => {
  const delay = Math.min(baseDelay + index * stagger, 0.4); // Cap max delay to 400ms for snappy feel
  const Component = motion[as] || motion.div;

  return (
    <Component
      initial={{
        opacity: 0,
        y: yOffset,
        scale,
      }}
      whileInView={{
        opacity: 1,
        y: 0,
        scale: 1,
      }}
      viewport={{ once: true, amount: 0.08 }}
      transition={{
        duration,
        delay,
        ease: [0.25, 1, 0.5, 1],
      }}
      style={style}
      className={className}
      {...props}
    >
      {children}
    </Component>
  );
};

export default ScrollBlurReveal;
