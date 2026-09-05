import React from 'react';

/**
 * High-quality delicate line-art watermarks matching the reference screenshot design.
 * Rendered with subtle stroke styling, category accent colors, and gentle opacity.
 */

// 1. Mountain peaks & scenic highway curves (All Routes / Outstation / Hill Stations)
export const MountainWatermark = ({ color = "currentColor", className = "" }) => (
  <svg
    viewBox="0 0 160 110"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={`pointer-events-none select-none transition-transform duration-500 ${className}`}
  >
    <path
      d="M10 100 L48 42 L72 74 L102 24 L148 100"
      stroke={color}
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M48 42 L60 58 L72 48 L86 64"
      stroke={color}
      strokeWidth="1.8"
      strokeLinecap="round"
    />
    <path
      d="M102 24 L114 44 L126 36 L138 56"
      stroke={color}
      strokeWidth="1.8"
      strokeLinecap="round"
    />
    <circle cx="128" cy="18" r="7" stroke={color} strokeWidth="1.6" strokeDasharray="2 2" />
    <path
      d="M2 104 C40 96, 75 104, 155 96"
      stroke={color}
      strokeWidth="2"
      strokeLinecap="round"
    />
    <path
      d="M30 108 C65 102, 110 106, 158 100"
      stroke={color}
      strokeWidth="1.4"
      strokeDasharray="4 3"
      strokeLinecap="round"
    />
  </svg>
);

// 2. Expressway suspension bridge & tunnel arch (Pune-Mumbai / Intercity Expressways)
export const ExpresswayBridgeWatermark = ({ color = "currentColor", className = "" }) => (
  <svg
    viewBox="0 0 160 110"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={`pointer-events-none select-none transition-transform duration-500 ${className}`}
  >
    {/* Bridge Arch / Tunnel */}
    <path
      d="M18 104 C22 40, 138 40, 142 104"
      stroke={color}
      strokeWidth="2.4"
      strokeLinecap="round"
    />
    <path
      d="M34 104 C38 56, 122 56, 126 104"
      stroke={color}
      strokeWidth="1.8"
      strokeLinecap="round"
    />
    <line x1="80" y1="20" x2="80" y2="104" stroke={color} strokeWidth="2.2" strokeLinecap="round" />
    <line x1="50" y1="62" x2="50" y2="104" stroke={color} strokeWidth="1.5" />
    <line x1="110" y1="62" x2="110" y2="104" stroke={color} strokeWidth="1.5" />
    {/* Suspension Cables */}
    <path
      d="M80 20 L24 96"
      stroke={color}
      strokeWidth="1.4"
      strokeDasharray="3 2"
    />
    <path
      d="M80 20 L136 96"
      stroke={color}
      strokeWidth="1.4"
      strokeDasharray="3 2"
    />
    <path
      d="M10 104 L150 104"
      stroke={color}
      strokeWidth="2.5"
      strokeLinecap="round"
    />
  </svg>
);

// 3. Temple Shikhara & Sacred Mandala (Shirdi, Akkalkot, Tuljapur & Pilgrimage corridors)
export const TempleWatermark = ({ color = "currentColor", className = "" }) => (
  <svg
    viewBox="0 0 150 110"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={`pointer-events-none select-none transition-transform duration-500 ${className}`}
  >
    {/* Temple Kalasha / Shikhara Pinnacle */}
    <circle cx="105" cy="18" r="4" stroke={color} strokeWidth="1.8" />
    <path
      d="M105 22 C92 35, 84 55, 80 88 L130 88 C126 55, 118 35, 105 22 Z"
      stroke={color}
      strokeWidth="2.2"
      strokeLinejoin="round"
    />
    {/* Temple Inner Sanctum Arch */}
    <path
      d="M94 88 C94 70, 116 70, 116 88"
      stroke={color}
      strokeWidth="2"
      strokeLinecap="round"
    />
    {/* Base Plinth & Pillars */}
    <rect x="74" y="88" width="62" height="16" rx="2" stroke={color} strokeWidth="2" />
    <line x1="88" y1="88" x2="88" y2="104" stroke={color} strokeWidth="1.6" />
    <line x1="122" y1="88" x2="122" y2="104" stroke={color} strokeWidth="1.6" />
    {/* Radiant Halo / Sun Aura */}
    <circle cx="105" cy="45" r="28" stroke={color} strokeWidth="1.2" strokeDasharray="3 3" />
  </svg>
);

