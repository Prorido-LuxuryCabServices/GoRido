import React from 'react';

/**
 * ServiceBgPattern component
 * Renders thematic SVG vector graphics, ambient glow gradients, and subtle matrix patterns
 * customized for each of the 8 GoRido service categories.
 */

export const AirportBgPattern = () => (
  <div className="absolute inset-0 pointer-events-none overflow-hidden select-none z-0">
    {/* Ambient radial glows */}
    <div className="absolute -top-32 -left-32 w-96 h-96 rounded-full bg-blue-500/15 blur-3xl" />
    <div className="absolute top-1/3 -right-32 w-[30rem] h-[30rem] rounded-full bg-sky-400/10 blur-3xl" />
    <div className="absolute bottom-10 left-1/4 w-80 h-80 rounded-full bg-indigo-500/10 blur-3xl" />

    {/* Flight Trajectory Arcs & Runway Vectors */}
    <svg
      className="absolute inset-0 w-full h-full text-blue-500/15"
      xmlns="http://www.w3.org/2000/svg"
      fill="none"
      aria-hidden="true"
    >
      <defs>
        <pattern id="airport-dot-grid" width="32" height="32" patternUnits="userSpaceOnUse">
          <circle cx="2" cy="2" r="1" fill="currentColor" opacity="0.4" />
        </pattern>
        <linearGradient id="flight-arc-grad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#3b82f6" stopOpacity="0.4" />
          <stop offset="100%" stopColor="#0284c7" stopOpacity="0.05" />
        </linearGradient>
      </defs>

      {/* Subtle Dot Grid */}
      <rect width="100%" height="100%" fill="url(#airport-dot-grid)" />

      {/* Radar Concentric Rings (Top Right) */}
      <g transform="translate(900, 80)" stroke="currentColor" strokeWidth="1.2" opacity="0.35">
        <circle cx="100" cy="100" r="40" strokeDasharray="3 3" />
        <circle cx="100" cy="100" r="90" strokeDasharray="4 4" />
        <circle cx="100" cy="100" r="150" strokeDasharray="6 6" />
        <circle cx="100" cy="100" r="220" />
        <line x1="100" y1="0" x2="100" y2="200" strokeDasharray="2 2" />
        <line x1="0" y1="100" x2="200" y2="100" strokeDasharray="2 2" />
        {/* Radar Blip */}
        <circle cx="160" cy="60" r="4" fill="#3b82f6" opacity="0.8" />
        <circle cx="160" cy="60" r="9" stroke="#3b82f6" strokeWidth="1" opacity="0.5" />
      </g>

      {/* Flight Paths across hero */}
      <path
        d="M -100,280 C 300,120 700,450 1400,180"
        stroke="url(#flight-arc-grad)"
        strokeWidth="2.5"
        strokeDasharray="8 6"
      />
      <path
        d="M -50,420 C 400,260 850,560 1500,320"
        stroke="url(#flight-arc-grad)"
        strokeWidth="1.8"
        strokeDasharray="6 8"
        opacity="0.6"
      />

      {/* Runway Centerline dashes (Bottom Left) */}
      <g transform="translate(60, 520)" stroke="currentColor" strokeWidth="2" opacity="0.25">
        <line x1="0" y1="0" x2="400" y2="100" strokeWidth="4" strokeDasharray="20 15" />
        <line x1="0" y1="-20" x2="400" y2="80" strokeWidth="1.5" />
        <line x1="0" y1="20" x2="400" y2="120" strokeWidth="1.5" />
      </g>
    </svg>
  </div>
);

