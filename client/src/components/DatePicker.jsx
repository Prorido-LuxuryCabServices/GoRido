import React, { useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Calendar as CalendarIcon } from 'lucide-react';

const toDateStr = (d) => {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
};

const parseDateStr = (s) => {
  if (!s) return null;
  const [y, m, d] = s.split('-').map(Number);
  return new Date(y, m - 1, d);
};

const WEEKDAYS = ['S', 'M', 'T', 'W', 'T', 'F', 'S'];

/**
 * DatePicker
 * Lightweight calendar dropdown. Controlled via `value` (YYYY-MM-DD string) and `onChange`.
 * `min` (YYYY-MM-DD) disables earlier dates.
 */
const DatePicker = ({ 
  value, 
  onChange, 
  min, 
  icon: Icon = CalendarIcon, 
  iconClassName = 'w-4 h-4 text-slate-400 shrink-0', 
  textClassName = 'text-slate-800', 
  placeholder = 'Select date',
  align = 'left'
}) => {
  const [open, setOpen] = useState(false);
  const [openUpward, setOpenUpward] = useState(false);
  const selected = parseDateStr(value);
  const minDate = parseDateStr(min);
  const [viewMonth, setViewMonth] = useState(() => selected || minDate || new Date());
  const containerRef = useRef(null);

  useEffect(() => {
    if (selected) setViewMonth(selected);
  }, [value]);

  useEffect(() => {
    if (open && containerRef.current) {
      const rect = containerRef.current.getBoundingClientRect();
      const spaceBelow = window.innerHeight - rect.bottom;
      // If less than 330px space below and ample space above, open upward
      if (spaceBelow < 330 && rect.top > 330) {
        setOpenUpward(true);
      } else {
        setOpenUpward(false);
      }
    }
  }, [open]);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (containerRef.current && !containerRef.current.contains(e.target)) {
        setOpen(false);
      }
    };
    if (open) document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [open]);

  const isBeforeMin = (d) => {
    if (!minDate) return false;
    const a = new Date(d.getFullYear(), d.getMonth(), d.getDate());
    const b = new Date(minDate.getFullYear(), minDate.getMonth(), minDate.getDate());
    return a < b;
  };

  const isSameDay = (a, b) => a && b && a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth() && a.getDate() === b.getDate();

  const daysInGrid = () => {
    const year = viewMonth.getFullYear();
    const month = viewMonth.getMonth();
    const firstOfMonth = new Date(year, month, 1);
    const startOffset = firstOfMonth.getDay();
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    const cells = [];
    for (let i = 0; i < startOffset; i++) cells.push(null);
    for (let d = 1; d <= daysInMonth; d++) cells.push(new Date(year, month, d));
    return cells;
  };

  const handleSelect = (d) => {
    if (isBeforeMin(d)) return;
    onChange(toDateStr(d));
    setOpen(false);
  };

  const monthLabel = viewMonth.toLocaleDateString('en-IN', { month: 'long', year: 'numeric' });
  const displayValue = selected
    ? selected.toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' })
    : placeholder;

  return (
    <div className="relative w-full" ref={containerRef}>
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        className={`w-full flex items-center gap-2 bg-transparent text-xs sm:text-sm font-semibold outline-none cursor-pointer text-left ${textClassName}`}
      >
        <Icon className={iconClassName} />
        <span className={selected ? '' : 'text-slate-400 font-normal'}>{displayValue}</span>
      </button>

      {open && (
        <div 
          className={`absolute z-50 ${openUpward ? 'bottom-full mb-2' : 'top-full mt-2'} ${
            align === 'right' ? 'right-0 left-auto' : 'left-0'
          } w-72 max-w-[calc(100vw-2rem)] bg-white rounded-2xl border border-slate-200/90 shadow-[0_20px_50px_-10px_rgba(15,23,42,0.22)] p-4`}
        >
          <div className="flex items-center justify-between mb-3">
            <button
              type="button"
              onClick={() => setViewMonth(new Date(viewMonth.getFullYear(), viewMonth.getMonth() - 1, 1))}
              className="w-7 h-7 rounded-lg hover:bg-slate-100 flex items-center justify-center text-slate-500 cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <span className="text-sm font-bold text-slate-900">{monthLabel}</span>
            <button
              type="button"
              onClick={() => setViewMonth(new Date(viewMonth.getFullYear(), viewMonth.getMonth() + 1, 1))}
              className="w-7 h-7 rounded-lg hover:bg-slate-100 flex items-center justify-center text-slate-500 cursor-pointer"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-7 gap-1 mb-1">
            {WEEKDAYS.map((w, i) => (
              <span key={i} className="text-[10px] font-bold text-slate-400 text-center py-1">{w}</span>
            ))}
          </div>

          <div className="grid grid-cols-7 gap-1">
            {daysInGrid().map((d, i) => {
              if (!d) return <span key={i} />;
              const disabled = isBeforeMin(d);
              const isSelected = isSameDay(d, selected);
              const isToday = isSameDay(d, new Date());
              return (
                <button
                  key={i}
                  type="button"
                  disabled={disabled}
                  onClick={() => handleSelect(d)}
                  className={`aspect-square rounded-lg text-xs font-semibold flex items-center justify-center transition cursor-pointer ${
                    isSelected
                      ? 'bg-[#1D61F2] text-white shadow-sm font-bold'
                      : disabled
                      ? 'text-slate-300 cursor-not-allowed'
                      : isToday
                      ? 'bg-blue-50 text-[#1D61F2] border border-blue-200 font-bold'
                      : 'text-slate-700 hover:bg-slate-100'
                  }`}
                >
                  {d.getDate()}
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
};

export default DatePicker;
