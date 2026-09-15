import React from 'react';

/**
 * ContextualBgPatterns
 * Bespoke, high-aesthetic SVG vector background patterns tailored to the specific
 * domain context of each page or section across GoRido.
 * All patterns are strictly non-intrusive:
 * - pointer-events-none, select-none, z-0
 * - aria-hidden="true"
 * - Subtle opacity (0.04 - 0.16) ensuring zero text collision or readability degradation
 * - Pure vector SVG for zero network bandwidth overhead and razor-sharp rendering on all displays
 */

// 1. ABOUT US PAGE: National Highway Corridor & Fleet Infrastructure Telematics
export const AboutPagePattern = () => (
  <div className="absolute inset-0 pointer-events-none select-none z-0 overflow-hidden" aria-hidden="true">
    {/* Ambient illumination */}
    <div className="absolute top-10 left-1/4 w-[42rem] h-[42rem] bg-blue-500/8 rounded-full blur-3xl pointer-events-none" />
    <div className="absolute bottom-10 right-10 w-[36rem] h-[36rem] bg-indigo-500/6 rounded-full blur-3xl pointer-events-none" />

    <svg className="absolute inset-0 w-full h-full text-[#1D61F2]" xmlns="http://www.w3.org/2000/svg" fill="none">
      <defs>
        <pattern id="about-route-matrix" width="48" height="48" patternUnits="userSpaceOnUse">
          <circle cx="2" cy="2" r="1" fill="currentColor" opacity="0.14" />
          <path d="M 48 0 L 0 0 0 48" stroke="currentColor" strokeWidth="0.4" opacity="0.08" />
        </pattern>
        <linearGradient id="about-corridor-grad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#1D61F2" stopOpacity="0.22" />
          <stop offset="50%" stopColor="#3b82f6" stopOpacity="0.12" />
          <stop offset="100%" stopColor="#6366f1" stopOpacity="0.03" />
        </linearGradient>
      </defs>

      <rect width="100%" height="100%" fill="url(#about-route-matrix)" />

      {/* Sweeping Interstate Highway Arcs */}
      <path
        d="M -100,160 C 240,60 520,380 980,180 C 1280,50 1520,280 1800,120"
        stroke="url(#about-corridor-grad)"
        strokeWidth="2.5"
        strokeDasharray="8 6"
      />
      <path
        d="M -60,260 C 300,180 620,490 1080,310 C 1360,190 1620,390 1900,240"
        stroke="url(#about-corridor-grad)"
        strokeWidth="1.6"
        strokeDasharray="4 8"
        opacity="0.75"
      />

      {/* Highway Corridor Node 1 (Top Left) */}
      <g transform="translate(180, 110)" opacity="0.4">
        <circle cx="0" cy="0" r="16" stroke="currentColor" strokeWidth="1" strokeDasharray="3 3" />
        <circle cx="0" cy="0" r="6" fill="currentColor" fillOpacity="0.3" />
        <text x="24" y="4" fill="currentColor" fontSize="10" fontWeight="bold" letterSpacing="0.08em">CORRIDOR-01 • 150+ CITIES</text>
      </g>

      {/* Highway Corridor Node 2 (Center Right) */}
      <g transform="translate(1120, 240)" opacity="0.35">
        <circle cx="0" cy="0" r="22" stroke="currentColor" strokeWidth="1.2" strokeDasharray="4 4" />
        <circle cx="0" cy="0" r="7" fill="currentColor" fillOpacity="0.25" />
        <text x="32" y="4" fill="currentColor" fontSize="10" fontWeight="bold" letterSpacing="0.08em">PAN-INDIA DISPATCH</text>
      </g>

      {/* Telemetry crosshairs */}
      <path d="M 80 440 L 96 440 M 88 432 L 88 448" stroke="currentColor" strokeWidth="1.5" opacity="0.25" />
      <path d="M 740 80 L 756 80 M 748 72 L 748 88" stroke="currentColor" strokeWidth="1.5" opacity="0.2" />
      <path d="M 1340 520 L 1356 520 M 1348 512 L 1348 528" stroke="currentColor" strokeWidth="1.5" opacity="0.22" />
    </svg>
  </div>
);

// 2. BLOG & TRAVEL INSIGHTS: Topographic Elevation Contours & Compass Waypoint Lines
export const BlogEditorialPattern = () => (
  <div className="absolute inset-0 pointer-events-none select-none z-0 overflow-hidden" aria-hidden="true">
    <div className="absolute -top-16 -left-16 w-96 h-96 bg-blue-500/8 rounded-full blur-3xl" />
    <div className="absolute top-1/2 -right-20 w-[34rem] h-[34rem] bg-sky-400/8 rounded-full blur-3xl" />

    <svg className="absolute inset-0 w-full h-full text-[#1D61F2]" xmlns="http://www.w3.org/2000/svg" fill="none">
      <defs>
        <pattern id="blog-isometric-grid" width="40" height="40" patternUnits="userSpaceOnUse">
          <circle cx="20" cy="20" r="0.9" fill="currentColor" opacity="0.14" />
        </pattern>
        <linearGradient id="topo-curve-grad" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#1D61F2" stopOpacity="0.18" />
          <stop offset="60%" stopColor="#0284c7" stopOpacity="0.1" />
          <stop offset="100%" stopColor="#0ea5e9" stopOpacity="0.02" />
        </linearGradient>
      </defs>

      <rect width="100%" height="100%" fill="url(#blog-isometric-grid)" />

      {/* Topographic Elevation Isobar Curves */}
      <path
        d="M -80,120 C 220,180 440,30 760,110 C 1080,190 1340,50 1700,140"
        stroke="url(#topo-curve-grad)"
        strokeWidth="1.8"
      />
      <path
        d="M -80,180 C 240,240 470,90 790,170 C 1110,250 1370,110 1700,200"
        stroke="url(#topo-curve-grad)"
        strokeWidth="1.2"
        strokeDasharray="6 6"
        opacity="0.8"
      />
      <path
        d="M -80,240 C 260,300 500,150 820,230 C 1140,310 1400,170 1700,260"
        stroke="url(#topo-curve-grad)"
        strokeWidth="1"
        opacity="0.6"
      />

      {/* Compass Rose Navigation Marks (Top Right) */}
      <g transform="translate(1180, 85)" stroke="currentColor" opacity="0.32">
        <circle cx="30" cy="30" r="26" strokeWidth="0.8" strokeDasharray="2 3" />
        <circle cx="30" cy="30" r="14" strokeWidth="1" />
        <line x1="30" y1="0" x2="30" y2="60" strokeWidth="1.2" />
        <line x1="0" y1="30" x2="60" y2="30" strokeWidth="1.2" />
        <text x="30" y="-6" fill="currentColor" textAnchor="middle" fontSize="9" fontWeight="bold" stroke="none">N</text>
        <text x="70" y="33" fill="currentColor" textAnchor="middle" fontSize="8" fontWeight="bold" stroke="none">E 77°</text>
      </g>

      {/* Waypoint Markers */}
      <g transform="translate(340, 260)" fill="currentColor" opacity="0.35">
        <circle cx="0" cy="0" r="3.5" />
        <text x="10" y="3.5" fontSize="9" fontWeight="bold" letterSpacing="0.05em">WAYPOINT • SCENIC ROUTE</text>
      </g>
    </svg>
  </div>
);

