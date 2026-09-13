import React, { useRef } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'motion/react';

/**
 * TiltCard
 * Provides realistic 3D perspective tilt, spring physics, and dynamic mouse-tracking
 * radial glow for interactive cards.
 */
export const TiltCard = ({
  children,
  className = '',
  innerClassName = '',
  maxTilt = 7,
  scale = 1.025,
  glowColor = 'rgba(37,99,235,0.12)',
  showGlow = true,
  onClick,
  style = {},
  ...props
}) => {
  const cardRef = useRef(null);
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);

  const rotateX = useSpring(useTransform(rawY, [-0.5, 0.5], [maxTilt, -maxTilt]), {
    stiffness: 220,
    damping: 22,
  });
  const rotateY = useSpring(useTransform(rawX, [-0.5, 0.5], [-maxTilt, maxTilt]), {
    stiffness: 220,
    damping: 22,
  });
  const glowX = useSpring(useTransform(rawX, [-0.5, 0.5], [0, 100]), {
    stiffness: 220,
    damping: 22,
  });
  const glowY = useSpring(useTransform(rawY, [-0.5, 0.5], [0, 100]), {
    stiffness: 220,
    damping: 22,
  });

  const handleMouseMove = (e) => {
    const rect = cardRef.current?.getBoundingClientRect();
    if (!rect) return;
    rawX.set((e.clientX - rect.left) / rect.width - 0.5);
    rawY.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handleMouseLeave = () => {
    rawX.set(0);
    rawY.set(0);
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ perspective: '900px', ...style }}
      className={`w-full h-full ${className}`}
      {...props}
    >
      <motion.div
        onClick={onClick}
        style={{
          rotateX,
          rotateY,
          transformStyle: 'preserve-3d',
          willChange: 'transform',
        }}
        whileHover={{ scale }}
        transition={{ type: 'spring', stiffness: 300, damping: 25 }}
        className={`relative w-full h-full ${innerClassName}`}
      >
        {showGlow && (
          <motion.div
            className="absolute inset-0 rounded-[inherit] pointer-events-none z-10 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
            style={{
              background: useTransform(
                [glowX, glowY],
                ([x, y]) =>
                  `radial-gradient(circle at ${x}% ${y}%, ${glowColor} 0%, transparent 65%)`
              ),
            }}
          />
        )}
        {children}
      </motion.div>
    </div>
  );
};

export default TiltCard;