// 4. Airport Flight Control Tower & Jet (All Airport Routes & Transfers)
export const AirportWatermark = ({ color = "currentColor", className = "" }) => (
  <svg
    viewBox="0 0 160 110"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={`pointer-events-none select-none transition-transform duration-500 ${className}`}
  >
    {/* Flight Control Tower */}
    <rect x="118" y="32" width="22" height="14" rx="2" stroke={color} strokeWidth="2" />
    <polygon points="122,22 136,22 142,32 116,32" stroke={color} strokeWidth="1.8" />
    <line x1="129" y1="8" x2="129" y2="22" stroke={color} strokeWidth="2" strokeLinecap="round" />
    <circle cx="129" cy="8" r="2.5" fill={color} />
    <path
      d="M121 46 L124 104 M137 46 L134 104"
      stroke={color}
      strokeWidth="2"
      strokeLinecap="round"
    />
    <line x1="123" y1="74" x2="135" y2="74" stroke={color} strokeWidth="1.5" />
    {/* Airplane Silhouette in Flight */}
    <g transform="translate(18, 25) rotate(-18)">
      <path
        d="M24 18 L48 18 C58 18, 68 22, 74 24 L78 28 L48 28 L30 46 L24 46 L34 28 L14 28 L8 36 L2 36 L6 25 L2 14 L8 14 L14 22 L34 22 L24 4 L30 4 L48 22 Z"
        stroke={color}
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
    </g>
    {/* Flight Vapor Trail */}
    <path
      d="M10 82 C45 78, 80 65, 110 50"
      stroke={color}
      strokeWidth="1.6"
      strokeDasharray="4 3"
      strokeLinecap="round"
    />
  </svg>
);

// 5. Tropical Palm Trees, Sun & Beach Waves (Goa / Beach Corridors)
export const BeachWatermark = ({ color = "currentColor", className = "" }) => (
  <svg
    viewBox="0 0 160 110"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={`pointer-events-none select-none transition-transform duration-500 ${className}`}
  >
    {/* Sun */}
    <circle cx="125" cy="30" r="14" stroke={color} strokeWidth="1.8" strokeDasharray="3 2" />
    {/* Palm Tree Trunk 1 */}
    <path
      d="M115 104 C112 70, 118 45, 126 38"
      stroke={color}
      strokeWidth="2.5"
      strokeLinecap="round"
    />
    {/* Palm Fronds */}
    <path
      d="M126 38 C110 24, 88 32, 85 44"
      stroke={color}
      strokeWidth="2"
      strokeLinecap="round"
    />
    <path
      d="M126 38 C135 22, 155 24, 158 35"
      stroke={color}
      strokeWidth="2"
      strokeLinecap="round"
    />
    <path
      d="M126 38 C115 38, 98 48, 102 62"
      stroke={color}
      strokeWidth="1.8"
      strokeLinecap="round"
    />
    <path
      d="M126 38 C138 40, 152 48, 146 64"
      stroke={color}
      strokeWidth="1.8"
      strokeLinecap="round"
    />
    {/* Ocean Beach Waves */}
    <path
      d="M20 98 C35 94, 50 102, 65 98 C80 94, 95 102, 110 98 C125 94, 140 102, 155 98"
      stroke={color}
      strokeWidth="2"
      strokeLinecap="round"
    />
    <path
      d="M35 106 C50 102, 65 108, 80 104 C95 100, 110 108, 130 104"
      stroke={color}
      strokeWidth="1.5"
      strokeLinecap="round"
    />
  </svg>
);

