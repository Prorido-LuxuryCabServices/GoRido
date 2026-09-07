import React from 'react';

/**
 * PresenceBgPattern
 * Decorative SVG vector layer with nationwide transit vectors,
 * GPS node coordinates, and ambient illumination.
 */
export const PresenceBgPattern = () => {
  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden select-none z-0">
      {/* Ambient Blue Radial Glow Orbs */}
      <div className="absolute top-0 right-1/4 w-[32rem] h-[32rem] bg-blue-500/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -bottom-10 left-10 w-96 h-96 bg-primary/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[40rem] h-[40rem] bg-sky-400/5 rounded-full blur-3xl pointer-events-none" />

      {/* SVG Vector Transit Mesh */}
      <svg
        className="absolute inset-0 w-full h-full text-blue-600/15"
        xmlns="http://www.w3.org/2000/svg"
        fill="none"
        aria-hidden="true"
      >
        <defs>
          <pattern id="presence-dot-grid" width="28" height="28" patternUnits="userSpaceOnUse">
            <circle cx="2" cy="2" r="1.1" fill="currentColor" opacity="0.35" />
          </pattern>
          <linearGradient id="network-arc-grad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#2563EB" stopOpacity="0.45" />
            <stop offset="50%" stopColor="#38BDF8" stopOpacity="0.25" />
            <stop offset="100%" stopColor="#6366F1" stopOpacity="0.05" />
          </linearGradient>
          <radialGradient id="node-pulse-glow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#2563EB" stopOpacity="0.6" />
            <stop offset="100%" stopColor="#2563EB" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Subtle Matrix Dot Grid */}
        <rect width="100%" height="100%" fill="url(#presence-dot-grid)" />

        {/* Connecting Corridors & Nationwide Arcs */}
        <path
          d="M -50,180 C 350,60 850,320 1450,120"
          stroke="url(#network-arc-grad)"
          strokeWidth="2"
          strokeDasharray="6 6"
        />
        <path
          d="M 120,450 C 480,220 980,480 1600,260"
          stroke="url(#network-arc-grad)"
          strokeWidth="1.5"
          strokeDasharray="4 8"
        />
        <path
          d="M 200,-50 C 380,340 780,180 1200,600"
          stroke="url(#network-arc-grad)"
          strokeWidth="1.8"
          strokeDasharray="8 6"
        />

        {/* Strategic City Geolocation Nodes */}
        {/* Node 1: Delhi NCR */}
        <g transform="translate(480, 160)">
          <circle cx="0" cy="0" r="14" fill="url(#node-pulse-glow)" opacity="0.5" />
          <circle cx="0" cy="0" r="4" fill="#2563EB" opacity="0.9" />
          <circle cx="0" cy="0" r="8" stroke="#2563EB" strokeWidth="1" strokeDasharray="2 2" opacity="0.6" />
        </g>

        {/* Node 2: Mumbai */}
        <g transform="translate(340, 360)">
          <circle cx="0" cy="0" r="14" fill="url(#node-pulse-glow)" opacity="0.5" />
          <circle cx="0" cy="0" r="4" fill="#2563EB" opacity="0.9" />
          <circle cx="0" cy="0" r="9" stroke="#2563EB" strokeWidth="1" opacity="0.5" />
        </g>

        {/* Node 3: Bengaluru */}
        <g transform="translate(420, 480)">
          <circle cx="0" cy="0" r="14" fill="url(#node-pulse-glow)" opacity="0.5" />
          <circle cx="0" cy="0" r="4" fill="#2563EB" opacity="0.9" />
          <circle cx="0" cy="0" r="8" stroke="#2563EB" strokeWidth="1" strokeDasharray="3 2" opacity="0.6" />
        </g>

        {/* Node 4: Kolkata */}
        <g transform="translate(820, 260)">
          <circle cx="0" cy="0" r="14" fill="url(#node-pulse-glow)" opacity="0.5" />
          <circle cx="0" cy="0" r="4" fill="#2563EB" opacity="0.9" />
          <circle cx="0" cy="0" r="8" stroke="#2563EB" strokeWidth="1" opacity="0.5" />
        </g>

        {/* Node 5: Chennai */}
        <g transform="translate(520, 520)">
          <circle cx="0" cy="0" r="14" fill="url(#node-pulse-glow)" opacity="0.5" />
          <circle cx="0" cy="0" r="4" fill="#2563EB" opacity="0.9" />
          <circle cx="0" cy="0" r="8" stroke="#2563EB" strokeWidth="1" opacity="0.5" />
        </g>

        {/* Connecting vector segments between nodes */}
        <line x1="480" y1="160" x2="340" y2="360" stroke="#3B82F6" strokeWidth="1" strokeDasharray="3 3" opacity="0.25" />
        <line x1="340" y1="360" x2="420" y2="480" stroke="#3B82F6" strokeWidth="1" strokeDasharray="3 3" opacity="0.25" />
        <line x1="420" y1="480" x2="520" y2="520" stroke="#3B82F6" strokeWidth="1" strokeDasharray="3 3" opacity="0.25" />
        <line x1="480" y1="160" x2="820" y2="260" stroke="#3B82F6" strokeWidth="1" strokeDasharray="3 3" opacity="0.25" />
        <line x1="820" y1="260" x2="520" y2="520" stroke="#3B82F6" strokeWidth="1" strokeDasharray="3 3" opacity="0.2" />
      </svg>
    </div>
  );
};

export default PresenceBgPattern;