export const OutstationBgPattern = () => (
  <div className="absolute inset-0 pointer-events-none overflow-hidden select-none z-0">
    <div className="absolute -top-32 -right-32 w-[32rem] h-[32rem] rounded-full bg-violet-500/15 blur-3xl" />
    <div className="absolute top-1/2 -left-24 w-96 h-96 rounded-full bg-purple-500/10 blur-3xl" />
    <div className="absolute bottom-0 right-1/4 w-80 h-80 rounded-full bg-indigo-400/10 blur-3xl" />

    <svg
      className="absolute inset-0 w-full h-full text-violet-500/15"
      xmlns="http://www.w3.org/2000/svg"
      fill="none"
      aria-hidden="true"
    >
      <defs>
        <pattern id="outstation-grid" width="40" height="40" patternUnits="userSpaceOnUse">
          <path d="M 40 0 L 0 0 0 40" fill="none" stroke="currentColor" strokeWidth="0.5" opacity="0.3" />
        </pattern>
        <linearGradient id="road-grad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#8b5cf6" stopOpacity="0.35" />
          <stop offset="100%" stopColor="#6366f1" stopOpacity="0.05" />
        </linearGradient>
      </defs>

      <rect width="100%" height="100%" fill="url(#outstation-grid)" />

      {/* Mountain Ridges in Distance */}
      <path
        d="M 0,380 L 180,290 L 340,360 L 520,270 L 710,340 L 920,240 L 1140,330 L 1380,260 L 1500,320 L 1500,700 L 0,700 Z"
        fill="#8b5cf6"
        opacity="0.04"
      />
      <path
        d="M 0,430 L 220,350 L 440,410 L 680,330 L 910,390 L 1180,320 L 1400,380 L 1500,360 L 1500,700 L 0,700 Z"
        fill="#7c3aed"
        opacity="0.03"
      />

      {/* Winding Highway S-Curve */}
      <path
        d="M 0,620 C 350,580 400,380 750,340 C 1100,300 1150,150 1500,120"
        stroke="url(#road-grad)"
        strokeWidth="32"
        opacity="0.25"
      />
      {/* Highway Centerline */}
      <path
        d="M 0,620 C 350,580 400,380 750,340 C 1100,300 1150,150 1500,120"
        stroke="#ffffff"
        strokeWidth="2"
        strokeDasharray="14 12"
        opacity="0.5"
      />

      {/* Milestones / Waypoint Pins */}
      <g stroke="#8b5cf6" strokeWidth="2" fill="#ffffff" opacity="0.5">
        <circle cx="380" cy="460" r="6" />
        <circle cx="750" cy="340" r="7" />
        <circle cx="1120" cy="230" r="6" />
      </g>
    </svg>
  </div>
);