// 3. BUSINESS ENQUIRY PAGE: Enterprise Mobility Circuit & Fleet Telematics
export const CorporateFleetPattern = () => (
  <div className="absolute inset-0 pointer-events-none select-none z-0 overflow-hidden" aria-hidden="true">
    <div className="absolute -top-24 right-10 w-[44rem] h-[44rem] bg-blue-600/8 rounded-full blur-3xl pointer-events-none" />
    <div className="absolute top-1/2 -left-20 w-[38rem] h-[38rem] bg-indigo-500/7 rounded-full blur-3xl pointer-events-none" />
    <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-cyan-500/6 rounded-full blur-3xl pointer-events-none" />

    <svg className="absolute inset-0 w-full h-full text-blue-600" xmlns="http://www.w3.org/2000/svg" fill="none">
      <defs>
        <pattern id="corp-circuit-grid" width="44" height="44" patternUnits="userSpaceOnUse">
          <path d="M 44 0 L 0 0 0 44" fill="none" stroke="currentColor" strokeWidth="0.5" opacity="0.12" />
          <circle cx="0" cy="0" r="1.5" fill="currentColor" opacity="0.22" />
        </pattern>
        <linearGradient id="corp-trace-grad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#2563eb" stopOpacity="0.25" />
          <stop offset="100%" stopColor="#4f46e5" stopOpacity="0.04" />
        </linearGradient>
      </defs>

      <rect width="100%" height="100%" fill="url(#corp-circuit-grid)" />

      {/* PCB / Enterprise Telematics Trace Lines */}
      <path
        d="M 60,180 L 220,180 L 300,260 L 580,260 L 640,320 L 920,320 L 980,260 L 1400,260"
        stroke="url(#corp-trace-grad)"
        strokeWidth="2"
        strokeDasharray="10 6"
      />
      <path
        d="M 120,440 L 340,440 L 420,360 L 760,360 L 820,420 L 1240,420"
        stroke="url(#corp-trace-grad)"
        strokeWidth="1.5"
        strokeDasharray="8 8"
        opacity="0.7"
      />

      {/* Circuit Nodes with Pulsing Ring Accents */}
      <g transform="translate(300, 260)" stroke="currentColor" opacity="0.4">
        <circle cx="0" cy="0" r="12" strokeWidth="1" strokeDasharray="2 3" />
        <circle cx="0" cy="0" r="4" fill="currentColor" />
        <text x="18" y="4" fill="currentColor" stroke="none" fontSize="9" fontWeight="bold" letterSpacing="0.06em">FLEET DISPATCH HUB</text>
      </g>

      <g transform="translate(980, 260)" stroke="currentColor" opacity="0.35">
        <circle cx="0" cy="0" r="10" strokeWidth="1" />
        <circle cx="0" cy="0" r="3" fill="currentColor" />
        <text x="16" y="4" fill="currentColor" stroke="none" fontSize="9" fontWeight="bold" letterSpacing="0.06em">CXO TELEMATICS</text>
      </g>

      {/* Enterprise SLA Tag Motif */}
      <g transform="translate(100, 320)" opacity="0.3">
        <rect x="0" y="0" width="130" height="24" rx="12" stroke="currentColor" strokeWidth="1" fill="currentColor" fillOpacity="0.04" />
        <text x="65" y="16" fill="currentColor" textAnchor="middle" fontSize="9" fontWeight="bold" letterSpacing="0.05em">GST COMPLIANT B2B</text>
      </g>
    </svg>
  </div>
);

// 4. CAR DETAILS PAGE: Automotive Chassis Blueprint & Precision Aerodynamic Contours
export const CarDetailsPattern = () => (
  <div className="absolute inset-0 pointer-events-none select-none z-0 overflow-hidden" aria-hidden="true">
    <div className="absolute top-1/4 left-1/3 w-[500px] h-[500px] bg-blue-500/6 blur-3xl rounded-full pointer-events-none" />
    <div className="absolute bottom-10 right-10 w-[380px] h-[380px] bg-sky-400/5 blur-3xl rounded-full pointer-events-none" />

    <svg className="absolute inset-0 w-full h-full text-[#1D61F2]" xmlns="http://www.w3.org/2000/svg" fill="none">
      <defs>
        <pattern id="chassis-spec-grid" width="36" height="36" patternUnits="userSpaceOnUse">
          <circle cx="18" cy="18" r="0.8" fill="currentColor" opacity="0.12" />
        </pattern>
        <linearGradient id="chassis-aero-grad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#1D61F2" stopOpacity="0.22" />
          <stop offset="70%" stopColor="#0284c7" stopOpacity="0.08" />
          <stop offset="100%" stopColor="#0ea5e9" stopOpacity="0.02" />
        </linearGradient>
      </defs>

      <rect width="100%" height="100%" fill="url(#chassis-spec-grid)" />

      {/* Aerodynamic Wind-Tunnel Streamline Arcs */}
      <path
        d="M -40,160 C 220,110 540,240 880,180 C 1220,120 1480,260 1780,190"
        stroke="url(#chassis-aero-grad)"
        strokeWidth="2"
        strokeDasharray="8 6"
      />
      <path
        d="M -40,220 C 240,170 560,300 910,230 C 1250,170 1500,310 1800,240"
        stroke="url(#chassis-aero-grad)"
        strokeWidth="1.4"
        strokeDasharray="5 7"
        opacity="0.75"
      />

      {/* Blueprint Wheelbase Dimension Ticks (Top Right) */}
      <g transform="translate(1080, 110)" stroke="currentColor" opacity="0.32">
        <line x1="0" y1="0" x2="220" y2="0" strokeWidth="1.2" />
        <line x1="0" y1="-8" x2="0" y2="8" strokeWidth="1.5" />
        <line x1="220" y1="-8" x2="220" y2="8" strokeWidth="1.5" />
        <text x="110" y="-10" fill="currentColor" stroke="none" textAnchor="middle" fontSize="9" fontWeight="bold" letterSpacing="0.08em">SPECIFICATION AUDIT: PASS</text>
      </g>

      {/* Chassis Telemetry Gauge Caliper */}
      <g transform="translate(120, 360)" stroke="currentColor" opacity="0.28">
        <circle cx="30" cy="30" r="28" strokeWidth="1" strokeDasharray="3 3" />
        <circle cx="30" cy="30" r="18" strokeWidth="1" />
        <line x1="30" y1="12" x2="30" y2="48" strokeWidth="1.2" />
        <line x1="12" y1="30" x2="48" y2="30" strokeWidth="1.2" />
        <text x="70" y="34" fill="currentColor" stroke="none" fontSize="9" fontWeight="bold" letterSpacing="0.06em">40-POINT VERIFIED</text>
      </g>
    </svg>
  </div>
);

