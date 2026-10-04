import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Flame, Timer } from 'lucide-react';
import { useAppContext } from '../context/AppContext';

// Honest urgency: both facts come from real records on the server.
//  - "Booked N times in the last 24 hours": a real count, shown only once it is 3 or more
//  - the offer countdown runs to the end date of a coupon the admin marked "announce on the homepage"
// With nothing real to say, the strip is not shown at all.
const pad = (n) => String(n).padStart(2, '0');

const useCountdown = (iso) => {
  const [left, setLeft] = useState(() => (iso ? new Date(iso).getTime() - Date.now() : 0));
  useEffect(() => {
    if (!iso) return undefined;
    const tick = () => setLeft(new Date(iso).getTime() - Date.now());
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, [iso]);
  return left;
};

const LiveOfferStrip = ({ className = '' }) => {
  const { axios } = useAppContext();
  const [stats, setStats] = useState(null);

  useEffect(() => {
    let alive = true;
    axios
      .get('/api/stats/public')
      .then(({ data }) => alive && data?.success && setStats(data))
      .catch(() => {});
    return () => { alive = false; };
  }, [axios]);

  const offer = stats?.offer || null;
  const left = useCountdown(offer?.expiresAt);
  const showOffer = offer && left > 0;
  const bookings = stats?.bookingsLast24h || 0;

  if (!showOffer && !bookings) return null;

  const days = Math.floor(left / 86400000);
  const hours = Math.floor((left % 86400000) / 3600000);
  const mins = Math.floor((left % 3600000) / 60000);
  const secs = Math.floor((left % 60000) / 1000);

  return (
    <div className={`bg-slate-900 text-white ${className}`} data-testid="live-offer-strip">
      <div className="max-w-7xl mx-auto px-4 sm:px-8 py-2.5 flex flex-col sm:flex-row items-center justify-center gap-x-6 gap-y-1.5 text-xs sm:text-sm font-semibold text-center">
        {bookings > 0 && (
          <span className="inline-flex items-center gap-1.5">
            <Flame size={15} className="text-orange-400 shrink-0" />
            Booked {bookings} times in the last 24 hours
          </span>
        )}
        {showOffer && (
          <span className="inline-flex flex-wrap items-center justify-center gap-x-2 gap-y-1">
            <Timer size={15} className="text-amber-300 shrink-0" />
            <span>
              Use code <Link to="/booking" className="font-extrabold text-amber-300 underline underline-offset-2">{offer.code}</Link> for {offer.percent}% off
            </span>
            <span className="font-mono tabular-nums bg-white/10 rounded-md px-2 py-0.5" aria-label="Time left on this offer">
              {days > 0 ? `${days}d ` : ''}{pad(hours)}:{pad(mins)}:{pad(secs)} left
            </span>
          </span>
        )}
      </div>
    </div>
  );
};

export default LiveOfferStrip;
