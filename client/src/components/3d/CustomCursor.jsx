import React, { useEffect, useState } from 'react';

const CustomCursor = () => {
  const [pos, setPos] = useState({ x: -100, y: -100 });
  const [cursorType, setCursorType] = useState('default'); // 'default', 'drag', 'hover'
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    // Only enable on desktop with fine pointer
    if (window.matchMedia('(pointer: coarse)').matches) {
      return;
    }

    const handleMouseMove = (e) => {
      setPos({ x: e.clientX, y: e.clientY });
      if (!visible) setVisible(true);

      const target = e.target;
      if (target.closest('[data-cursor="drag"]')) {
        setCursorType('drag');
      } else if (
        target.closest('button') ||
        target.closest('a') ||
        target.closest('[role="button"]') ||
        target.closest('[data-cursor="pointer"]')
      ) {
        setCursorType('hover');
      } else {
        setCursorType('default');
      }
    };

    const handleMouseLeave = () => setVisible(false);
    const handleMouseEnter = () => setVisible(true);

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    document.addEventListener('mouseleave', handleMouseLeave);
    document.addEventListener('mouseenter', handleMouseEnter);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseleave', handleMouseLeave);
      document.removeEventListener('mouseenter', handleMouseEnter);
    };
  }, [visible]);

  if (!visible) return null;

  return (
    <div
      className="fixed top-0 left-0 pointer-events-none z-[9999] transition-transform duration-75 ease-out"
      style={{
        transform: `translate3d(${pos.x}px, ${pos.y}px, 0)`,
      }}
    >
      {/* Outer subtle glow / ring */}
      <div
        className={`absolute -top-6 -left-6 rounded-full border border-blue-400/40 transition-all duration-300 ease-out flex items-center justify-center ${
          cursorType === 'drag'
            ? 'w-16 h-16 -top-8 -left-8 bg-blue-600/15 backdrop-blur-xs border-blue-400/80 scale-110'
            : cursorType === 'hover'
            ? 'w-12 h-12 -top-6 -left-6 bg-white/10 border-white/40 scale-125'
            : 'w-6 h-6 -top-3 -left-3 border-white/20'
        }`}
      >
        {cursorType === 'drag' && (
          <span className="text-[9px] font-black tracking-widest text-blue-300 uppercase select-none">
            DRAG
          </span>
        )}
      </div>

      {/* Core Dot */}
      <div
        className={`w-1.5 h-1.5 rounded-full -translate-x-1/2 -translate-y-1/2 transition-all duration-200 ${
          cursorType === 'drag'
            ? 'bg-blue-400 scale-0'
            : cursorType === 'hover'
            ? 'bg-white scale-125'
            : 'bg-blue-400 shadow-[0_0_8px_rgba(59,130,246,0.8)]'
        }`}
      />
    </div>
  );
};

export default CustomCursor;
