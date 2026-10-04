import React from 'react';
import { CreditCard } from 'lucide-react';

/**
 * Payment marks shown on the site: the names customers recognise (credit / debit card,
 * Visa, Mastercard, Amex, Diners, Apple Pay, Amazon Pay, RuPay). The gateway behind them is not named.
 */

export const RazorpayLogo = ({ className = "h-3.5 w-auto" }) => (
  <img
    src="/payment-logos/razorpay.svg"
    alt="Razorpay"
    className={`${className} object-contain`}
    loading="lazy"
  />
);

export const UpiLogo = ({ className = "h-4 w-auto" }) => (
  <img
    src="/payment-logos/upi.svg"
    alt="UPI"
    className={`${className} object-contain`}
    loading="lazy"
  />
);

export const GooglePayLogo = ({ className = "h-4 w-auto" }) => (
  <img
    src="/payment-logos/gpay.svg"
    alt="Google Pay"
    className={`${className} object-contain`}
    loading="lazy"
  />
);

export const PhonePeLogo = ({ className = "h-4 w-auto" }) => (
  <img
    src="/payment-logos/phonepe.svg"
    alt="PhonePe"
    className={`${className} object-contain`}
    loading="lazy"
  />
);

export const RuPayLogo = ({ className = "h-3.5 w-auto" }) => (
  <img
    src="/payment-logos/rupay.svg"
    alt="RuPay"
    className={`${className} object-contain`}
    loading="lazy"
  />
);

export const VisaLogo = ({ className = "h-3 w-auto" }) => (
  <img
    src="/payment-logos/visa.svg"
    alt="Visa"
    className={`${className} object-contain`}
    loading="lazy"
  />
);

export const MastercardLogo = ({ className = "h-4 w-auto" }) => (
  <img
    src="/payment-logos/mastercard.svg"
    alt="Mastercard"
    className={`${className} object-contain`}
    loading="lazy"
  />
);

export default function PaymentLogosStrip({ className = "" }) {
  // Names customers recognise at a glance: card types, card networks and wallets
  const logos = [
    { name: "Credit Card", icon: true, title: "Credit cards" },
    { name: "Debit Card", icon: true, title: "Debit cards" },
    { name: "Visa", src: "/payment-logos/visa.svg", imgClass: "h-2.5 sm:h-3 w-auto max-w-[34px]", title: "Visa" },
    { name: "Mastercard", src: "/payment-logos/mastercard.svg", imgClass: "h-3.5 sm:h-4 w-auto max-w-[26px]", title: "Mastercard" },
    { name: "Amex", src: "/payment-logos/amex.png", imgClass: "h-4 sm:h-[18px] w-auto max-w-[28px]", title: "American Express" },
    { name: "Diners", src: "/payment-logos/diners.svg", imgClass: "h-4 sm:h-[18px] w-auto max-w-[52px]", title: "Diners Club" },
    { name: "Apple Pay", src: "/payment-logos/apple-pay.png", imgClass: "h-4 sm:h-[18px] w-auto max-w-[34px]", title: "Apple Pay" },
    { name: "Amazon Pay", src: "/payment-logos/amazon-pay.png", imgClass: "h-4 sm:h-[18px] w-auto max-w-[34px]", title: "Amazon Pay" },
    { name: "RuPay", src: "/payment-logos/rupay.svg", imgClass: "h-3 sm:h-3.5 w-auto max-w-[42px]", title: "RuPay" },
  ];

  return (
    <div className={`flex items-center gap-1.5 flex-wrap ${className}`}>
      {logos.map((item) => (
        <div
          key={item.name}
          title={item.title}
          className="h-7 px-2 rounded-md bg-white border border-slate-200/90 shadow-2xs flex items-center justify-center gap-1 shrink-0"
        >
          {item.icon ? (
            <>
              <CreditCard className="w-3.5 h-3.5 text-slate-600" aria-hidden="true" />
              <span className="text-[10px] font-semibold text-slate-700 whitespace-nowrap">{item.name}</span>
            </>
          ) : (
            <img
              src={item.src}
              alt={item.name}
              className={`${item.imgClass} object-contain block`}
              loading="lazy"
            />
          )}
        </div>
      ))}
    </div>
  );
}
