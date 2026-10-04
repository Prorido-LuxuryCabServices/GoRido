import React, { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { Bot, MessageSquare, Send, X, Sparkles, User, ShieldCheck, Car as CarIcon, ArrowRight, PhoneCall } from 'lucide-react';
import axios from 'axios';
import { getCarDisplayImage } from '../data/carViewImages';
import { getSeatLabel } from '../data/carUsp';

const INITIAL_MESSAGE = {
  sender: 'ai',
  text: 'Namaste! 🙏 Welcome to GoRido Trip Desk.\n\nI can help you check real-time cab availability, compare vehicle categories, check airport transfer fares, or verify our transparent rental policies. How can I assist your journey today?',
  chips: [
    '🚘 7-Seater Family Cars',
    '✈️ Airport Transfer Fares',
    '🛣️ Outstation Cab Rates',
    '📋 Cancellation & Deposit Terms',
    '🔍 Check My Booking'
  ]
};

const AIChatBooking = () => {
  const navigate = useNavigate();
  const [isOpen, setIsOpen] = useState(false);
  const [inputMessage, setInputMessage] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [messages, setMessages] = useState([INITIAL_MESSAGE]);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    if (isOpen) {
      scrollToBottom();
    }
  }, [messages, isOpen, isLoading]);

  useEffect(() => {
    const handleExternalOpen = (event) => {
      setIsOpen(true);
      if (event?.detail?.prompt) {
        setTimeout(() => {
          handleUserSend(event.detail.prompt);
        }, 400);
      }
    };
    window.addEventListener('open-gorido-ai-chat', handleExternalOpen);
    return () => window.removeEventListener('open-gorido-ai-chat', handleExternalOpen);
  }, []);

  // Convert internal messages to Gemini history format
  const getAiHistory = () => {
    return messages
      .filter((m) => m.sender === 'user' || m.sender === 'ai')
      .slice(-6)
      .map((m) => ({
        role: m.sender === 'user' ? 'user' : 'model',
        text: m.text
      }));
  };

  // Send message to Gemini backend API
  const handleUserSend = async (customText) => {
    const text = (customText || inputMessage).trim();
    if (!text || isLoading) return;

    const userMsg = { sender: 'user', text };
    const nextMessages = [...messages, userMsg];
    setMessages(nextMessages);
    setInputMessage('');
    setIsLoading(true);

    try {
      const history = getAiHistory();
      const res = await axios.post('/api/ai/chat', {
        message: text,
        history
      });

      if (res.data && res.data.success) {
        const aiMsg = {
          sender: 'ai',
          text: res.data.text || 'Here is what I found for you:',
          recommendedCars: res.data.recommendedCars || [],
          whatsappAction: {
            label: 'Need Human Help? Chat on WhatsApp',
            link: `https://wa.me/919873041678?text=${encodeURIComponent(
              'Hello GoRido! I was chatting with the AI assistant about: ' + text
            )}`
          }
        };
        setMessages((prev) => [...prev, aiMsg]);
      } else {
        setMessages((prev) => [
          ...prev,
          {
            sender: 'ai',
            text: res.data?.message || 'Sorry, I could not complete your request. Please try again or message us on WhatsApp.'
          }
        ]);
      }
    } catch (error) {
      console.error('AI chat error:', error);
      setMessages((prev) => [
        ...prev,
        {
          sender: 'ai',
          text: 'Oops! I had a moment of connection issue. You can browse all cars directly or message our 24/7 team on WhatsApp.',
          whatsappAction: {
            label: 'Chat with GoRido on WhatsApp',
            link: 'https://wa.me/919873041678?text=Hello%20GoRido!%20I%20need%20help%20with%20a%20car%20booking.'
          }
        }
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  // Quick suggestion chips handler
  const handleChipClick = (chip) => {
    if (chip.includes('7-Seater')) {
      handleUserSend('Show me 7-seater cars available for a family trip');
    } else if (chip.includes('Airport')) {
      handleUserSend('What are your airport transfer fares and packages?');
    } else if (chip.includes('Outstation')) {
      handleUserSend('What are your outstation cab rates and round-trip pricing?');
    } else if (chip.includes('Cancellation') || chip.includes('Deposit')) {
      handleUserSend('What is your cancellation policy and security deposit requirement?');
    } else if (chip.includes('Booking')) {
      handleUserSend('How can I check my booking status?');
    } else {
      handleUserSend(chip);
    }
  };

  // Direct Book Car shortcut
  const handleSelectCar = (car) => {
    setIsOpen(false);
    navigate(`/booking?selectedCarId=${car._id}`);
  };

  // Helper to format basic markdown (bold, lists, breaks)
  const renderFormattedText = (rawText) => {
    if (!rawText) return null;

    const lines = rawText.split('\n');
    return lines.map((line, lIdx) => {
      const trimmed = line.trim();
      if (!trimmed) return <span key={lIdx} className="block h-1.5" />;

      // Bullet points
      const isBullet = trimmed.startsWith('* ') || trimmed.startsWith('- ');
      const content = isBullet ? trimmed.substring(2) : trimmed;

      // Parse bold **text**
      const parts = content.split(/(\*\*.*?\*\*)/g);
      const formattedParts = parts.map((part, pIdx) => {
        if (part.startsWith('**') && part.endsWith('**')) {
          return (
            <strong key={pIdx} className="font-semibold text-slate-900">
              {part.slice(2, -2)}
            </strong>
          );
        }
        return part;
      });

      if (isBullet) {
        return (
          <div key={lIdx} className="flex items-start gap-1.5 my-0.5 ml-1">
            <span className="text-primary font-bold leading-none mt-1">•</span>
            <span className="leading-relaxed">{formattedParts}</span>
          </div>
        );
      }

      return (
        <p key={lIdx} className="leading-relaxed my-0.5">
          {formattedParts}
        </p>
      );
    });
  };

  return (
    <>
      {/* Floating Trigger Button */}
      {/* On phones it is a small round icon, so it does not sit on top of links and buttons */}
      <div className="fixed bottom-[76px] md:bottom-6 right-2.5 md:right-6 z-40 flex flex-col items-end gap-2">
        <button
          type="button"
          onClick={() => setIsOpen(!isOpen)}
          className="group relative flex items-center justify-center gap-2 w-11 h-11 sm:w-auto sm:h-auto sm:px-4 sm:py-3 bg-gradient-to-r from-primary via-blue-600 to-indigo-600 hover:from-primary-dull hover:to-blue-700 text-white rounded-full shadow-lg shadow-primary/30 border border-white/20 transition-all active:scale-95 cursor-pointer"
          aria-label={isOpen ? 'Close chat' : 'Ask GoRido'}
        >
          <span className="absolute top-0.5 right-0.5 sm:static w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse shrink-0" />
          <MessageSquare size={18} className="text-white" />
          <span className="text-xs font-semibold tracking-wide hidden sm:inline">{isOpen ? 'Close Chat' : 'Ask GoRido'}</span>
        </button>
      </div>

      {/* Floating Chat Modal */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 24, scale: 0.94 }}
            transition={{ duration: 0.22, ease: 'easeOut' }}
            className="fixed bottom-[84px] md:bottom-20 right-3 sm:right-6 w-[calc(100vw-24px)] sm:w-[420px] max-h-[78vh] sm:max-h-[580px] bg-white rounded-3xl shadow-2xl border border-slate-200/90 z-50 flex flex-col overflow-hidden text-slate-800"
          >
            {/* Header */}
            <div className="bg-gradient-to-r from-primary via-blue-600 to-indigo-600 text-white px-4 py-3.5 flex items-center justify-between shadow-xs">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-2xl bg-white/15 backdrop-blur-xs border border-white/25 flex items-center justify-center text-white shadow-xs">
                  <MessageSquare size={18} className="text-white" />
                </div>
                <div>
                  <div className="flex items-center gap-1.5">
                    <h3 className="text-xs font-bold text-white tracking-wide">GoRido Trip Help</h3>
                    <span className="text-[9px] px-1.5 py-0.5 bg-emerald-500/80 text-white font-semibold rounded-full tracking-wider">
                      24/7 Live
                    </span>
                  </div>
                  <span className="text-[10px] text-blue-100 font-medium flex items-center gap-1 mt-0.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400"></span>
                    Instant Fares • Fleet Availability Desk
                  </span>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                className="w-7 h-7 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white/90 hover:text-white transition cursor-pointer"
                title="Close chat"
              >
                <X size={15} />
              </button>
            </div>

            {/* Chat Body */}
            <div className="flex-1 p-3.5 sm:p-4 overflow-y-auto space-y-3.5 bg-gradient-to-b from-slate-50/80 to-white text-xs">
              {messages.map((m, idx) => (
                <div
                  key={idx}
                  className={`flex flex-col ${m.sender === 'user' ? 'items-end' : 'items-start'}`}
                >
                  <div
                    className={`max-w-[90%] p-3.5 rounded-2xl ${
                      m.sender === 'user'
                        ? 'bg-primary text-white rounded-br-xs shadow-xs'
                        : 'bg-white text-slate-700 border border-slate-200/90 shadow-2xs rounded-bl-xs'
                    }`}
                  >
                    {/* Message Text with formatting */}
                    <div className="text-[11.5px] leading-relaxed">
                      {m.sender === 'user' ? m.text : renderFormattedText(m.text)}
                    </div>

                    {/* Recommended Cars Cards */}
                    {m.recommendedCars && m.recommendedCars.length > 0 && (
                      <div className="mt-3 space-y-2">
                        <p className="text-[11px] font-semibold text-slate-800 flex items-center gap-1">
                          <CarIcon size={13} className="text-primary" />
                          Recommended Fleet Matches:
                        </p>
                        <div className="grid grid-cols-1 gap-2 max-h-56 overflow-y-auto pr-1">
                          {m.recommendedCars.map((car) => (
                            <div
                              key={car._id}
                              className="bg-slate-50 hover:bg-blue-50/50 border border-slate-200 rounded-xl p-2.5 transition flex items-center gap-3"
                            >
                              {getCarDisplayImage(car) ? (
                                <div className="w-14 h-11 bg-gradient-to-b from-slate-50 to-slate-100/60 rounded-lg shrink-0 border border-slate-200 p-1 flex items-center justify-center overflow-hidden">
                                  <img
                                    src={getCarDisplayImage(car)}
                                    alt={car.name || car.model}
                                    className="max-h-full max-w-full object-contain"
                                    onError={(e) => {
                                      e.target.style.display = 'none';
                                    }}
                                  />
                                </div>
                              ) : (
                                <div className="w-14 h-11 bg-slate-100 rounded-lg flex items-center justify-center text-slate-400 shrink-0">
                                  <CarIcon size={16} />
                                </div>
                              )}
                              <div className="flex-1 min-w-0">
                                <h4 className="text-xs font-bold text-slate-900 truncate">
                                  {car.brand} {car.model}
                                </h4>
                                <div className="flex items-center gap-2 text-[10px] text-slate-500 mt-0.5">
                                  <span>{getSeatLabel(car)} Seats</span>
                                  <span>•</span>
                                  <span>{car.transmission || 'Automatic'}</span>
                                  {car.fuel_type && (
                                    <>
                                      <span>•</span>
                                      <span>{car.fuel_type}</span>
                                    </>
                                  )}
                                </div>
                                <div className="text-xs font-bold text-primary mt-1">
                                  ₹{car.pricePerDay?.toLocaleString('en-IN') || car.starting_from || 3499}
                                  <span className="text-[10px] font-normal text-slate-500"> /day</span>
                                </div>
                              </div>
                              <button
                                type="button"
                                onClick={() => handleSelectCar(car)}
                                className="px-2.5 py-1.5 bg-primary hover:bg-primary-dull text-white text-[10.5px] font-semibold rounded-lg shadow-2xs transition cursor-pointer shrink-0 flex items-center gap-1"
                              >
                                <span>Book</span>
                                <ArrowRight size={10} />
                              </button>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* WhatsApp Action Button */}
                    {m.whatsappAction && (
                      <a
                        href={m.whatsappAction.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-2.5 w-full py-1.5 px-3 bg-emerald-600 hover:bg-emerald-700 text-white text-[11px] font-semibold rounded-xl shadow-2xs transition cursor-pointer text-center flex items-center justify-center gap-1.5"
                      >
                        <PhoneCall size={12} />
                        <span>{m.whatsappAction.label}</span>
                      </a>
                    )}
                  </div>

                  {/* Suggestion Chips */}
                  {m.chips && (
                    <div className="flex flex-wrap gap-1.5 mt-2 max-w-[95%]">
                      {m.chips.map((chip, cIdx) => (
                        <button
                          key={cIdx}
                          type="button"
                          onClick={() => handleChipClick(chip)}
                          className="px-2.5 py-1 bg-white hover:bg-blue-50 border border-slate-200 text-slate-700 hover:text-primary rounded-full text-[10.5px] font-medium transition cursor-pointer shadow-2xs"
                        >
                          {chip}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              ))}

              {/* Typing indicator */}
              {isLoading && (
                <div className="flex items-center gap-2 text-slate-500 p-2 text-xs">
                  <div className="w-6 h-6 rounded-full bg-primary/10 text-primary flex items-center justify-center">
                    <CarIcon size={12} className="animate-pulse" />
                  </div>
                  <span className="text-[11px] italic text-slate-500">
                    Checking fleet availability & calculating fares...
                  </span>
                </div>
              )}

              <div ref={messagesEndRef} />
            </div>

            {/* Input Footer */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleUserSend();
              }}
              className="p-2.5 sm:p-3 bg-white border-t border-slate-100 flex items-center gap-2"
            >
              <input
                type="text"
                value={inputMessage}
                onChange={(e) => setInputMessage(e.target.value)}
                placeholder="Ask about 7-seaters, airport fares, or policies..."
                disabled={isLoading}
                className="flex-1 px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-800 outline-none focus:border-primary focus:bg-white transition font-normal"
              />
              <button
                type="submit"
                disabled={isLoading || !inputMessage.trim()}
                className="px-4 py-2.5 bg-primary hover:bg-primary-dull disabled:opacity-50 disabled:cursor-not-allowed text-white rounded-xl text-xs font-semibold cursor-pointer transition shrink-0 flex items-center gap-1.5 shadow-xs"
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
