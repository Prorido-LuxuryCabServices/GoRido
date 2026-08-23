import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';

// Common popular intercity & airport routes database with precise distances and driving hours
const popularRoutes = [
  { origin: 'Mumbai', destination: 'Pune', distance: 150, time: '2h 45m' },
  { origin: 'Mumbai', destination: 'Mumbai CSMIA T1', distance: 25, time: '45m' },
  { origin: 'Mumbai', destination: 'Mumbai CSMIA T2', distance: 28, time: '50m' },
  { origin: 'Delhi NCR', destination: 'Agra', distance: 230, time: '3h 30m' },
  { origin: 'Delhi NCR', destination: 'Jaipur', distance: 280, time: '4h 45m' },
  { origin: 'Delhi NCR', destination: 'Delhi IGI T3', distance: 22, time: '40m' },
  { origin: 'Bengaluru', destination: 'Mysore', distance: 145, time: '2h 30m' },
  { origin: 'Bengaluru', destination: 'Bengaluru KIA T1', distance: 35, time: '55m' },
  { origin: 'Hyderabad', destination: 'Hyderabad RGIA', distance: 32, time: '50m' },
  { origin: 'Chennai', destination: 'Puducherry', distance: 155, time: '3h 00m' },
  { origin: 'Ahmedabad', destination: 'Vadodara', distance: 110, time: '1h 50m' },
  { origin: 'Chandigarh', destination: 'Delhi NCR', distance: 250, time: '4h 15m' },
];

const RouteMap = ({
  pickupLocation = 'Mumbai',
  dropLocation = 'Mumbai CSMIA T1',
  distanceKm = 25,
  onDistanceChange,
  serviceType = 'airport_transfer',
}) => {
  const [activeRoute, setActiveRoute] = useState(null);
  const [mapType, setMapType] = useState('roadmap'); // roadmap | satellite

  // Check if current pickup & drop match a known route
  useEffect(() => {
    if (!pickupLocation) return;
    const match = popularRoutes.find(
      (r) =>
        r.origin.toLowerCase() === pickupLocation.toLowerCase() &&
        dropLocation &&
        r.destination.toLowerCase() === dropLocation.toLowerCase()
    );

    if (match) {
      setActiveRoute(match);
      if (onDistanceChange && distanceKm !== match.distance) {
        onDistanceChange(match.distance);
      }
    } else {
      setActiveRoute(null);
    }
  }, [pickupLocation, dropLocation]);

  const handleSelectPresetRoute = (route) => {
    if (onDistanceChange) {
      onDistanceChange(route.distance);
    }
  };

  // Google Maps Embed Query URL
  const mapQuery = dropLocation
    ? `${encodeURIComponent(pickupLocation)}+to+${encodeURIComponent(dropLocation)}`
    : `${encodeURIComponent(pickupLocation)}`;

  const googleMapsUrl = `https://www.google.com/maps/dir/?api=1&origin=${encodeURIComponent(
    pickupLocation
  )}&destination=${encodeURIComponent(dropLocation || pickupLocation)}`;

  return (
    <div className="rounded-3xl border border-borderColor bg-white overflow-hidden shadow-sm">
      {/* Map Header Toolbar */}
      <div className="p-4 bg-light/60 border-b border-borderColor flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <span className="w-3 h-3 rounded-full bg-green-500 animate-pulse" />
          <span className="text-xs font-bold uppercase tracking-wider text-gray-800">
            Google Maps Route Visualizer
          </span>
        </div>

        <div className="flex items-center gap-3 text-xs">
          <span className="bg-primary/10 text-primary font-extrabold px-3 py-1 rounded-full">
            📍 {distanceKm} KM Estimated
          </span>
          <a
            href={googleMapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-primary hover:underline font-bold inline-flex items-center gap-1"
          >
            Live GPS Map ↗
          </a>
        </div>
      </div>

      {/* Embedded Google Map Frame */}
      <div className="relative w-full h-64 sm:h-80 bg-gray-100 overflow-hidden">
        <iframe
          title="Google Maps Route visualizer"
          width="100%"
          height="100%"
          style={{ border: 0 }}
          loading="lazy"
          allowFullScreen
          referrerPolicy="no-referrer-when-downgrade"
          src={`https://maps.google.com/maps?q=${mapQuery}&t=&z=10&ie=UTF8&iwloc=&output=embed`}
        />

        {/* Floating Route Info Pill Overlay */}
        <div className="absolute top-3 left-3 bg-white/95 backdrop-blur-md px-4 py-2.5 rounded-2xl border border-borderColor shadow-lg flex items-center gap-3 text-xs max-w-xs sm:max-w-md">
          <div className="flex flex-col">
            <div className="flex items-center gap-1.5 font-bold text-gray-900">
              <span className="w-2 h-2 rounded-full bg-blue-600 shrink-0" />
              <span className="truncate">{pickupLocation}</span>
              {dropLocation && (
                <>
                  <span className="text-gray-400">➔</span>
                  <span className="w-2 h-2 rounded-full bg-red-600 shrink-0" />
                  <span className="truncate">{dropLocation}</span>
                </>
              )}
            </div>
            {activeRoute ? (
              <span className="text-[11px] text-gray-500 mt-0.5">
                Exact Highway Route: <strong>{activeRoute.distance} KM</strong> (~{activeRoute.time})
              </span>
            ) : (
              <span className="text-[11px] text-gray-500 mt-0.5">
                Approx. Distance: <strong>{distanceKm} KM</strong>
              </span>
            )}
          </div>
        </div>
      </div>

      {/* Popular Intercity Fast Routes Quick Selector */}
      {(serviceType === 'outstation_oneway' || serviceType === 'outstation_roundtrip') && (
        <div className="p-4 bg-white border-t border-borderColor/60">
          <span className="text-[11px] font-bold text-gray-400 uppercase tracking-wider block mb-2">
            Popular Intercity Corridors (Auto-Calculate Distance):
          </span>
          <div className="flex flex-wrap gap-2">
            {popularRoutes.slice(0, 6).map((route, i) => {
              const isCurrent =
                pickupLocation.toLowerCase() === route.origin.toLowerCase() &&
                dropLocation.toLowerCase() === route.destination.toLowerCase();

              return (
                <button
                  key={i}
                  type="button"
                  onClick={() => handleSelectPresetRoute(route)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition cursor-pointer border ${
                    isCurrent
                      ? 'bg-primary text-white border-primary shadow-xs'
                      : 'bg-light hover:bg-gray-200 text-gray-700 border-borderColor/80'
                  }`}
                >
                  {route.origin} ➔ {route.destination} ({route.distance} KM)
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
};

export default RouteMap;