// 5. CARS CATALOG GRID: Interstate Expressway Splines & Route Milestone Corridors
export const CarsCatalogPattern = () => (
  <div className="absolute inset-0 pointer-events-none select-none z-0 overflow-hidden" aria-hidden="true">
    <div className="absolute top-1/4 left-1/4 w-[550px] h-[550px] bg-blue-500/6 blur-3xl rounded-full pointer-events-none" />
    <div className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] bg-sky-400/5 blur-3xl rounded-full pointer-events-none" />

    <svg className="absolute inset-0 w-full h-full text-[#1D61F2]" xmlns="http://www.w3.org/2000/svg" fill="none">
      <defs>
        <pattern id="cars-route-grid" width="40" height="40" patternUnits="userSpaceOnUse">
          <circle cx="20" cy="20" r="0.8" fill="currentColor" opacity="0.12" />
        </pattern>
        <linearGradient id="cars-highway-grad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#1D61F2" stopOpacity="0.2" />
          <stop offset="50%" stopColor="#3b82f6" stopOpacity="0.12" />
          <stop offset="100%" stopColor="#6366f1" stopOpacity="0.03" />
        </linearGradient>
      </defs>

      <rect width="100%" height="100%" fill="url(#cars-route-grid)" />

      {/* Expressway Dual-Lane Curved Ribbons (Left & Right Flanks) */}
      <path
        d="M -80,280 C 180,180 320,440 480,320 C 580,240 660,290 740,210"
        stroke="url(#cars-highway-grad)"
        strokeWidth="2.2"
        strokeDasharray="8 6"
      />
      <path
        d="M -60,340 C 190,240 340,490 510,380"
        stroke="url(#cars-highway-grad)"
        strokeWidth="1.4"
        strokeDasharray="4 8"
        opacity="0.6"
      />

      <path
        d="M 1600,420 C 1420,320 1260,540 1100,420 C 980,330 890,390 820,310"
        stroke="url(#cars-highway-grad)"
        strokeWidth="2"
        strokeDasharray="8 6"
      />

      {/* Milestone Waypoint Pill */}
      <g transform="translate(80, 200)" opacity="0.32">
        <rect x="0" y="0" width="94" height="22" rx="11" stroke="currentColor" strokeWidth="1" fill="currentColor" fillOpacity="0.04" />
        <text x="47" y="15" fill="currentColor" textAnchor="middle" fontSize="9" fontWeight="bold" letterSpacing="0.06em">KM 0 • START</text>
      </g>
    </svg>
  </div>
);

// 6. FLEET SEGMENTS SHOWCASE: Luxury Automotive Diamond Guilloché Grille Mesh
export const LuxuryMeshPattern = () => (
  <div className="absolute inset-0 pointer-events-none select-none z-0 overflow-hidden" aria-hidden="true">
    {/* Soft prestige ambient illumination */}
    <div className="absolute -top-16 left-1/2 -translate-x-1/2 w-[700px] h-[360px] bg-blue-500/8 blur-3xl rounded-full pointer-events-none" />
    <div className="absolute bottom-0 right-10 w-[420px] h-[420px] bg-indigo-500/6 blur-3xl rounded-full pointer-events-none" />

    <svg className="absolute inset-0 w-full h-full text-[#1D61F2]" xmlns="http://www.w3.org/2000/svg" fill="none">
      <defs>
        {/* Diamond Lattice Weave reminiscent of Bentley / Maybach matrix grilles */}
        <pattern id="luxury-diamond-grille" width="48" height="48" patternUnits="userSpaceOnUse">
          <path
            d="M 24 0 L 48 24 L 24 48 L 0 24 Z"
            fill="none"
            stroke="currentColor"
            strokeWidth="0.6"
            opacity="0.13"
          />
          <circle cx="24" cy="24" r="1.2" fill="currentColor" opacity="0.18" />
        </pattern>
        <linearGradient id="luxury-glow-grad" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#1D61F2" stopOpacity="0.2" />
          <stop offset="50%" stopColor="#4f46e5" stopOpacity="0.1" />
          <stop offset="100%" stopColor="#0284c7" stopOpacity="0.02" />
        </linearGradient>
      </defs>

      <rect width="100%" height="100%" fill="url(#luxury-diamond-grille)" />

      {/* Prestige Guilloché Contour Waves */}
      <path
        d="M -100,80 C 300,160 700,-40 1100,90 C 1400,190 1650,40 1900,110"
        stroke="url(#luxury-glow-grad)"
        strokeWidth="1.6"
        strokeDasharray="6 6"
      />
      <path
        d="M -100,140 C 320,220 720,20 1120,150 C 1420,250 1670,100 1900,170"
        stroke="url(#luxury-glow-grad)"
        strokeWidth="1"
        opacity="0.6"
      />
    </svg>
  </div>
);

// 7. FEATURED SECTION: Velocity Streamlines & Horizon Sweep
export const FeaturedFleetPattern = () => (
  <div className="absolute inset-0 pointer-events-none select-none z-0 overflow-hidden" aria-hidden="true">
    <div className="absolute top-10 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-blue-500/6 blur-3xl rounded-full pointer-events-none" />

    <svg className="absolute inset-0 w-full h-full text-[#1D61F2]" xmlns="http://www.w3.org/2000/svg" fill="none">
      <defs>
        <pattern id="feat-dot-mesh" width="36" height="36" patternUnits="userSpaceOnUse">
          <circle cx="18" cy="18" r="0.9" fill="currentColor" opacity="0.12" />
        </pattern>
        <linearGradient id="feat-velocity-grad" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#1D61F2" stopOpacity="0.22" />
          <stop offset="70%" stopColor="#3b82f6" stopOpacity="0.08" />
          <stop offset="100%" stopColor="#0ea5e9" stopOpacity="0.01" />
        </linearGradient>
      </defs>

      <rect width="100%" height="100%" fill="url(#feat-dot-mesh)" />

      {/* High-speed velocity horizon lines */}
      <line x1="0" y1="120" x2="1920" y2="120" stroke="url(#feat-velocity-grad)" strokeWidth="1.2" strokeDasharray="16 12" />
      <line x1="0" y1="180" x2="1920" y2="180" stroke="url(#feat-velocity-grad)" strokeWidth="0.8" strokeDasharray="8 16" opacity="0.7" />

      {/* Dynamic Velocity Curve */}
      <path
        d="M -50,220 C 400,120 900,320 1500,160 C 1700,110 1850,150 1950,130"
        stroke="url(#feat-velocity-grad)"
        strokeWidth="1.8"
      />
    </svg>
  </div>
);

// 8. FAQ & HELP CENTER: Knowledge Constellation & Inquiry Node Waves
export const HelpCenterPattern = () => (
  <div className="absolute inset-0 pointer-events-none select-none z-0 overflow-hidden" aria-hidden="true">
    <div className="absolute top-1/3 left-1/4 w-[480px] h-[480px] bg-blue-500/6 blur-3xl rounded-full pointer-events-none" />
    <div className="absolute bottom-10 right-1/4 w-[400px] h-[400px] bg-amber-400/5 blur-3xl rounded-full pointer-events-none" />

    <svg className="absolute inset-0 w-full h-full text-[#1D61F2]" xmlns="http://www.w3.org/2000/svg" fill="none">
      <defs>
        <pattern id="help-node-grid" width="40" height="40" patternUnits="userSpaceOnUse">
          <circle cx="20" cy="20" r="0.9" fill="currentColor" opacity="0.12" />
        </pattern>
        <linearGradient id="help-arc-grad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#1D61F2" stopOpacity="0.2" />
          <stop offset="100%" stopColor="#f59e0b" stopOpacity="0.04" />
        </linearGradient>
      </defs>

      <rect width="100%" height="100%" fill="url(#help-node-grid)" />

      {/* Concentric Inquiry / Knowledge Waves (Top Left) */}
      <g transform="translate(140, 160)" stroke="currentColor" opacity="0.3">
        <circle cx="0" cy="0" r="50" strokeWidth="1" strokeDasharray="3 4" />
        <circle cx="0" cy="0" r="100" strokeWidth="1.2" strokeDasharray="4 6" />
        <circle cx="0" cy="0" r="160" strokeWidth="0.8" strokeDasharray="6 8" />
        <circle cx="0" cy="0" r="6" fill="currentColor" />
        <text x="14" y="4" fill="currentColor" stroke="none" fontSize="9" fontWeight="bold" letterSpacing="0.06em">HELP & POLICIES</text>
      </g>

      {/* Conversation Spark Motif (Bottom Right) */}
      <g transform="translate(1120, 360)" stroke="currentColor" opacity="0.25">
        <circle cx="0" cy="0" r="40" strokeWidth="1" strokeDasharray="3 3" />
        <circle cx="0" cy="0" r="80" strokeWidth="1.2" strokeDasharray="4 4" />
        <circle cx="0" cy="0" r="5" fill="currentColor" />
        <text x="12" y="4" fill="currentColor" stroke="none" fontSize="9" fontWeight="bold" letterSpacing="0.06em">24/7 RESOLUTION</text>
      </g>
    </svg>
  </div>
);

