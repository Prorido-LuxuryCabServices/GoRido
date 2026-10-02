import { ArrowRight, Zap } from 'lucide-react';
import { JOURNEY_WHATSAPP_URL } from '../../data/journeyStory';
import { scrollToTarget } from './storyKit';
import WhatsAppIcon from './WhatsAppIcon';

// "Book Your Cab Now" (scrolls to the page's booking form) + "Chat On WhatsApp", shared by the stories
export default function StoryCtas({ bookingTargetId = 'booking-widget', className = '' }) {
  return (
    <div className={`flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:items-center ${className}`}>
      <a
        href={`#${bookingTargetId}`}
        onClick={(e) => scrollToTarget(e, [bookingTargetId, 'booking-widget', 'booking-engine'])}
        className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full bg-[#1D61F2] px-5 py-3.5 text-sm font-bold text-white shadow-[0_12px_30px_-8px_rgba(29,97,242,0.7)] transition hover:-translate-y-0.5 hover:bg-[#2C6EFF] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:px-7"
      >
        <Zap className="h-4 w-4" />
        Book Your Cab Now
        <span className="rounded-full bg-white/15 px-2 py-0.5 text-[11px] font-semibold">See the full fare</span>
        <ArrowRight className="hidden h-4 w-4 sm:block" />
      </a>
      <a
        href={JOURNEY_WHATSAPP_URL}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center justify-center gap-2 rounded-full bg-[#25D366] px-7 py-3.5 text-sm font-bold text-white shadow-[0_12px_30px_-8px_rgba(37,211,102,0.55)] transition hover:-translate-y-0.5 hover:bg-[#1EBE5B] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
      >
        <WhatsAppIcon className="h-5 w-5" />
        Chat On WhatsApp
      </a>
    </div>
  );
}