export const HourlyBgPattern = () => (
  <div className="absolute inset-0 pointer-events-none overflow-hidden select-none z-0">
    <div className="absolute -top-32 left-1/3 w-[30rem] h-[30rem] rounded-full bg-amber-500/15 blur-3xl" />
    <div className="absolute top-1/2 -right-24 w-80 h-80 rounded-full bg-orange-500/10 blur-3xl" />
    <div className="absolute bottom-0 -left-20 w-80 h-80 rounded-full bg-yellow-500/10 blur-3xl" />

    <svg
      className="absolute inset-0 w-full h-full text-amber-500/15"
      xmlns="http://www.w3.org/2000/svg"
      fill="none"
      aria-hidden="true"
    >
      <defs>
        <pattern id="city-isometric-grid" width="60" height="60" patternUnits="userSpaceOnUse">
          <path d="M 30 0 L 60 30 L 30 60 L 0 30 Z" fill="none" stroke="currentColor" strokeWidth="0.6" opacity="0.25" />
        </pattern>
      </defs>

      <rect width="100%" height="100%" fill="url(#city-isometric-grid)" />

      {/* Giant Clock Face Arcs (Right Side) */}
      <g transform="translate(1000, 300)" stroke="currentColor" opacity="0.3">
        {/* Outer Ring */}
        <circle cx="0" cy="0" r="280" strokeWidth="2.5" />
        <circle cx="0" cy="0" r="260" strokeWidth="1" strokeDasharray="4 6" />
        {/* 12 Hour Ticks */}
        {[0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map((deg) => (
          <line
            key={deg}
            x1="0"
            y1="-260"
            x2="0"
            y2="-240"
            strokeWidth={deg % 90 === 0 ? "3.5" : "1.5"}
            transform={`rotate(${deg})`}
          />
        ))}
        {/* Clock Hands pointing to 8hr / 4hr packages */}
        <line x1="0" y1="0" x2="80" y2="-120" stroke="#f59e0b" strokeWidth="3" strokeLinecap="round" opacity="0.8" />
        <line x1="0" y1="0" x2="-140" y2="40" stroke="#f59e0b" strokeWidth="4" strokeLinecap="round" opacity="0.8" />
        <circle cx="0" cy="0" r="9" fill="#f59e0b" opacity="0.9" />
      </g>

      {/* Multiple Stop Waypoint Circuit */}
      <path
        d="M 100,500 L 260,420 L 450,480 L 600,380"
        stroke="#f59e0b"
        strokeWidth="2"
        strokeDasharray="6 6"
        opacity="0.35"
      />
      <circle cx="100" cy="500" r="5" fill="#f59e0b" opacity="0.5" />
      <circle cx="260" cy="420" r="5" fill="#f59e0b" opacity="0.5" />
      <circle cx="450" cy="480" r="5" fill="#f59e0b" opacity="0.5" />
      <circle cx="600" cy="380" r="7" fill="#f59e0b" opacity="0.7" />
    </svg>
  </div>
);

export const CorporateBgPattern = () => (
  <div className="absolute inset-0 pointer-events-none overflow-hidden select-none z-0">
    <div className="absolute -top-32 -left-20 w-[30rem] h-[30rem] rounded-full bg-purple-600/15 blur-3xl" />
    <div className="absolute top-1/3 -right-20 w-96 h-96 rounded-full bg-indigo-600/12 blur-3xl" />
    <div className="absolute bottom-10 left-1/3 w-80 h-80 rounded-full bg-blue-600/10 blur-3xl" />

    <svg
      className="absolute inset-0 w-full h-full text-purple-500/15"
      xmlns="http://www.w3.org/2000/svg"
      fill="none"
      aria-hidden="true"
    >
      <defs>
        {/* Technical Dotted Grid */}
        <pattern id="corporate-dots" width="28" height="28" patternUnits="userSpaceOnUse">
          <circle cx="2" cy="2" r="1.2" fill="currentColor" opacity="0.45" />
        </pattern>
        <linearGradient id="corp-accent" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#9333ea" stopOpacity="0.4" />
          <stop offset="100%" stopColor="#6366f1" stopOpacity="0.05" />
        </linearGradient>
      </defs>

      <rect width="100%" height="100%" fill="url(#corporate-dots)" />

      {/* Upward Growth Bar Silhouette (Bottom Right) */}
      <g transform="translate(1050, 480)" fill="currentColor" opacity="0.12">
        <rect x="0" y="80" width="30" height="120" rx="4" />
        <rect x="45" y="50" width="30" height="150" rx="4" />
        <rect x="90" y="20" width="30" height="180" rx="4" />
        <rect x="135" y="-10" width="30" height="210" rx="4" />
        <rect x="180" y="-50" width="30" height="250" rx="4" />
      </g>

      {/* Circuit / Route Grid Lines */}
      <g stroke="currentColor" strokeWidth="1.2" opacity="0.3">
        <path d="M 50,150 L 250,150 L 350,250 L 700,250" />
        <circle cx="50" cy="150" r="4" fill="currentColor" />
        <circle cx="700" cy="250" r="4" fill="currentColor" />

        <path d="M 400,80 L 520,80 L 620,180 L 950,180" />
        <circle cx="400" cy="80" r="3.5" fill="currentColor" />
        <circle cx="950" cy="180" r="3.5" fill="currentColor" />
      </g>
    </svg>
  </div>
);

export const VanBgPattern = () => (
  <div className="absolute inset-0 pointer-events-none overflow-hidden select-none z-0">
    <div className="absolute -top-32 -left-20 w-[30rem] h-[30rem] rounded-full bg-teal-500/15 blur-3xl" />
    <div className="absolute top-1/2 -right-20 w-96 h-96 rounded-full bg-emerald-500/12 blur-3xl" />
    <div className="absolute bottom-10 left-1/4 w-80 h-80 rounded-full bg-teal-400/10 blur-3xl" />

    <svg
      className="absolute inset-0 w-full h-full text-teal-500/15"
      xmlns="http://www.w3.org/2000/svg"
      fill="none"
      aria-hidden="true"
    >
      <defs>
        <pattern id="van-subtle-grid" width="36" height="36" patternUnits="userSpaceOnUse">
          <circle cx="18" cy="18" r="1" fill="currentColor" opacity="0.35" />
        </pattern>
      </defs>

      <rect width="100%" height="100%" fill="url(#van-subtle-grid)" />

      {/* Van Silhouette Outline (Stylized Stroke) */}
      <g transform="translate(850, 160)" stroke="currentColor" strokeWidth="2.5" opacity="0.25">
        {/* Van Roof & Cab */}
        <path d="M 0,160 L 50,160 L 90,80 L 320,80 L 380,100 L 420,160 L 450,160 C 460,160 470,170 470,180 L 470,260 L 410,260" />
        {/* Wheel wells */}
        <circle cx="100" cy="260" r="35" strokeWidth="2.5" />
        <circle cx="360" cy="260" r="35" strokeWidth="2.5" />
        <line x1="135" y1="260" x2="325" y2="260" />
        <line x1="0" y1="260" x2="65" y2="260" />
        {/* Van Windows */}
        <rect x="95" y="95" width="60" height="55" rx="4" strokeWidth="1.8" />
        <rect x="170" y="95" width="65" height="55" rx="4" strokeWidth="1.8" />
        <rect x="250" y="95" width="65" height="55" rx="4" strokeWidth="1.8" />
        <polygon points="330,95 375,110 375,150 330,150" strokeWidth="1.8" />
      </g>

      {/* Row of Passenger Silhouettes (Group Theme) */}
      <g transform="translate(100, 520)" fill="currentColor" opacity="0.2">
        {[0, 45, 90, 135, 180, 225, 270, 315].map((x) => (
          <g key={x} transform={`translate(${x}, 0)`}>
            <circle cx="15" cy="15" r="8" />
            <path d="M 3,42 C 3,30 9,26 15,26 C 21,26 27,30 27,42 Z" />
          </g>
        ))}
      </g>
    </svg>
  </div>
);

export const WeddingBgPattern = () => (
  <div className="absolute inset-0 pointer-events-none overflow-hidden select-none z-0">
    <div className="absolute -top-32 right-10 w-[32rem] h-[32rem] rounded-full bg-rose-500/15 blur-3xl" />
    <div className="absolute top-1/2 -left-20 w-96 h-96 rounded-full bg-pink-500/12 blur-3xl" />
    <div className="absolute bottom-10 right-1/4 w-80 h-80 rounded-full bg-rose-400/10 blur-3xl" />

    <svg
      className="absolute inset-0 w-full h-full text-rose-500/15"
      xmlns="http://www.w3.org/2000/svg"
      fill="none"
      aria-hidden="true"
    >
      <defs>
        <pattern id="wedding-dot-stars" width="48" height="48" patternUnits="userSpaceOnUse">
          <circle cx="24" cy="24" r="1.2" fill="currentColor" opacity="0.3" />
        </pattern>
      </defs>

      <rect width="100%" height="100%" fill="url(#wedding-dot-stars)" />

      {/* Flowing Floral Vine Curves (Top Right) */}
      <g transform="translate(950, 40)" stroke="#f43f5e" opacity="0.28" strokeWidth="1.8">
        <path d="M 100,0 C 150,100 80,180 180,240 C 260,290 220,380 320,440" />
        {/* Vine Leaves */}
        <path d="M 125,50 C 145,45 160,55 155,75 C 145,70 135,65 125,50 Z" fill="#f43f5e" opacity="0.4" />
        <path d="M 105,140 C 85,130 75,145 80,165 C 95,160 100,150 105,140 Z" fill="#f43f5e" opacity="0.4" />
        <path d="M 175,230 C 195,220 210,230 205,250 C 190,245 180,240 175,230 Z" fill="#f43f5e" opacity="0.4" />
      </g>

      {/* Scattered Petal Rosettes */}
      {[
        { x: 220, y: 180, s: 0.8 },
        { x: 500, y: 120, s: 0.6 },
        { x: 180, y: 460, s: 0.9 },
        { x: 780, y: 480, s: 0.7 },
        { x: 1200, y: 380, s: 1.0 },
      ].map((pos, idx) => (
        <g key={idx} transform={`translate(${pos.x}, ${pos.y}) scale(${pos.s})`} fill="#f43f5e" opacity="0.22">
          <circle cx="20" cy="10" r="8" />
          <circle cx="30" cy="20" r="8" />
          <circle cx="25" cy="32" r="8" />
          <circle cx="15" cy="32" r="8" />
          <circle cx="10" cy="20" r="8" />
          <circle cx="20" cy="22" r="5" fill="#ffffff" />
        </g>
      ))}

      {/* Decorative Ribbon Loop (Bottom Left) */}
      <g transform="translate(60, 480)" stroke="#f43f5e" strokeWidth="2" opacity="0.22">
        <path d="M 0,80 C 60,30 120,130 180,70 C 240,10 280,100 350,60" />
      </g>
    </svg>
  </div>
);

export const LuxuryBgPattern = () => (
  <div className="absolute inset-0 pointer-events-none overflow-hidden select-none z-0">
    <div className="absolute -top-32 -left-20 w-[32rem] h-[32rem] rounded-full bg-indigo-600/15 blur-3xl" />
    <div className="absolute top-1/2 -right-20 w-96 h-96 rounded-full bg-purple-600/12 blur-3xl" />
    <div className="absolute bottom-10 left-1/3 w-80 h-80 rounded-full bg-indigo-400/10 blur-3xl" />

    <svg
      className="absolute inset-0 w-full h-full text-indigo-500/15"
      xmlns="http://www.w3.org/2000/svg"
      fill="none"
      aria-hidden="true"
    >
      <defs>
        {/* Diamond Lattice Pattern */}
        <pattern id="luxury-diamonds" width="40" height="40" patternUnits="userSpaceOnUse">
          <polygon points="20,0 40,20 20,40 0,20" fill="none" stroke="currentColor" strokeWidth="0.75" opacity="0.4" />
        </pattern>
      </defs>

      <rect width="100%" height="100%" fill="url(#luxury-diamonds)" />

      {/* Radial Ray Burst from Right */}
      <g transform="translate(1100, 240)" stroke="#6366f1" strokeWidth="1" opacity="0.25">
        {[0, 15, 30, 45, 60, 75, 90, 105, 120, 135, 150, 165, 180, 195, 210, 225, 240, 255, 270, 285, 300, 315, 330, 345].map(
          (angle) => (
            <line key={angle} x1="0" y1="0" x2="380" y2="0" transform={`rotate(${angle})`} strokeDasharray="5 5" />
          )
        )}
        <circle cx="0" cy="0" r="50" strokeWidth="2" />
        <circle cx="0" cy="0" r="85" strokeWidth="1.5" strokeDasharray="3 3" />
      </g>

      {/* Heraldic Shield / Crest Outline (Left Side) */}
      <g transform="translate(120, 220)" stroke="#6366f1" strokeWidth="1.8" opacity="0.25">
        <path d="M 0,0 L 80,0 C 80,60 50,110 40,125 C 30,110 0,60 0,0 Z" />
        <path d="M 12,12 L 68,12 C 68,55 45,95 40,105 C 35,95 12,55 12,12 Z" strokeDasharray="2 2" />
        {/* Little Crown inside */}
        <polygon points="25,45 32,32 40,42 48,32 55,45" fill="none" />
      </g>
    </svg>
  </div>
);

export const CoachBgPattern = () => (
  <div className="absolute inset-0 pointer-events-none overflow-hidden select-none z-0">
    <div className="absolute -top-32 right-1/4 w-[32rem] h-[32rem] rounded-full bg-sky-500/15 blur-3xl" />
    <div className="absolute top-1/2 -left-20 w-96 h-96 rounded-full bg-blue-600/10 blur-3xl" />
    <div className="absolute bottom-10 right-10 w-80 h-80 rounded-full bg-cyan-400/10 blur-3xl" />

    <svg
      className="absolute inset-0 w-full h-full text-sky-500/15"
      xmlns="http://www.w3.org/2000/svg"
      fill="none"
      aria-hidden="true"
    >
      <defs>
        <pattern id="coach-grid" width="44" height="44" patternUnits="userSpaceOnUse">
          <circle cx="22" cy="22" r="1.2" fill="currentColor" opacity="0.3" />
        </pattern>
        <linearGradient id="speedline-grad" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#0284c7" stopOpacity="0.05" />
          <stop offset="50%" stopColor="#0284c7" stopOpacity="0.4" />
          <stop offset="100%" stopColor="#0284c7" stopOpacity="0.05" />
        </linearGradient>
      </defs>

      <rect width="100%" height="100%" fill="url(#coach-grid)" />

      {/* Sweeping Highway Arcs */}
      <path
        d="M -100,500 C 400,450 800,280 1600,260"
        stroke="#0284c7"
        strokeWidth="4"
        opacity="0.25"
      />
      <path
        d="M -100,530 C 400,480 800,310 1600,290"
        stroke="#0284c7"
        strokeWidth="2"
        strokeDasharray="16 12"
        opacity="0.3"
      />
      <path
        d="M -100,560 C 400,510 800,340 1600,320"
        stroke="#0284c7"
        strokeWidth="3"
        opacity="0.2"
      />

      {/* Parallel Speed Lines (Motion effect) */}
      <g transform="translate(100, 180)" stroke="url(#speedline-grad)" strokeWidth="3">
        <line x1="0" y1="0" x2="600" y2="0" strokeDasharray="40 20 80 30" />
        <line x1="80" y1="25" x2="750" y2="25" strokeDasharray="60 30 120 40" />
        <line x1="40" y1="50" x2="550" y2="50" strokeDasharray="30 15 90 20" />
      </g>
    </svg>
  </div>
);

export const ServiceBgPattern = ({ type }) => {
  switch (type) {
    case 'airport':
      return <AirportBgPattern />;
    case 'outstation':
      return <OutstationBgPattern />;
    case 'hourly':
      return <HourlyBgPattern />;
    case 'corporate':
      return <CorporateBgPattern />;
    case 'van':
      return <VanBgPattern />;
    case 'wedding':
      return <WeddingBgPattern />;
    case 'luxury':
      return <LuxuryBgPattern />;
    case 'coach':
      return <CoachBgPattern />;
    default:
      return <AirportBgPattern />;
  }
};

export default ServiceBgPattern;