// 9. BOOKING & CHECKOUT: Dispatch Radar & Route Trajectory Telemetry
export const DispatchBookingPattern = ({ variant = 'default' }) => (
  <div className="absolute inset-0 pointer-events-none select-none z-0 overflow-hidden" aria-hidden="true">
    <div className="absolute top-10 left-10 w-[420px] h-[420px] bg-blue-500/6 blur-3xl rounded-full pointer-events-none" />
    <div className="absolute bottom-10 right-10 w-[380px] h-[380px] bg-emerald-500/5 blur-3xl rounded-full pointer-events-none" />

    <svg className="absolute inset-0 w-full h-full text-[#1D61F2]" xmlns="http://www.w3.org/2000/svg" fill="none">
      <defs>
        <pattern id="dispatch-matrix" width="36" height="36" patternUnits="userSpaceOnUse">
          <circle cx="18" cy="18" r="0.8" fill="currentColor" opacity="0.12" />
        </pattern>
        <linearGradient id="dispatch-route-grad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#1D61F2" stopOpacity="0.25" />
          <stop offset="100%" stopColor="#10b981" stopOpacity="0.05" />
        </linearGradient>
      </defs>

      <rect width="100%" height="100%" fill="url(#dispatch-matrix)" />

      {/* GPS Route Waypoint Spline */}
      <path
        d="M -30,120 C 180,80 340,240 580,160 C 820,80 1020,220 1280,140"
        stroke="url(#dispatch-route-grad)"
        strokeWidth="2.2"
        strokeDasharray="6 6"
      />

      {/* Dispatch Radar Sweeper (Top Right) */}
      <g transform="translate(1080, 100)" stroke="currentColor" opacity="0.32">
        <circle cx="0" cy="0" r="35" strokeWidth="1" strokeDasharray="3 3" />
        <circle cx="0" cy="0" r="75" strokeWidth="1.2" strokeDasharray="4 6" />
        <circle cx="0" cy="0" r="5" fill="currentColor" />
        <text x="14" y="4" fill="currentColor" stroke="none" fontSize="9" fontWeight="bold" letterSpacing="0.06em">
          {variant === 'confirmation' ? 'DISPATCH CONFIRMED' : 'REAL-TIME DISPATCH'}
        </text>
      </g>
    </svg>
  </div>
);

// 10. MY BOOKINGS & PROFILE: Travel Log Milestone Tracker & Loyalty Hexagon Matrix
export const TravelLogPattern = () => (
  <div className="absolute inset-0 pointer-events-none select-none z-0 overflow-hidden" aria-hidden="true">
    <div className="absolute top-1/4 left-1/4 w-[450px] h-[450px] bg-blue-500/6 blur-3xl rounded-full pointer-events-none" />
    <div className="absolute bottom-10 right-10 w-[400px] h-[400px] bg-indigo-500/5 blur-3xl rounded-full pointer-events-none" />

    <svg className="absolute inset-0 w-full h-full text-[#1D61F2]" xmlns="http://www.w3.org/2000/svg" fill="none">
      <defs>
        {/* Loyalty Hexagon Tile Pattern */}
        <pattern id="loyalty-hex-grid" width="48" height="48" patternUnits="userSpaceOnUse">
          <path
            d="M 24 0 L 48 14 L 48 34 L 24 48 L 0 34 L 0 14 Z"
            fill="none"
            stroke="currentColor"
            strokeWidth="0.5"
            opacity="0.1"
          />
          <circle cx="24" cy="24" r="1" fill="currentColor" opacity="0.15" />
        </pattern>
        <linearGradient id="travel-log-grad" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#1D61F2" stopOpacity="0.2" />
          <stop offset="100%" stopColor="#8b5cf6" stopOpacity="0.04" />
        </linearGradient>
      </defs>

      <rect width="100%" height="100%" fill="url(#loyalty-hex-grid)" />

      {/* Travel Milestone Highway Spline */}
      <path
        d="M -40,240 C 260,180 520,340 840,220 C 1140,110 1420,280 1780,180"
        stroke="url(#travel-log-grad)"
        strokeWidth="1.8"
        strokeDasharray="6 8"
      />

      {/* Loyalty Reward Node */}
      <g transform="translate(180, 180)" stroke="currentColor" opacity="0.32">
        <circle cx="0" cy="0" r="16" strokeWidth="1" strokeDasharray="3 3" />
        <circle cx="0" cy="0" r="4" fill="currentColor" />
        <text x="24" y="4" fill="currentColor" stroke="none" fontSize="9" fontWeight="bold" letterSpacing="0.06em">TRAVEL REWARDS</text>
      </g>
    </svg>
  </div>
);