// 6. Royal Heritage Fort & Palace Gateway (Jaipur, Agra, Kolhapur Heritage Routes)
export const HeritageFortWatermark = ({ color = "currentColor", className = "" }) => (
  <svg
    viewBox="0 0 150 110"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={`pointer-events-none select-none transition-transform duration-500 ${className}`}
  >
    {/* Palace Dome */}
    <path
      d="M95 18 C90 28, 82 40, 75 48 L115 48 C108 40, 100 28, 95 18 Z"
      stroke={color}
      strokeWidth="2"
      strokeLinejoin="round"
    />
    <circle cx="95" cy="14" r="3" stroke={color} strokeWidth="1.6" />
    {/* Fort Walls & Turrets */}
    <path
      d="M62 48 L62 104 M128 48 L128 104"
      stroke={color}
      strokeWidth="2.2"
      strokeLinecap="round"
    />
    <line x1="58" y1="48" x2="132" y2="48" stroke={color} strokeWidth="2.2" />
    {/* Turret Battlements */}
    <path
      d="M60 48 L60 42 L66 42 L66 48 L72 48 L72 42 L78 42 L78 48"
      stroke={color}
      strokeWidth="1.8"
    />
    <path
      d="M112 48 L112 42 L118 42 L118 48 L124 48 L124 42 L130 42 L130 48"
      stroke={color}
      strokeWidth="1.8"
    />
    {/* Grand Palace Archway */}
    <path
      d="M82 104 L82 76 C82 66, 108 66, 108 76 L108 104"
      stroke={color}
      strokeWidth="2.2"
      strokeLinecap="round"
    />
  </svg>
);

// 7. Rolling Vineyard & Scenic Road (Nashik Wine Routes)
export const VineyardWatermark = ({ color = "currentColor", className = "" }) => (
  <svg
    viewBox="0 0 160 110"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={`pointer-events-none select-none transition-transform duration-500 ${className}`}
  >
    {/* Rolling Hills */}
    <path
      d="M10 102 C45 60, 95 75, 155 55"
      stroke={color}
      strokeWidth="2.2"
      strokeLinecap="round"
    />
    <path
      d="M35 104 C75 80, 115 90, 158 80"
      stroke={color}
      strokeWidth="1.8"
      strokeLinecap="round"
    />
    {/* Vineyard Trellis Stakes */}
    <line x1="85" y1="72" x2="85" y2="92" stroke={color} strokeWidth="1.6" />
    <line x1="105" y1="68" x2="105" y2="88" stroke={color} strokeWidth="1.6" />
    <line x1="125" y1="62" x2="125" y2="82" stroke={color} strokeWidth="1.6" />
    <path
      d="M80 80 Q105 74 130 70"
      stroke={color}
      strokeWidth="1.5"
      strokeDasharray="3 2"
    />
    {/* Wine Chalice Accent */}
    <path
      d="M136 28 C136 40, 148 40, 148 28 Z M142 40 L142 48 M138 48 L146 48"
      stroke={color}
      strokeWidth="1.8"
      strokeLinecap="round"
    />
  </svg>
);

// 8. City Skylines & Urban Flyover (Local City Cabs & Corporate)
export const CitySkylineWatermark = ({ color = "currentColor", className = "" }) => (
  <svg
    viewBox="0 0 160 110"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={`pointer-events-none select-none transition-transform duration-500 ${className}`}
  >
    {/* Skyscraper 1 */}
    <rect x="75" y="44" width="22" height="60" stroke={color} strokeWidth="2" rx="1" />
    <line x1="82" y1="52" x2="82" y2="56" stroke={color} strokeWidth="1.5" />
    <line x1="90" y1="52" x2="90" y2="56" stroke={color} strokeWidth="1.5" />
    <line x1="82" y1="64" x2="82" y2="68" stroke={color} strokeWidth="1.5" />
    <line x1="90" y1="64" x2="90" y2="68" stroke={color} strokeWidth="1.5" />
    {/* Skyscraper 2 (Tallest) */}
    <rect x="102" y="24" width="24" height="80" stroke={color} strokeWidth="2.2" rx="1" />
    <line x1="114" y1="12" x2="114" y2="24" stroke={color} strokeWidth="2" strokeLinecap="round" />
    <line x1="108" y1="34" x2="108" y2="38" stroke={color} strokeWidth="1.5" />
    <line x1="120" y1="34" x2="120" y2="38" stroke={color} strokeWidth="1.5" />
    <line x1="108" y1="46" x2="108" y2="50" stroke={color} strokeWidth="1.5" />
    <line x1="120" y1="46" x2="120" y2="50" stroke={color} strokeWidth="1.5" />
    {/* Skyscraper 3 */}
    <rect x="130" y="52" width="20" height="52" stroke={color} strokeWidth="1.8" rx="1" />
    {/* City Flyover Curve */}
    <path
      d="M10 104 C40 92, 90 92, 155 104"
      stroke={color}
      strokeWidth="2.4"
      strokeLinecap="round"
    />
  </svg>
);

