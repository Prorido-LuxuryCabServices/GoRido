import React, { useEffect, useRef, useState } from 'react';
import { motion, useInView, useMotionValue, useSpring } from 'motion/react';

/**
 * Parses numeric strings like "100+", "15%", "48h", "4.9★", "5000+ Rides"
 */
const parseNumericValue = (val) => {
  if (typeof val === 'number') {
    return { prefix: '', target: val, suffix: '', decimals: Number.isInteger(val) ? 0 : 1 };
  }
  const str = String(val).trim();
  const match = str.match(/^([^0-9.]*)([0-9]+(?:\.[0-9]+)?)(.*)$/);
  if (!match) {
    return { prefix: '', target: 0, suffix: str, decimals: 0 };
  }
  const prefix = match[1] || '';
  const target = parseFloat(match[2]);
  const decimals = match[2].includes('.') ? match[2].split('.')[1].length : 0;
  const suffix = match[3] || '';
  return { prefix, target, suffix, decimals };
};

/**
 * CountUpNumber
 * Smoothly animates numbers when scrolled into view.
 */
export const CountUpNumber = ({
  value,
  duration = 1.8,
  delay = 0.1,
  className = '',
  as = 'span'
}) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });
  const { prefix, target, suffix, decimals } = parseNumericValue(value);
  const [displayValue, setDisplayValue] = useState(0);

  const motionVal = useMotionValue(0);
  const springVal = useSpring(motionVal, {
    damping: 30,
    stiffness: 100,
    duration: duration * 1000
  });

  useEffect(() => {
    if (isInView) {
      const timer = setTimeout(() => {
        motionVal.set(target);
      }, delay * 1000);
      return () => clearTimeout(timer);
    }
  }, [isInView, target, delay, motionVal]);

  useEffect(() => {
    const unsubscribe = springVal.on('change', (latest) => {
      setDisplayValue(latest);
    });
    return () => unsubscribe();
  }, [springVal]);

  const formattedNumber = decimals > 0
    ? displayValue.toFixed(decimals)
    : Math.floor(displayValue).toLocaleString('en-IN');

  const Component = as;

  return (
    <Component ref={ref} className={`inline-flex items-baseline ${className}`}>
      {prefix && <span>{prefix}</span>}
      <span>{formattedNumber}</span>
      {suffix && <span>{suffix}</span>}
    </Component>
  );
};

/**
 * LineMaskReveal
 * Apple/luxury style overflow-clipped upward slide-in with subtle blur.
 */
export const LineMaskReveal = ({
  children,
  className = '',
  maskClassName = '',
  yOffset = 14,
  duration = 0.65,
  delay = 0,
  blur = false,
  as: Component = 'div'
}) => {
  return (
    <Component className={`relative ${maskClassName}`}>
      <motion.div
        initial={{
          y: yOffset,
          opacity: 0,
          filter: blur ? 'blur(4px)' : 'none'
        }}
        whileInView={{
          y: 0,
          opacity: 1,
          filter: 'blur(0px)'
        }}
        viewport={{ once: true, amount: 0 }}
        transition={{
          duration,
          delay,
          ease: [0.22, 1, 0.36, 1]
        }}
        style={{ willChange: 'transform, opacity, filter' }}
        className={`w-full ${className}`}
      >
        {children}
      </motion.div>
    </Component>
  );
};

/**
 * ShimmerText
 * Continuous or hover-reactive light-sweep sheen across gradient text.
 */
export const ShimmerText = ({
  children,
  className = '',
  gradient = 'from-violet-600 via-fuchsia-400 to-violet-600',
  duration = 3.5,
  as = 'span'
}) => {
  return (
    <motion.span
      className={`inline-block bg-gradient-to-r ${gradient} bg-clip-text text-transparent ${className}`}
      animate={{
        backgroundPosition: ['0% 50%', '200% 50%']
      }}
      transition={{
        repeat: Infinity,
        duration,
        ease: 'linear'
      }}
      style={{
        backgroundSize: '200% auto',
        willChange: 'background-position'
      }}
    >
      {children}
    </motion.span>
  );
};

export default {
  CountUpNumber,
  LineMaskReveal,
  ShimmerText
};