// 11. REUSABLE PAGE FAQ SECTION PATTERN: Knowledge Concentric Arcs & Soft Amber/Blue Ambient Glow
// 11. REUSABLE PAGE FAQ SECTION PATTERN: Context-Aware (Services Blueprint, Cars Automotive, Booking Telematics, Airport, Home, General)
export const PageFaqPattern = ({ context = 'general' }) => {
  if (context === 'services') {
    return (
      <div className="absolute inset-0 pointer-events-none select-none z-0 overflow-hidden w-full h-full" aria-hidden="true">
        <div className="absolute top-10 left-1/4 w-[480px] h-[320px] bg-blue-500/8 blur-3xl rounded-full pointer-events-none" />
        <div className="absolute bottom-6 right-1/4 w-[360px] h-[280px] bg-sky-400/8 blur-3xl rounded-full pointer-events-none" />
        <svg className="absolute inset-0 w-full h-full" xmlns="http://www.w3.org/2000/svg" fill="none">
          <defs>
            <pattern id="faq-blueprint-grid" width="40" height="40" patternUnits="userSpaceOnUse">
              <line x1="0" y1="0" x2="0" y2="40" stroke="#93c5fd" strokeWidth="0.85" strokeDasharray="3 3" opacity="0.22" />
              <line x1="0" y1="0" x2="40" y2="0" stroke="#93c5fd" strokeWidth="0.85" strokeDasharray="3 3" opacity="0.22" />
              <path d="M -3 0 L 3 0 M 0 -3 L 0 3" stroke="#2563eb" strokeWidth="1" opacity="0.40" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#faq-blueprint-grid)" />
          {/* Subtle Services Trajectory Arc */}
          <path d="M -50 120 C 200 40, 500 200, 900 100" stroke="#3b82f6" strokeWidth="1.5" strokeDasharray="6 6" opacity="0.20" />
        </svg>
      </div>
    );
  }

  if (context === 'cars') {
    return (
      <div className="absolute inset-0 pointer-events-none select-none z-0 overflow-hidden" aria-hidden="true">
        <div className="absolute top-10 left-1/3 w-[460px] h-[300px] bg-blue-500/6 blur-3xl rounded-full pointer-events-none" />
        <div className="absolute bottom-6 right-1/4 w-[400px] h-[260px] bg-indigo-500/6 blur-3xl rounded-full pointer-events-none" />
        <svg className="absolute inset-0 w-full h-full text-blue-600" xmlns="http://www.w3.org/2000/svg" fill="none">
          <defs>
            <pattern id="faq-cars-mesh" width="38" height="38" patternUnits="userSpaceOnUse">
              <circle cx="19" cy="19" r="0.8" fill="currentColor" opacity="0.12" />
              <path d="M 38 0 L 0 0 0 38" stroke="currentColor" strokeWidth="0.4" opacity="0.06" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#faq-cars-mesh)" />
          {/* Automotive Dimension Spline */}
          <path d="M -30 180 C 250 110, 600 260, 950 160" stroke="currentColor" strokeWidth="1.8" strokeDasharray="8 6" opacity="0.15" />
          <g transform="translate(180, 80)" opacity="0.3">
            <circle cx="0" cy="0" r="14" stroke="currentColor" strokeWidth="1" strokeDasharray="3 3" />
            <circle cx="0" cy="0" r="4" fill="currentColor" />
            <text x="20" y="4" fill="currentColor" stroke="none" fontSize="8" fontWeight="bold" letterSpacing="0.06em">FLEET SPECIFICATIONS</text>
          </g>
        </svg>
      </div>
    );
  }

  if (context === 'booking') {
    return (
      <div className="absolute inset-0 pointer-events-none select-none z-0 overflow-hidden" aria-hidden="true">
        <div className="absolute top-8 left-10 w-[420px] h-[320px] bg-blue-500/6 blur-3xl rounded-full pointer-events-none" />
        <div className="absolute bottom-6 right-10 w-[380px] h-[280px] bg-emerald-500/6 blur-3xl rounded-full pointer-events-none" />
        <svg className="absolute inset-0 w-full h-full text-[#1D61F2]" xmlns="http://www.w3.org/2000/svg" fill="none">
          <defs>
            <pattern id="faq-booking-matrix" width="36" height="36" patternUnits="userSpaceOnUse">
              <circle cx="18" cy="18" r="0.8" fill="currentColor" opacity="0.12" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#faq-booking-matrix)" />
          {/* Dispatch Telemetry Curve */}
          <path d="M -20 140 C 200 90, 480 220, 850 130" stroke="currentColor" strokeWidth="1.6" strokeDasharray="6 6" opacity="0.18" />
          <circle cx="85%" cy="30%" r="70" stroke="currentColor" strokeWidth="1" strokeDasharray="4 4" opacity="0.15" />
        </svg>
      </div>
    );
  }

  if (context === 'home') {
    return (
      <div className="absolute inset-0 pointer-events-none select-none z-0 overflow-hidden" aria-hidden="true">
        <div className="absolute top-1/4 right-1/4 w-[500px] h-[350px] bg-blue-500/6 blur-3xl rounded-full pointer-events-none" />
        <div className="absolute bottom-1/4 left-1/4 w-[500px] h-[350px] bg-indigo-500/6 blur-3xl rounded-full pointer-events-none" />
        <svg className="absolute inset-0 w-full h-full text-[#1D61F2]" xmlns="http://www.w3.org/2000/svg" fill="none">
          <defs>
            <pattern id="faq-home-matrix" width="40" height="40" patternUnits="userSpaceOnUse">
              <circle cx="20" cy="20" r="0.9" fill="currentColor" opacity="0.11" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#faq-home-matrix)" />
          {/* National Corridor Horizon Splines */}
          <path d="M -40 180 C 240 100, 560 260, 920 140 C 1200 60, 1500 200, 1850 110" stroke="currentColor" strokeWidth="1.8" strokeDasharray="8 6" opacity="0.14" />
          <circle cx="10%" cy="40%" r="60" stroke="currentColor" strokeWidth="1" strokeDasharray="3 3" opacity="0.15" />
        </svg>
      </div>
    );
  }

  // General fallback pattern
  return (
    <div className="absolute inset-0 pointer-events-none select-none z-0 overflow-hidden" aria-hidden="true">
      <div className="absolute top-10 left-1/3 -translate-x-1/2 w-[480px] h-[320px] bg-blue-500/6 blur-3xl rounded-full pointer-events-none" />
      <div className="absolute bottom-6 right-1/4 w-[360px] h-[280px] bg-amber-400/5 blur-3xl rounded-full pointer-events-none" />

      <svg className="absolute inset-0 w-full h-full text-[#1D61F2]" xmlns="http://www.w3.org/2000/svg" fill="none">
        <defs>
          <pattern id="page-faq-dots" width="36" height="36" patternUnits="userSpaceOnUse">
            <circle cx="18" cy="18" r="0.85" fill="currentColor" opacity="0.12" />
          </pattern>
          <linearGradient id="page-faq-arc-grad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#1D61F2" stopOpacity="0.18" />
            <stop offset="100%" stopColor="#f59e0b" stopOpacity="0.03" />
          </linearGradient>
        </defs>

        <rect width="100%" height="100%" fill="url(#page-faq-dots)" />

        {/* Sweeping Concentric Help / FAQ Arcs */}
        <circle cx="50" cy="80" r="80" stroke="url(#page-faq-arc-grad)" strokeWidth="1" strokeDasharray="4 6" />
        <circle cx="50" cy="80" r="140" stroke="url(#page-faq-arc-grad)" strokeWidth="1.2" strokeDasharray="6 8" />

        {/* Query Ripple Wave (Bottom Right) */}
        <circle cx="880" cy="380" r="110" stroke="url(#page-faq-arc-grad)" strokeWidth="1" strokeDasharray="5 7" />
        <circle cx="880" cy="380" r="190" stroke="url(#page-faq-arc-grad)" strokeWidth="0.8" strokeDasharray="8 10" opacity="0.6" />
      </svg>
    </div>
  );
};

// 12. STATS COUNTER & TRUST METRICS PATTERN: Data Telemetry Matrix & Milestone Accents
export const StatsCounterPattern = () => (
  <div className="absolute inset-0 pointer-events-none select-none z-0 overflow-hidden" aria-hidden="true">
    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[220px] bg-blue-500/5 blur-3xl rounded-full pointer-events-none" />

    <svg className="absolute inset-0 w-full h-full text-[#1D61F2]" xmlns="http://www.w3.org/2000/svg" fill="none">
      <defs>
        <pattern id="stats-data-grid" width="40" height="40" patternUnits="userSpaceOnUse">
          <path d="M 40 0 L 0 0 0 40" fill="none" stroke="currentColor" strokeWidth="0.5" opacity="0.08" />
          <circle cx="0" cy="0" r="1" fill="currentColor" opacity="0.16" />
        </pattern>
      </defs>

      <rect width="100%" height="100%" fill="url(#stats-data-grid)" />

      {/* Horizontal Data Bus Line */}
      <line x1="0" y1="50%" x2="100%" y2="50%" stroke="currentColor" strokeWidth="1" strokeDasharray="12 8" opacity="0.12" />

      {/* Benchmark Tick Marks */}
      <path d="M 120 20 L 132 20 M 126 14 L 126 26" stroke="currentColor" strokeWidth="1.2" opacity="0.22" />
      <path d="M 880 20 L 892 20 M 886 14 L 886 26" stroke="currentColor" strokeWidth="1.2" opacity="0.22" />
    </svg>
  </div>
);

