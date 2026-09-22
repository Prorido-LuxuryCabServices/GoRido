import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Calendar as CalendarIcon, CheckCircle2, AlertCircle, X, Check } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

/**
 * Next 14 Days Availability Calendar Component
 * Matches the founder's requested UI layout (Screenshot 2: 7-col x 2-row grid with live availability status).
 *
 * @param {string} carId - MongoDB Car _id
 * @param {string} [carName] - Car model name for display
 * @param {Date|null} [selectedDate] - Currently selected pickup date
 * @param {function} [onSelectDate] - Callback when user clicks an available date (dateObj) => void
 * @param {boolean} [interactive=true] - Whether clicking available dates is enabled
 * @param {string} [className] - Additional wrapper CSS classes
 */
const AvailabilityCalendar14Days = ({
  carId,
  carName = 'Cab',
  selectedDate = null,
  onSelectDate = null,
  interactive = true,
  className = ''
}) => {
  const [bookedRanges, setBookedRanges] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState(null);

  // Fetch booked ranges from server
  useEffect(() => {
    if (!carId) return;

    let isMounted = true;
    setIsLoading(true);

    axios
      .get(`/api/bookings/booked-dates/${carId}`)
      .then(({ data }) => {
        if (isMounted && data && data.success) {
          setBookedRanges(data.bookedRanges || []);
        }
      })
      .catch((err) => {
        console.warn('Could not fetch booked ranges for car:', err);
      })
      .finally(() => {
        if (isMounted) setIsLoading(false);
      });

    return () => {
      isMounted = false;
    };
  }, [carId]);

  // Check if a specific date falls within any booked ranges
  const isDateBooked = (dateObj) => {
    const time = dateObj.getTime();
    return bookedRanges.some((range) => {
      const from = new Date(range.from).setHours(0, 0, 0, 0);
      const to = new Date(range.to).setHours(23, 59, 59, 999);
      return time >= from && time <= to;
    });
  };

  // Generate exact next 14 calendar days starting from today
  const next14Days = Array.from({ length: 14 }, (_, i) => {
    const d = new Date();
    d.setHours(0, 0, 0, 0);
    d.setDate(d.getDate() + i);
    return d;
  });

  const availableCount = next14Days.filter((d) => !isDateBooked(d)).length;

  const handleDateClick = (d, isBooked) => {
    if (isBooked) {
      setErrorMessage(
        `${carName} is already booked on ${d.toLocaleDateString('en-IN', {
          weekday: 'short',
          day: 'numeric',
          month: 'short'
        })}. Please choose another available date.`
      );
      setTimeout(() => setErrorMessage(null), 3500);
      return;
    }

    setErrorMessage(null);
    if (interactive && onSelectDate) {
      onSelectDate(d);
    }
  };

  return (
    <div className={`rounded-2xl border border-slate-200/90 bg-white p-3.5 sm:p-4 shadow-2xs ${className}`}>
      {/* Header */}
      <div className="flex items-center justify-between mb-3">
        <span className="text-xs font-bold text-slate-800 flex items-center gap-1.5">
          <CalendarIcon size={14} className="text-primary" />
          <span>Next 14 Days Availability</span>
        </span>
        <span className="text-[10px] font-semibold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-200/60">
          Live Status
        </span>
      </div>

      {/* 14-Day Grid (7 Columns x 2 Rows) */}
      <div className="grid grid-cols-7 gap-1.5 sm:gap-2">
        {next14Days.map((d, idx) => {
          const booked = isDateBooked(d);
          // Narrow single-letter day initial: T, W, T, F, S, S, M
          const dayInitial = d.toLocaleDateString('en-US', { weekday: 'narrow' });
          const dayNumber = d.getDate();

          const isSelected =
            selectedDate &&
            new Date(selectedDate).toDateString() === d.toDateString();

          return (
            <button
              key={idx}
              type="button"
              onClick={() => handleDateClick(d, booked)}
              disabled={!interactive && booked}
              title={`${d.toLocaleDateString('en-IN', {
                weekday: 'short',
                day: 'numeric',
                month: 'short'
              })}: ${booked ? 'Already Reserved' : 'Available for Booking'}`}
              className={`flex flex-col items-center justify-center py-2 px-1 rounded-xl border text-center transition-all duration-150 select-none ${
                interactive ? 'cursor-pointer' : 'cursor-default'
              } ${
                booked
                  ? 'bg-red-50/70 border-red-200 text-red-700 hover:bg-red-100/70'
                  : isSelected
                  ? 'bg-primary text-white border-primary shadow-xs ring-2 ring-primary/40'
                  : 'bg-emerald-50/70 border-emerald-200 text-emerald-800 hover:bg-emerald-100/80 hover:border-emerald-300'
              }`}
            >
              <span
                className={`text-[9px] font-semibold uppercase ${
                  isSelected ? 'text-blue-100' : booked ? 'text-red-500' : 'text-emerald-600'
                }`}
              >
                {dayInitial}
              </span>
              <span
                className={`text-xs sm:text-sm font-extrabold leading-tight my-0.5 ${
                  isSelected ? 'text-white' : booked ? 'text-red-700' : 'text-emerald-900'
                }`}
              >
                {dayNumber}
              </span>
              <span
                className={`w-1.5 h-1.5 rounded-full mt-0.5 ${
                  isSelected
                    ? 'bg-white'
                    : booked
                    ? 'bg-red-500'
                    : 'bg-emerald-500'
                }`}
              />
            </button>
          );
        })}
      </div>

      {/* Legend & Selected Date feedback */}
      <div className="mt-3 pt-2.5 border-t border-slate-100 flex items-center justify-between text-[11px] text-slate-500">
        <div className="flex items-center gap-3">
          <span className="flex items-center gap-1">
            <span className="w-2 h-2 rounded-full bg-emerald-500 inline-block" />
            <span className="font-medium text-slate-700">Available</span>
          </span>
          <span className="flex items-center gap-1">
            <span className="w-2 h-2 rounded-full bg-red-500 inline-block" />
            <span className="font-medium text-slate-700">Reserved</span>
          </span>
        </div>
        <span className="text-[10px] font-semibold text-slate-400">
          {availableCount} of 14 Days Open
        </span>
      </div>

      {/* Temporary booked alert */}
      <AnimatePresence>
        {errorMessage && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="mt-2 text-[11px] font-medium text-red-700 bg-red-50 border border-red-200 rounded-lg p-2 flex items-center gap-1.5"
          >
            <AlertCircle size={13} className="text-red-500 shrink-0" />
            <span>{errorMessage}</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Selected date confirmation chip */}
      {selectedDate && (
        <div className="mt-2.5 text-[11px] font-semibold text-primary bg-blue-50 border border-blue-200 rounded-lg p-2 flex items-center justify-between">
          <span className="flex items-center gap-1.5">
            <Check size={13} className="text-primary" />
            <span>
              Pickup Selected:{' '}
              {new Date(selectedDate).toLocaleDateString('en-IN', {
                weekday: 'short',
                day: 'numeric',
                month: 'short'
              })}
            </span>
          </span>
          <button
            type="button"
            onClick={() => onSelectDate && onSelectDate(null)}
            className="text-[10px] text-slate-400 hover:text-slate-700 underline cursor-pointer"
          >
            Clear
          </button>
        </div>
      )}
    </div>
  );
};

export default AvailabilityCalendar14Days;
