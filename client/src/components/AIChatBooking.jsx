import React, { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { Bot, MessageSquare, Send, X, Sparkles } from 'lucide-react';

const AIChatBooking = () => {
  const navigate = useNavigate();
  const [isOpen, setIsOpen] = useState(false);
  const [inputMessage, setInputMessage] = useState('');
  const [messages, setMessages] = useState([
    {
      sender: 'ai',
      text: 'Namaste! 🙏 I am your GoRido AI Assistant. Where do you want to travel today?',
      chips: ['✈️ Airport Transfer', '🛣️ Outstation One-Way', '⏱️ Hourly City Rental', '💬 Chat on WhatsApp']
    }
  ]);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    if (isOpen) {
      scrollToBottom();
    }
  }, [messages, isOpen]);

  // Handle Quick Chips
  const handleChipClick = (chip) => {
    if (chip.includes('Airport')) {
      handleUserSend('I need an Airport Cab');
    } else if (chip.includes('Outstation')) {
      handleUserSend('I need an Outstation Cab');
    } else if (chip.includes('Hourly')) {
      handleUserSend('I need an Hourly City Cab');
    } else if (chip.includes('WhatsApp')) {
      window.open('https://wa.me/919873041678?text=Hello%20GoRido!%20I%20want%20to%20book%20a%20cab.', '_blank');
    }
  };

  // Smart natural trip parser
  const handleUserSend = (msgText) => {
    const text = msgText || inputMessage;
    if (!text.trim()) return;

    const newMsgs = [...messages, { sender: 'user', text }];
    setMessages(newMsgs);
    setInputMessage('');

    const lower = text.toLowerCase();

    setTimeout(() => {
      if (lower.includes('airport') || lower.includes('flight') || lower.includes('terminal') || lower.includes('igi') || lower.includes('jolly grant')) {
        setMessages((prev) => [
          ...prev,
          {
            sender: 'ai',
            text: '✈️ Airport Transfer detected! Fixed transparent fares starting at ₹1,299 for Prime Sedan (Dzire / Etios) with Tolls and Fuel included.',
            action: {
              label: 'Proceed to Airport Booking ➔',
              onClick: () => {
                setIsOpen(false);
                navigate('/booking?serviceType=airport_transfer');
              }
            },
            whatsappAction: {
              label: 'Book on WhatsApp (1-Tap)',
              link: `https://wa.me/919873041678?text=${encodeURIComponent('Hello GoRido! I need an Airport Transfer: ' + text)}`
            }
          }
        ]);
      } else if (lower.includes('outstation') || lower.includes('delhi') || lower.includes('dehradun') || lower.includes('jaipur') || lower.includes('haridwar') || lower.includes('rishikesh') || lower.includes('to')) {
        setMessages((prev) => [
          ...prev,
          {
            sender: 'ai',
            text: '🛣️ Outstation Trip identified! One-way trips have ZERO return fare. Sedan from ₹3,499 | SUV from ₹4,499 (Tolls & State taxes included).',
            action: {
              label: 'View Outstation Cabs & Fares ➔',
              onClick: () => {
                setIsOpen(false);
                navigate('/booking?serviceType=outstation_oneway');
              }
            },
            whatsappAction: {
              label: 'Instant WhatsApp Booking',
              link: `https://wa.me/919873041678?text=${encodeURIComponent('Hello GoRido! I need an Outstation Cab: ' + text)}`
            }
          }
        ]);
      } else if (lower.includes('hourly') || lower.includes('local') || lower.includes('city') || lower.includes('hours')) {
        setMessages((prev) => [
          ...prev,
          {
            sender: 'ai',
            text: '⏱️ Hourly City Rental Packages: 4h/40km (₹1,199), 8h/80km (₹2,199), 12h/120km (₹2,999). Multiple stops with chauffeur included.',
            action: {
              label: 'Choose Hourly Package ➔',
              onClick: () => {
                setIsOpen(false);
                navigate('/booking?serviceType=local_hourly');
              }
            },
            whatsappAction: {
              label: 'Confirm on WhatsApp',
              link: `https://wa.me/919873041678?text=${encodeURIComponent('Hello GoRido! I need an Hourly Rental: ' + text)}`
            }
          }
        ]);
      } else {
        setMessages((prev) => [
          ...prev,
          {
            sender: 'ai',
            text: 'I can help you book Airport Transfers, Outstation Cabs, and City Rentals in under 30 seconds. Choose an option below or chat with our 24/7 team:',
            chips: ['✈️ Airport Transfer', '🛣️ Outstation One-Way', '⏱️ Hourly City Rental', '💬 WhatsApp Chauffeur']
          }
        ]);
      }
    }, 400);
  };

  return (
    <>
      {/* Floating Trigger Button */}
      <div className="fixed bottom-16 md:bottom-5 right-3 md:right-5 z-30 flex flex-col items-end gap-2">
        <button
          type="button"
          onClick={() => setIsOpen(!isOpen)}
          className="group flex items-center gap-2 px-3.5 py-2.5 sm:px-4 sm:py-3 bg-primary hover:bg-primary-dull text-white rounded-full shadow-xl shadow-primary/30 border border-white/20 transition-all hover:scale-105 active:scale-95 cursor-pointer"
        >
          <span className="w-2.5 h-2.5 rounded-full bg-emerald-300 animate-pulse shrink-0" />
          <MessageSquare size={14} className="text-white" />
          <span className="text-xs font-semibold tracking-wide hidden sm:inline">
            {isOpen ? 'Close Assistant' : 'Quick AI & WhatsApp Booking'}
          </span>
          <span className="text-xs font-semibold tracking-wide sm:hidden">
            {isOpen ? 'Close' : 'AI Booking'}
          </span>
        </button>
      </div>

      {/* Floating Chat Modal */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            transition={{ duration: 0.2 }}
            className="fixed bottom-[74px] md:bottom-20 right-3 sm:right-6 w-[calc(100vw-24px)] sm:w-96 max-h-[72vh] sm:max-h-[520px] bg-white rounded-3xl shadow-2xl border border-slate-200/90 z-40 flex flex-col overflow-hidden text-slate-800"
          >
            {/* Header */}
            <div className="bg-gradient-to-r from-primary to-blue-600 text-white p-4 flex items-center justify-between shadow-xs">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-full bg-white/20 border border-white/30 flex items-center justify-center text-sm text-white">
                  <Bot size={16} />
                </div>
                <div>
                  <h3 className="text-xs font-bold text-white tracking-wide">GoRido Quick Booking AI</h3>
                  <span className="text-[10px] text-blue-100 font-medium flex items-center gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400"></span> Online • 30s Instant Confirmation
                  </span>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                className="text-white/80 hover:text-white text-xs cursor-pointer p-1 transition"
              >
                <X size={16} />
              </button>
            </div>

            {/* Chat Body */}
            <div className="flex-1 p-4 overflow-y-auto space-y-3 bg-slate-50/50 text-xs">
              {messages.map((m, idx) => (
                <div
                  key={idx}
                  className={`flex flex-col ${m.sender === 'user' ? 'items-end' : 'items-start'}`}
                >
                  <div
                    className={`max-w-[85%] p-3 rounded-2xl ${
                      m.sender === 'user'
                        ? 'bg-primary text-white rounded-br-none'
                        : 'bg-white text-slate-800 border border-slate-200/80 shadow-2xs rounded-bl-none'
                    }`}
                  >
                    <p className="leading-relaxed font-normal">{m.text}</p>

                    {/* Action button inside message */}
                    {m.action && (
                      <button
                        type="button"
                        onClick={m.action.onClick}
                        className="mt-2.5 w-full py-2 px-3 bg-primary hover:bg-primary-dull text-white text-xs font-semibold rounded-xl shadow-xs transition cursor-pointer text-center block"
                      >
                        {m.action.label}
                      </button>
                    )}

                    {/* WhatsApp Action button */}
                    {m.whatsappAction && (
                      <a
                        href={m.whatsappAction.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-1.5 w-full py-2 px-3 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold rounded-xl shadow-xs transition cursor-pointer text-center block"
                      >
                        💬 {m.whatsappAction.label}
                      </a>
                    )}
                  </div>

                  {/* Chips if available */}
                  {m.chips && (
                    <div className="flex flex-wrap gap-1.5 mt-2">
                      {m.chips.map((chip, cIdx) => (
                        <button
                          key={cIdx}
                          type="button"
                          onClick={() => handleChipClick(chip)}
                          className="px-2.5 py-1 bg-white hover:bg-slate-100 border border-slate-200 text-slate-700 rounded-full text-[11px] font-medium transition cursor-pointer shadow-2xs"
                        >
                          {chip}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              ))}
              <div ref={messagesEndRef} />
            </div>

            {/* Input Footer */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleUserSend();
              }}
              className="p-3 bg-white border-t border-slate-100 flex items-center gap-2"
            >
              <input
                type="text"
                value={inputMessage}
                onChange={(e) => setInputMessage(e.target.value)}
                placeholder="e.g. Airport cab from Noida at 8am..."
                className="flex-1 px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-800 outline-none focus:border-primary font-normal"
              />
              <button
                type="submit"
                className="px-3.5 py-2 bg-primary hover:bg-primary-dull text-white rounded-xl text-xs font-medium cursor-pointer transition shrink-0 flex items-center gap-1"
              >
                <span>Send</span>
                <Send size={12} />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default AIChatBooking;
