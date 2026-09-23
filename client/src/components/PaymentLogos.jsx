import React from 'react';

export const GooglePayLogo = ({ className = "h-4 w-auto" }) => (
  <svg className={className} viewBox="0 0 60 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M10.87 12.24c0-.62-.05-1.22-.16-1.8H0v3.4h6.1a5.22 5.22 0 0 1-2.27 3.43v2.85h3.67c2.15-1.98 3.37-4.89 3.37-7.88z" fill="#4285F4"/>
    <path d="M0 16.5c1.47 0 2.87-.41 4.07-1.12l-2.03-1.58A6.36 6.36 0 0 1 0 14.1V16.5z" fill="#34A853"/>
    <path d="M0 7.5a6.45 6.45 0 0 1 3.83 1.28l2.87-2.87C5.03 4.41 2.65 3.5 0 3.5v4z" fill="#EA4335"/>
    <path d="M0 12.24c0-.64.08-1.25.24-1.83V6.98H-2.6A10.74 10.74 0 0 0-3.7 12.24c0 1.9.49 3.69 1.34 5.26l2.36-1.83c-.16-.45-.24-.93-.24-1.43H0z" fill="#FBBC04" transform="translate(3.7, 0)"/>
    <text x="16" y="17" fontFamily="system-ui, -apple-system, sans-serif" fontWeight="700" fontSize="13" fill="#3C4043">Pay</text>
  </svg>
);

export const ApplePayLogo = ({ className = "h-4 w-auto" }) => (
  <svg className={className} viewBox="0 0 52 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
    <path d="M7.74 11.23c-.02-1.9 1.55-2.82 1.62-2.86-.88-1.29-2.26-1.46-2.75-1.48-1.17-.12-2.29.69-2.89.69-.59 0-1.52-.67-2.49-.66-1.29.02-2.48.75-3.14 1.9-1.34 2.33-.34 5.77.96 7.66.64.92 1.4 1.95 2.4 1.91.95-.04 1.31-.61 2.46-.61 1.15 0 1.47.61 2.47.59 1.01-.02 1.66-.92 2.28-1.83.72-1.05 1.01-2.07 1.03-2.12-.02-.01-1.95-.75-1.95-3.19zM6.02 5.57c.52-.64.88-1.52.78-2.41-.75.03-1.67.5-2.2 1.13-.48.55-.9 1.46-.78 2.33.84.07 1.69-.42 2.2-1.05z"/>
    <text x="14" y="17.2" fontFamily="system-ui, -apple-system, sans-serif" fontWeight="700" fontSize="13.5">Pay</text>
  </svg>
);

export const VisaLogo = ({ className = "h-4 w-auto" }) => (
  <svg className={className} viewBox="0 0 50 18" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M20.2 1.4L15.3 14.1H12.1L8.3 4.1C8 2.8 7.3 2.1 6.1 1.7C4.1 0.9 1.5 0.3 0 0l.3.8c2.8.6 4.7 2 5.4 3.7l4.5 12h3.4l5.3-15.1h-3.7z" fill="#1434CB"/>
    <path d="M25.7 14.1h3.3L26.9 1.4h-3.3l-2.7 12.7h3.3l.5-2.2h4.1l.4 2.2zm-2.4-4.5l1.6-7.7.9 7.7h-2.5z" fill="#1434CB"/>
    <path d="M37.5 7c0-2.3-3.1-2.5-3.1-3.6 0-.8.9-1.2 1.8-1.2 1.3 0 2.3.3 3 .7l.5-2.7C39 0 37.8-.3 36.3-.3c-3.5 0-5.9 1.8-5.9 4.4 0 2 1.8 3.1 3.1 3.8 1.4.7 1.9 1.2 1.9 1.8 0 1-1.2 1.4-2.3 1.4-1.5 0-2.8-.4-3.6-.9l-.6 2.8c1 .5 2.5.7 4.1.7 3.7 0 6.1-1.8 6.1-4.7z" fill="#1434CB"/>
    <path d="M47.7 1.4h-2.6c-.8 0-1.4.2-1.7 1l-6 11.7h3.5l.7-2h4.3l.4 2h3.1l-1.7-12.7zm-4.3 8.3l1.8-5.1 1 5.1h-2.8z" fill="#1434CB"/>
  </svg>
);

export const MastercardLogo = ({ className = "h-4 w-auto" }) => (
  <svg className={className} viewBox="0 0 36 22" fill="none" xmlns="http://www.w3.org/2000/svg">
    <circle cx="11" cy="11" r="10" fill="#EB001B"/>
    <circle cx="25" cy="11" r="10" fill="#F79E1B"/>
    <path d="M18 4.2a10 10 0 0 1 0 13.6 10 10 0 0 1 0-13.6z" fill="#FF5F00"/>
  </svg>
);