// 13. VEHICLE GUIDE & CAPACITY PATTERN: Cabin Dimension Blueprint & Seating Geometry
export const VehicleGuidePattern = () => (
  <div className="absolute inset-0 pointer-events-none select-none z-0 overflow-hidden" aria-hidden="true">
    <div className="absolute top-10 left-10 w-[460px] h-[340px] bg-blue-500/5 blur-3xl rounded-full pointer-events-none" />
    <div className="absolute bottom-10 right-10 w-[420px] h-[300px] bg-sky-400/5 blur-3xl rounded-full pointer-events-none" />

    <svg className="absolute inset-0 w-full h-full text-[#1D61F2]" xmlns="http://www.w3.org/2000/svg" fill="none">
      <defs>
        <pattern id="cabin-blueprint-grid" width="44" height="44" patternUnits="userSpaceOnUse">
          <circle cx="22" cy="22" r="0.8" fill="currentColor" opacity="0.12" />
          <path d="M 44 0 L 0 0 0 44" stroke="currentColor" strokeWidth="0.4" opacity="0.06" />
        </pattern>
        <linearGradient id="cabin-guide-grad" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#1D61F2" stopOpacity="0.18" />
          <stop offset="60%" stopColor="#0284c7" stopOpacity="0.08" />
          <stop offset="100%" stopColor="#3b82f6" stopOpacity="0.02" />
        </linearGradient>
      </defs>

      <rect width="100%" height="100%" fill="url(#cabin-blueprint-grid)" />

      {/* Dimension Line & Seating Caliper */}
      <path d="M 60 40 L 460 40" stroke="url(#cabin-guide-grad)" strokeWidth="1.2" strokeDasharray="6 4" />
      <line x1="60" y1="32" x2="60" y2="48" stroke="currentColor" strokeWidth="1.5" opacity="0.3" />
      <line x1="460" y1="32" x2="460" y2="48" stroke="currentColor" strokeWidth="1.5" opacity="0.3" />

      {/* Wheelbase Dimension Stamp */}
      <g transform="translate(180, 36)" opacity="0.35">
        <rect x="0" y="-12" width="160" height="24" rx="12" fill="currentColor" fillOpacity="0.05" stroke="currentColor" strokeWidth="0.8" />
        <text x="80" y="4" fill="currentColor" textAnchor="middle" fontSize="9" fontWeight="bold" letterSpacing="0.08em">CABIN CAPACITY AUDIT</text>
      </g>
    </svg>
  </div>
);

// 14. SIMILAR VEHICLES PATTERN: Showroom Horizon & Dynamic Speed Arcs
export const SimilarCarsPattern = () => (
  <div className="absolute inset-0 pointer-events-none select-none z-0 overflow-hidden" aria-hidden="true">
    <div className="absolute top-0 right-1/4 w-[420px] h-[260px] bg-blue-500/5 blur-3xl rounded-full pointer-events-none" />

    <svg className="absolute inset-0 w-full h-full text-[#1D61F2]" xmlns="http://www.w3.org/2000/svg" fill="none">
      <defs>
        <pattern id="similar-dots" width="36" height="36" patternUnits="userSpaceOnUse">
          <circle cx="18" cy="18" r="0.8" fill="currentColor" opacity="0.1" />
        </pattern>
      </defs>

      <rect width="100%" height="100%" fill="url(#similar-dots)" />

      {/* Velocity Horizon Arcs */}
      <path
        d="M -20 80 C 300 40, 700 120, 1200 60"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeDasharray="8 6"
        opacity="0.15"
      />
    </svg>
  </div>
);

// 15. PHILOSOPHY & TRUST PATTERN: Trust Compass & Engineering Matrix (About.jsx)
export const PhilosophyPattern = () => (
  <div className="absolute inset-0 pointer-events-none select-none z-0 overflow-hidden" aria-hidden="true">
    <div className="absolute top-1/4 -left-10 w-[420px] h-[420px] bg-blue-500/6 blur-3xl rounded-full pointer-events-none" />
    <div className="absolute bottom-1/4 -right-10 w-[400px] h-[400px] bg-indigo-500/5 blur-3xl rounded-full pointer-events-none" />

    <svg className="absolute inset-0 w-full h-full text-[#1D61F2]" xmlns="http://www.w3.org/2000/svg" fill="none">
      <defs>
        <pattern id="phil-grid" width="44" height="44" patternUnits="userSpaceOnUse">
          <circle cx="22" cy="22" r="0.8" fill="currentColor" opacity="0.12" />
        </pattern>
        <linearGradient id="phil-wave-grad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#1D61F2" stopOpacity="0.2" />
          <stop offset="100%" stopColor="#4f46e5" stopOpacity="0.03" />
        </linearGradient>
      </defs>

      <rect width="100%" height="100%" fill="url(#phil-grid)" />

      {/* Trust Shield & Compass Geometric Curve */}
      <path
        d="M -40 140 C 240 80, 560 220, 920 120 C 1240 40, 1540 180, 1800 100"
        stroke="url(#phil-wave-grad)"
        strokeWidth="2"
        strokeDasharray="6 6"
      />

      {/* Foundation Node */}
      <g transform="translate(180, 90)" opacity="0.32">
        <circle cx="0" cy="0" r="18" stroke="currentColor" strokeWidth="1" strokeDasharray="3 3" />
        <circle cx="0" cy="0" r="5" fill="currentColor" />
        <text x="26" y="4" fill="currentColor" fontSize="9" fontWeight="bold" letterSpacing="0.08em">TRUST & INTEGRITY</text>
      </g>
    </svg>
  </div>
);

// 16. PILLARS OF GORIDO PATTERN: Foundation Architectural Grid & Milestone Pathway (About.jsx)
export const PillarsPattern = () => (
  <div className="absolute inset-0 pointer-events-none select-none z-0 overflow-hidden" aria-hidden="true">
    <div className="absolute -left-20 top-1/3 w-[500px] h-[500px] rounded-full border border-blue-200/35 pointer-events-none" />
    <div className="absolute -right-20 top-1/2 w-[500px] h-[500px] rounded-full border border-indigo-200/30 pointer-events-none" />
    <div className="absolute top-1/3 left-1/3 w-80 h-80 bg-blue-400/[0.04] blur-3xl rounded-full pointer-events-none" />

    <svg className="absolute inset-0 w-full h-full text-[#1D61F2]" xmlns="http://www.w3.org/2000/svg" fill="none">
      <defs>
        <pattern id="pillar-dots" width="40" height="40" patternUnits="userSpaceOnUse">
          <circle cx="20" cy="20" r="0.9" fill="currentColor" opacity="0.12" />
        </pattern>
      </defs>

      <rect width="100%" height="100%" fill="url(#pillar-dots)" />

      {/* Sweeping Architectural Foundations Ribbon */}
      <path
        d="M -40 220 C 320 140, 680 310, 1080 180 C 1380 90, 1620 240, 1920 160"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeDasharray="8 6"
        opacity="0.14"
      />
    </svg>
  </div>
);

// 17. HOTLINE CARD PATTERN: Deep Navy Enterprise Telematics Circuit (BusinessEnquiry.jsx)
export const HotlineCardPattern = () => (
  <div className="absolute inset-0 pointer-events-none select-none z-0 overflow-hidden" aria-hidden="true">
    <div className="absolute top-0 right-0 w-56 h-56 bg-blue-500/15 rounded-full blur-2xl pointer-events-none" />

    <svg className="absolute inset-0 w-full h-full text-blue-400" xmlns="http://www.w3.org/2000/svg" fill="none">
      <defs>
        <pattern id="hotline-circuit" width="32" height="32" patternUnits="userSpaceOnUse">
          <path d="M 32 0 L 0 0 0 32" stroke="currentColor" strokeWidth="0.5" opacity="0.08" />
          <circle cx="0" cy="0" r="1.2" fill="currentColor" opacity="0.18" />
        </pattern>
      </defs>

      <rect width="100%" height="100%" fill="url(#hotline-circuit)" />

      {/* PCB Circuit Line */}
      <path
        d="M 20 60 L 90 60 L 120 90 L 220 90"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeDasharray="4 4"
        opacity="0.25"
      />
    </svg>
  </div>
);