// 9. Speedometer & Stopwatch Gauge (Hourly City Rental)
export const SpeedometerWatermark = ({ color = "currentColor", className = "" }) => (
  <svg
    viewBox="0 0 140 110"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={`pointer-events-none select-none transition-transform duration-500 ${className}`}
  >
    <path
      d="M24 88 A 52 52 0 1 1 116 88"
      stroke={color}
      strokeWidth="2.4"
      strokeLinecap="round"
    />
    <path
      d="M34 82 A 42 42 0 1 1 106 82"
      stroke={color}
      strokeWidth="1.4"
      strokeDasharray="4 4"
      strokeLinecap="round"
    />
    {/* Needle pointing to top speed */}
    <line x1="70" y1="62" x2="94" y2="36" stroke={color} strokeWidth="2.6" strokeLinecap="round" />
    <circle cx="70" cy="62" r="5" stroke={color} strokeWidth="2.2" fill={color} />
    {/* Ticks */}
    <line x1="70" y1="14" x2="70" y2="22" stroke={color} strokeWidth="2.2" strokeLinecap="round" />
    <line x1="36" y1="28" x2="42" y2="34" stroke={color} strokeWidth="2" strokeLinecap="round" />
    <line x1="104" y1="28" x2="98" y2="34" stroke={color} strokeWidth="2" strokeLinecap="round" />
  </svg>
);

// 10. Sleek Luxury Car Silhouette (Luxury Fleet)
export const LuxuryCarWatermark = ({ color = "currentColor", className = "" }) => (
  <svg
    viewBox="0 0 160 90"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={`pointer-events-none select-none transition-transform duration-500 ${className}`}
  >
    {/* Aerodynamic coupe profile */}
    <path
      d="M8 66 C16 66, 26 62, 34 56 C44 54, 58 38, 76 34 C94 30, 118 32, 134 46 L154 52 C157 56, 156 64, 150 66 L138 66 M108 66 L52 66 M22 66 L6 66"
      stroke={color}
      strokeWidth="2.4"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    {/* Windows */}
    <path
      d="M60 48 L76 37 C92 34, 112 36, 122 46 L124 50 L64 50 Z"
      stroke={color}
      strokeWidth="1.8"
      strokeLinejoin="round"
    />
    <line x1="88" y1="36" x2="88" y2="50" stroke={color} strokeWidth="1.5" />
    {/* Wheels */}
    <circle cx="37" cy="66" r="14" stroke={color} strokeWidth="2.4" />
    <circle cx="37" cy="66" r="6" stroke={color} strokeWidth="1.8" />
    <circle cx="123" cy="66" r="14" stroke={color} strokeWidth="2.4" />
    <circle cx="123" cy="66" r="6" stroke={color} strokeWidth="1.8" />
  </svg>
);

// 11. Dual Loop Return Ribbon (Round Trip Cab)
export const RoundTripWatermark = ({ color = "currentColor", className = "" }) => (
  <svg
    viewBox="0 0 150 100"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={`pointer-events-none select-none transition-transform duration-500 ${className}`}
  >
    <path
      d="M30 65 C15 65, 12 35, 38 35 L120 35 C138 35, 142 65, 120 65 L48 65"
      stroke={color}
      strokeWidth="2.4"
      strokeLinecap="round"
    />
    <path
      d="M112 28 L124 35 L112 42"
      stroke={color}
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M56 58 L44 65 L56 72"
      stroke={color}
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <line x1="45" y1="50" x2="105" y2="50" stroke={color} strokeWidth="1.5" strokeDasharray="4 3" />
  </svg>
);

// 12. Giant Quotation Mark Watermark (Testimonials)
export const QuoteWatermark = ({ color = "currentColor", className = "" }) => (
  <svg
    viewBox="0 0 100 80"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={`pointer-events-none select-none transition-transform duration-500 ${className}`}
  >
    <path
      d="M10 52 C10 32, 22 18, 38 12 L44 22 C32 26, 26 34, 25 44 L40 44 L40 68 L10 68 Z M60 52 C60 32, 72 18, 88 12 L94 22 C82 26, 76 34, 75 44 L90 44 L90 68 L60 68 Z"
      fill={color}
    />
  </svg>
);