export const UpiLogo = ({ className = "h-4 w-auto" }) => (
  <svg className={className} viewBox="0 0 46 20" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M2 17.5L8.5 2.5H13L6.5 17.5H2Z" fill="#787878"/>
    <path d="M11 17.5L17.5 2.5H22L15.5 17.5H11Z" fill="#097939"/>
    <path d="M20 17.5L26.5 2.5H31L24.5 17.5H20Z" fill="#ED7524"/>
    <text x="32" y="15" fontFamily="system-ui, -apple-system, sans-serif" fontWeight="800" fontSize="13" fill="#1A1A1A">UPI</text>
  </svg>
);

export const RuPayLogo = ({ className = "h-4 w-auto" }) => (
  <svg className={className} viewBox="0 0 54 18" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M46 1.5L42 16.5H45.5L49.5 1.5H46Z" fill="#097939"/>
    <path d="M49 1.5L45 16.5H48.5L52.5 1.5H49Z" fill="#ED7524"/>
    <text x="0" y="14" fontFamily="system-ui, -apple-system, sans-serif" fontWeight="900" fontStyle="italic" fontSize="14" fill="#002D62">RuPay</text>
  </svg>
);

export const StripeLogo = ({ className = "h-4 w-auto" }) => (
  <svg className={className} viewBox="0 0 44 18" fill="none" xmlns="http://www.w3.org/2000/svg">
    <text x="0" y="14" fontFamily="system-ui, -apple-system, sans-serif" fontWeight="800" fontSize="15" fill="#635BFF">stripe</text>
  </svg>
);

export const PayPalLogo = ({ className = "h-4 w-auto" }) => (
  <svg className={className} viewBox="0 0 54 18" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M6.5 1.5H1.5L0 16.5H3.5L4.5 10.5H6.5C10 10.5 11.5 8.5 12 5.5C12.5 2.5 10.5 1.5 6.5 1.5Z" fill="#003087"/>
    <path d="M10 4.5H5L3.5 16.5H7L8 10.5H10C13.5 10.5 15 8.5 15.5 5.5C16 3.5 14.5 4.5 10 4.5Z" fill="#0079C1" opacity="0.8"/>
    <text x="18" y="14" fontFamily="system-ui, -apple-system, sans-serif" fontWeight="700" fontStyle="italic" fontSize="13" fill="#003087">PayPal</text>
  </svg>
);

export const AmazonPayLogo = ({ className = "h-4 w-auto" }) => (
  <svg className={className} viewBox="0 0 68 18" fill="none" xmlns="http://www.w3.org/2000/svg">
    <text x="0" y="13" fontFamily="system-ui, -apple-system, sans-serif" fontWeight="700" fontSize="12" fill="#111827">amazon</text>
    <text x="44" y="13" fontFamily="system-ui, -apple-system, sans-serif" fontWeight="500" fontSize="12" fill="#111827">pay</text>
    <path d="M2 16.5C12 19 28 17.5 35 14" stroke="#FF9900" strokeWidth="1.5" strokeLinecap="round"/>
    <path d="M33 13L35.5 14L34 16" fill="#FF9900"/>
  </svg>
);

export default function PaymentLogosStrip({ className = "" }) {
  return (
    <div className={`flex items-center gap-1.5 ${className}`}>
      <div className="flex items-center justify-center px-1.5 py-1 rounded bg-white border border-slate-200 shadow-2xs hover:border-slate-300 transition-colors" title="Google Pay">
        <GooglePayLogo className="h-3.5 w-auto" />
      </div>
      <div className="flex items-center justify-center px-1.5 py-1 rounded bg-white border border-slate-200 shadow-2xs hover:border-slate-300 transition-colors text-slate-900" title="Apple Pay">
        <ApplePayLogo className="h-3.5 w-auto" />
      </div>
      <div className="flex items-center justify-center px-1.5 py-1 rounded bg-white border border-slate-200 shadow-2xs hover:border-slate-300 transition-colors" title="UPI (Unified Payments Interface)">
        <UpiLogo className="h-3.5 w-auto" />
      </div>
      <div className="flex items-center justify-center px-1.5 py-1 rounded bg-white border border-slate-200 shadow-2xs hover:border-slate-300 transition-colors" title="RuPay Card Network">
        <RuPayLogo className="h-3 w-auto" />
      </div>
      <div className="flex items-center justify-center px-1.5 py-1 rounded bg-white border border-slate-200 shadow-2xs hover:border-slate-300 transition-colors" title="Visa">
        <VisaLogo className="h-3 w-auto" />
      </div>
      <div className="flex items-center justify-center px-1.5 py-1 rounded bg-white border border-slate-200 shadow-2xs hover:border-slate-300 transition-colors" title="Mastercard">
        <MastercardLogo className="h-3.5 w-auto" />
      </div>
    </div>
  );
}