// 18. CORPORATE FAQ PATTERN: B2B SLA Logistics & Telematics Grid (BusinessEnquiry.jsx)
export const CorporateFaqPattern = () => (
  <div className="absolute inset-0 pointer-events-none select-none z-0 overflow-hidden" aria-hidden="true">
    <div className="absolute top-1/3 left-1/3 w-[460px] h-[300px] bg-blue-600/5 blur-3xl rounded-full pointer-events-none" />

    <svg className="absolute inset-0 w-full h-full text-blue-600" xmlns="http://www.w3.org/2000/svg" fill="none">
      <defs>
        <pattern id="corp-faq-grid" width="36" height="36" patternUnits="userSpaceOnUse">
          <circle cx="18" cy="18" r="0.8" fill="currentColor" opacity="0.1" />
        </pattern>
      </defs>

      <rect width="100%" height="100%" fill="url(#corp-faq-grid)" />

      {/* Enterprise SLA Wave */}
      <path
        d="M -30 100 C 260 50, 580 160, 940 90 C 1200 40, 1450 120, 1700 80"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeDasharray="6 6"
        opacity="0.12"
      />
    </svg>
  </div>
);

// 19. FAQ GROUPS GRID PATTERN: Knowledge Constellation & Query Waves (Faq.jsx)
export const FaqGroupsPattern = () => (
  <div className="absolute inset-0 pointer-events-none select-none z-0 overflow-hidden" aria-hidden="true">
    <div className="absolute top-1/4 left-10 w-[500px] h-[400px] bg-blue-500/5 blur-3xl rounded-full pointer-events-none" />
    <div className="absolute bottom-1/4 right-10 w-[450px] h-[350px] bg-indigo-500/5 blur-3xl rounded-full pointer-events-none" />

    <svg className="absolute inset-0 w-full h-full text-[#1D61F2]" xmlns="http://www.w3.org/2000/svg" fill="none">
      <defs>
        <pattern id="faq-groups-dots" width="44" height="44" patternUnits="userSpaceOnUse">
          <circle cx="22" cy="22" r="0.85" fill="currentColor" opacity="0.1" />
        </pattern>
      </defs>

      <rect width="100%" height="100%" fill="url(#faq-groups-dots)" />

      {/* Knowledge Constellation Spline */}
      <path
        d="M -40 260 C 280 180, 560 360, 900 240 C 1220 130, 1480 300, 1800 210"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeDasharray="8 6"
        opacity="0.12"
      />
    </svg>
  </div>
);

// 20. SUPPORT CTA BANNER PATTERN: Concierge Communications Wave (Faq.jsx)
export const SupportCtaPattern = () => (
  <div className="absolute inset-0 pointer-events-none select-none z-0 overflow-hidden" aria-hidden="true">
    <div className="absolute top-0 right-0 w-72 h-72 bg-blue-500/10 rounded-full blur-2xl pointer-events-none" />

    <svg className="absolute inset-0 w-full h-full text-blue-600" xmlns="http://www.w3.org/2000/svg" fill="none">
      <defs>
        <pattern id="support-cta-dots" width="28" height="28" patternUnits="userSpaceOnUse">
          <circle cx="14" cy="14" r="0.8" fill="currentColor" opacity="0.12" />
        </pattern>
      </defs>

      <rect width="100%" height="100%" fill="url(#support-cta-dots)" />

      {/* Headset Communication Signal Arc */}
      <circle cx="80%" cy="50%" r="90" stroke="currentColor" strokeWidth="1" strokeDasharray="4 4" opacity="0.18" />
      <circle cx="80%" cy="50%" r="150" stroke="currentColor" strokeWidth="1.2" strokeDasharray="6 6" opacity="0.12" />
    </svg>
  </div>
);

// 21. ROAD TRIP CTA PATTERN: Scenic Highway Horizon & Waypoint Route Arcs (Blog.jsx)
export const RoadTripCtaPattern = () => (
  <div className="absolute inset-0 pointer-events-none select-none z-0 overflow-hidden" aria-hidden="true">
    <div className="absolute top-0 right-0 w-80 h-80 bg-blue-500/10 blur-3xl rounded-full pointer-events-none" />

    <svg className="absolute inset-0 w-full h-full text-[#1D61F2]" xmlns="http://www.w3.org/2000/svg" fill="none">
      <defs>
        <pattern id="roadtrip-dots" width="30" height="30" patternUnits="userSpaceOnUse">
          <circle cx="15" cy="15" r="0.8" fill="currentColor" opacity="0.1" />
        </pattern>
      </defs>

      <rect width="100%" height="100%" fill="url(#roadtrip-dots)" />

      {/* Highway Horizon Curve */}
      <path
        d="M 0 80 C 220 30, 480 120, 800 60"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeDasharray="6 6"
        opacity="0.2"
      />
    </svg>
  </div>
);

// 22. ROUTE CORRIDOR PATTERN: Interstate Expressway & Toll Milestone Spline (RouteLandingPage.jsx)
export const RouteCorridorPattern = () => (
  <div className="absolute inset-0 pointer-events-none select-none z-0 overflow-hidden" aria-hidden="true">
    <div className="absolute top-20 left-1/4 w-[500px] h-[500px] bg-blue-500/6 blur-3xl rounded-full pointer-events-none" />
    <div className="absolute bottom-20 right-1/4 w-[450px] h-[450px] bg-sky-400/5 blur-3xl rounded-full pointer-events-none" />

    <svg className="absolute inset-0 w-full h-full text-[#1D61F2]" xmlns="http://www.w3.org/2000/svg" fill="none">
      <defs>
        <pattern id="route-corridor-grid" width="40" height="40" patternUnits="userSpaceOnUse">
          <circle cx="20" cy="20" r="0.8" fill="currentColor" opacity="0.12" />
        </pattern>
        <linearGradient id="route-corridor-grad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#1D61F2" stopOpacity="0.22" />
          <stop offset="60%" stopColor="#0284c7" stopOpacity="0.1" />
          <stop offset="100%" stopColor="#0ea5e9" stopOpacity="0.02" />
        </linearGradient>
      </defs>

      <rect width="100%" height="100%" fill="url(#route-corridor-grid)" />

      {/* Interstate Expressway Spline */}
      <path
        d="M -40 180 C 260 100, 520 280, 840 160 C 1140 60, 1420 220, 1760 140"
        stroke="url(#route-corridor-grad)"
        strokeWidth="2.2"
        strokeDasharray="8 6"
      />

      {/* Toll Milestone Marker */}
      <g transform="translate(240, 120)" stroke="currentColor" opacity="0.35">
        <circle cx="0" cy="0" r="14" strokeWidth="1" strokeDasharray="3 3" />
        <circle cx="0" cy="0" r="4" fill="currentColor" />
        <text x="20" y="4" fill="currentColor" stroke="none" fontSize="9" fontWeight="bold" letterSpacing="0.06em">FASTAG TOLL CORRIDOR</text>
      </g>
    </svg>
  </div>
);

