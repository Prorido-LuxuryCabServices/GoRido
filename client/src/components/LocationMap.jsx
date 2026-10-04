import React from 'react';
import { MapPin, ExternalLink } from 'lucide-react';
import { mapsEmbedUrl, mapsSearchUrl } from '../utils/mapsLinks';

// Google Maps location block for airport and city pages: the written address, an embedded map
// (no API key needed) and an "Open in Google Maps" link.

const LocationMap = ({ title, address, query, className = '' }) => (
  <div className={`rounded-2xl border border-borderColor bg-white p-5 ${className}`}>
    <h2 className="flex items-center gap-2 font-extrabold text-gray-900">
      <MapPin size={18} className="text-primary" /> {title}
    </h2>
    <p className="mt-1 text-sm text-gray-600">{address}</p>
    <div className="mt-3 overflow-hidden rounded-xl border border-slate-200 bg-slate-100 aspect-[16/10]">
      <iframe
        title={`${title} on Google Maps`}
        src={mapsEmbedUrl(query || address)}
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        className="h-full w-full border-0"
        allowFullScreen
      />
    </div>
    <a
      href={mapsSearchUrl(query || address)}
      target="_blank"
      rel="noopener noreferrer"
      className="mt-3 inline-flex items-center gap-1.5 py-1.5 text-sm font-bold text-primary hover:underline"
    >
      Open in Google Maps <ExternalLink size={14} />
    </a>
  </div>
);

export default LocationMap;
