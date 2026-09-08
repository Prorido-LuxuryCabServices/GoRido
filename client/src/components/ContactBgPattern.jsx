import React from 'react';

/**
 * ContactBgPattern
 * Ultra-clean, non-intrusive SVG vector background layer.
 * Strictly positioned absolute, pointer-events-none, z-0, zero text collision.
 *
 * @param {string} variant - 'business' | 'partner' | 'influencer'
 */
const ContactBgPattern = ({ variant = 'business' }) => {
  if (variant === 'partner') {
    return (
      <div className="absolute inset-0 pointer-events-none select-none z-0 overflow-hidden">
        {/* Soft Ambient Radial Glows */}
        <div className="absolute -top-10 right-0 w-[36rem] h-[36rem] bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute top-1/2 -left-20 w-[32rem] h-[32rem] bg-teal-400/8 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-primary/5 rounded-full blur-3xl pointer-events-none" />

        {/* Pure Non-Overlapping Vector Grid */}
        <svg
          className="absolute inset-0 w-full h-full text-emerald-600/15"
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          aria-hidden="true"
        >
          <defs>
            <pattern id="partner-dot-grid" width="36" height="36" patternUnits="userSpaceOnUse">
              <circle cx="2" cy="2" r="1.1" fill="currentColor" opacity="0.35" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#partner-dot-grid)" />
        </svg>
      </div>
    );
  }

  if (variant === 'influencer') {
    return (
      <div className="absolute inset-0 pointer-events-none select-none z-0 overflow-hidden">
        {/* Creator Aesthetic Glow Orbs */}
        <div className="absolute -top-10 right-10 w-[36rem] h-[36rem] bg-fuchsia-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute top-1/2 -left-20 w-[34rem] h-[34rem] bg-violet-600/8 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-pink-400/8 rounded-full blur-3xl pointer-events-none" />

        {/* Creator Studio Minimal Mesh */}
        <svg
          className="absolute inset-0 w-full h-full text-violet-600/15"
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          aria-hidden="true"
        >
          <defs>
            <pattern id="influencer-mesh" width="36" height="36" patternUnits="userSpaceOnUse">
              <path d="M 36 0 L 0 0 0 36" fill="none" stroke="currentColor" strokeWidth="0.6" opacity="0.25" />
              <circle cx="36" cy="36" r="1" fill="currentColor" opacity="0.3" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#influencer-mesh)" />
        </svg>
      </div>
    );
  }

  // Default: 'business'
  return (
    <div className="absolute inset-0 pointer-events-none select-none z-0 overflow-hidden">
      {/* Executive Ambient Glow Orbs */}
      <div className="absolute -top-10 right-0 w-[40rem] h-[40rem] bg-blue-600/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute top-1/2 -left-20 w-[36rem] h-[36rem] bg-indigo-600/8 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-sky-400/8 rounded-full blur-3xl pointer-events-none" />

      {/* Modern B2B Blueprint Lattice Grid */}
      <svg
        className="absolute inset-0 w-full h-full text-blue-600/15"
        xmlns="http://www.w3.org/2000/svg"
        fill="none"
        aria-hidden="true"
      >
        <defs>
          <pattern id="biz-blueprint-grid" width="32" height="32" patternUnits="userSpaceOnUse">
            <path d="M 32 0 L 0 0 0 32" fill="none" stroke="currentColor" strokeWidth="0.6" opacity="0.3" />
            <circle cx="0" cy="0" r="1" fill="currentColor" opacity="0.35" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#biz-blueprint-grid)" />
      </svg>
    </div>
  );
};

export default ContactBgPattern;
