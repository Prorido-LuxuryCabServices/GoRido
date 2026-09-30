import { ArrowDown } from 'lucide-react';

// Shown while a story plays by itself: jumps straight to the booking form
export default function AutoplaySkip({ visible, onSkip, className = '', style }) {
  return (
    <button
      type="button"
      data-autoplay-skip
      onClick={onSkip}
      style={style}
      tabIndex={visible ? 0 : -1}
      aria-hidden={!visible}
      className={`absolute z-40 inline-flex cursor-pointer items-center gap-2 rounded-full border border-white/20 bg-[#0B132B]/70 px-3.5 py-2 font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-white/85 backdrop-blur-md transition-opacity duration-300 hover:bg-[#0B132B]/90 hover:text-white ${
        visible ? 'opacity-100' : 'pointer-events-none opacity-0'
      } ${className}`}
    >
      Skip to booking
      <ArrowDown className="h-3.5 w-3.5" />
    </button>
  );
}