// 23. BLUEPRINT DASHED GRID PATTERN (From Reference Image 1)
// Precision sky-blue gradient base with dashed architectural grid and intersection crosshair '+' markers
export const BlueprintGridPattern = ({
  className = '',
  gridSize = 44,
  opacity = 0.22,
  withGlow = true,
  patternId = 'blueprint-dashed-grid'
}) => (
  <div className={`absolute inset-0 pointer-events-none select-none z-0 overflow-hidden w-full h-full ${className}`} aria-hidden="true">
    {/* Soft sky-blue to crisp white background gradient from img 1 */}
    <div className="absolute inset-0 w-full h-full bg-gradient-to-b from-[#EFF6FF]/85 via-[#F6FAFF]/65 to-white/95" />

    {withGlow && (
      <>
        <div className="absolute -top-24 left-1/4 w-[540px] h-[380px] bg-blue-400/10 blur-3xl rounded-full pointer-events-none" />
        <div className="absolute top-1/2 -right-20 w-[480px] h-[480px] bg-sky-300/8 blur-3xl rounded-full pointer-events-none" />
        <div className="absolute bottom-10 left-1/3 w-[420px] h-[320px] bg-indigo-300/8 blur-3xl rounded-full pointer-events-none" />
      </>
    )}

    <svg
      className="absolute inset-0 w-full h-full"
      xmlns="http://www.w3.org/2000/svg"
      fill="none"
    >
      <defs>
        <pattern
          id={patternId}
          width={gridSize}
          height={gridSize}
          patternUnits="userSpaceOnUse"
        >
          {/* Dashed vertical grid line */}
          <line
            x1="0"
            y1="0"
            x2="0"
            y2={gridSize}
            stroke="#93c5fd"
            strokeWidth="0.85"
            strokeDasharray="3 3"
            opacity={opacity}
          />
          {/* Dashed horizontal grid line */}
          <line
            x1="0"
            y1="0"
            x2={gridSize}
            y2="0"
            stroke="#93c5fd"
            strokeWidth="0.85"
            strokeDasharray="3 3"
            opacity={opacity}
          />
          {/* Intersection crosshair / plus '+' tick marks matching img 1 */}
          <path
            d="M -3 0 L 3 0 M 0 -3 L 0 3"
            stroke="#2563eb"
            strokeWidth="0.95"
            strokeLinecap="round"
            opacity={Math.min(opacity * 1.8, 0.42)}
          />
        </pattern>
      </defs>

      <rect width="100%" height="100%" fill={`url(#${patternId})`} />
    </svg>
  </div>
);

// 24. CONTACT HELPDESK PATTERN: 24/7 Hotline Signal Waves & Telematics Support Nodes (Contact.jsx)
export const ContactHelpdeskPattern = () => (
  <div className="absolute inset-0 pointer-events-none select-none z-0 overflow-hidden" aria-hidden="true">
    <div className="absolute top-10 left-1/4 w-[500px] h-[380px] bg-blue-500/8 blur-3xl rounded-full pointer-events-none" />
    <div className="absolute bottom-10 right-1/4 w-[460px] h-[340px] bg-emerald-500/6 blur-3xl rounded-full pointer-events-none" />

    <svg className="absolute inset-0 w-full h-full text-[#1D61F2]" xmlns="http://www.w3.org/2000/svg" fill="none">
      <defs>
        <pattern id="contact-support-matrix" width="40" height="40" patternUnits="userSpaceOnUse">
          <circle cx="20" cy="20" r="0.85" fill="currentColor" opacity="0.12" />
          <path d="M 40 0 L 0 0 0 40" stroke="currentColor" strokeWidth="0.4" opacity="0.06" />
        </pattern>
        <linearGradient id="contact-wave-grad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#1D61F2" stopOpacity="0.22" />
          <stop offset="60%" stopColor="#059669" stopOpacity="0.1" />
          <stop offset="100%" stopColor="#3b82f6" stopOpacity="0.02" />
        </linearGradient>
      </defs>

      <rect width="100%" height="100%" fill="url(#contact-support-matrix)" />

      {/* 24/7 Helpline Signal Frequency Wave (Left to Right) */}
      <path
        d="M -30 180 C 220 120, 480 260, 800 160 C 1120 70, 1420 220, 1800 140"
        stroke="url(#contact-wave-grad)"
        strokeWidth="2"
        strokeDasharray="6 6"
      />

      {/* Dispatch Hotline Concourse Node */}
      <g transform="translate(180, 120)" opacity="0.35">
        <circle cx="0" cy="0" r="18" stroke="currentColor" strokeWidth="1" strokeDasharray="3 3" />
        <circle cx="0" cy="0" r="5" fill="currentColor" />
        <text x="24" y="4" fill="currentColor" fontSize="9" fontWeight="bold" letterSpacing="0.08em">24/7 PRIORITY CONCIERGE</text>
      </g>

      {/* Dedicated Support Communication Arc (Top Right) */}
      <circle cx="88%" cy="20%" r="80" stroke="currentColor" strokeWidth="1" strokeDasharray="4 4" opacity="0.16" />
      <circle cx="88%" cy="20%" r="140" stroke="currentColor" strokeWidth="1.2" strokeDasharray="6 6" opacity="0.1" />
    </svg>
  </div>
);

// 25. WORKFLOW STEPS PATTERN: Sequential 4-Step Milestone Connector Spline (HowItWorks.jsx)
export const WorkflowStepsPattern = () => (
  <div className="absolute inset-0 pointer-events-none select-none z-0 overflow-hidden" aria-hidden="true">
    <div className="absolute top-1/3 left-1/3 w-[520px] h-[340px] bg-blue-500/6 blur-3xl rounded-full pointer-events-none" />
    <div className="absolute bottom-10 right-10 w-[400px] h-[300px] bg-emerald-500/6 blur-3xl rounded-full pointer-events-none" />

    <svg className="absolute inset-0 w-full h-full text-[#1D61F2]" xmlns="http://www.w3.org/2000/svg" fill="none">
      <defs>
        <pattern id="workflow-dots" width="38" height="38" patternUnits="userSpaceOnUse">
          <circle cx="19" cy="19" r="0.85" fill="currentColor" opacity="0.11" />
        </pattern>
        <linearGradient id="workflow-spline-grad" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#10b981" stopOpacity="0.25" />
          <stop offset="50%" stopColor="#1D61F2" stopOpacity="0.2" />
          <stop offset="100%" stopColor="#f59e0b" stopOpacity="0.15" />
        </linearGradient>
      </defs>

      <rect width="100%" height="100%" fill="url(#workflow-dots)" />

      {/* Sequential 4-Stage Booking Journey Spline */}
      <path
        d="M 0 160 C 350 90, 700 240, 1100 140 C 1450 60, 1750 180, 2000 120"
        stroke="url(#workflow-spline-grad)"
        strokeWidth="2.2"
        strokeDasharray="8 6"
      />

      {/* Milestone Waypoint Beacons */}
      <g transform="translate(320, 115)" opacity="0.35">
        <circle cx="0" cy="0" r="12" stroke="currentColor" strokeWidth="1" strokeDasharray="3 3" />
        <circle cx="0" cy="0" r="3.5" fill="#10b981" />
      </g>
      <g transform="translate(1100, 140)" opacity="0.35">
        <circle cx="0" cy="0" r="14" stroke="currentColor" strokeWidth="1" strokeDasharray="3 3" />
        <circle cx="0" cy="0" r="4" fill="#1D61F2" />
      </g>
    </svg>
  </div>
);

