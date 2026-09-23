import React from 'react';

/**
 * High-definition, authentic payment gateway logos
 * Strictly matches GoRido's supported Razorpay stack:
 * - Razorpay (Gateway)
 * - UPI (NPCI Unified Payments)
 * - Google Pay (GPay)
 * - PhonePe
 * - RuPay
 * - Visa
 * - Mastercard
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
  const logos = [
    {
      name: "Razorpay",
      src: "/payment-logos/razorpay.svg",
      imgClass: "h-3 sm:h-3.5 w-auto max-w-[58px]",
      title: "Razorpay Secure Gateway"
    },
    {
      name: "UPI",
      src: "/payment-logos/upi.svg",
      imgClass: "h-3.5 sm:h-4 w-auto max-w-[38px]",
      title: "UPI (Unified Payments Interface)"
    },
    {
      name: "Google Pay",
      src: "/payment-logos/gpay.svg",
      imgClass: "h-3.5 sm:h-4 w-auto max-w-[38px]",
      title: "Google Pay"
    },
    {
      name: "PhonePe",
      src: "/payment-logos/phonepe.svg",
      imgClass: "h-3.5 sm:h-4 w-auto max-w-[46px]",
      title: "PhonePe"
    },
    {
      name: "RuPay",
      src: "/payment-logos/rupay.svg",
      imgClass: "h-3 sm:h-3.5 w-auto max-w-[42px]",
      title: "RuPay Cards"
    },
    {
      name: "Visa",
      src: "/payment-logos/visa.svg",
      imgClass: "h-2.5 sm:h-3 w-auto max-w-[34px]",
      title: "Visa Cards"
    },
    {
      name: "Mastercard",
      src: "/payment-logos/mastercard.svg",
      imgClass: "h-3.5 sm:h-4 w-auto max-w-[26px]",
      title: "Mastercard"
    }
  ];

  return (
    <div className={`flex items-center gap-1.5 flex-nowrap ${className}`}>
      {logos.map((item) => (
        <div
          key={item.name}
          title={item.title}
          className="h-7 px-2 rounded-md bg-white border border-slate-200/90 shadow-2xs flex items-center justify-center shrink-0 hover:border-blue-400 hover:shadow-xs transition-all"
        >
          <img
            src={item.src}
            alt={item.name}
            className={`${item.imgClass} object-contain block`}
            loading="lazy"
          />
        </div>
      ))}
    </div>
  );
}
