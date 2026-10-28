import React, { useState } from 'react';
import { 
  ShieldCheck, 
  Copy, 
  Check, 
  ExternalLink, 
  QrCode, 
  Building2, 
  CreditCard, 
  MessageCircle, 
  CheckCircle2, 
  ArrowRight,
  Smartphone,
  Lock,
  Sparkles,
  Info
} from 'lucide-react';
import SEO from '../components/SEO';
import { useAppContext } from '../context/AppContext';

export default function OnlinePayment() {
  const { currency = '₹' } = useAppContext() || {};
  const [copiedKey, setCopiedKey] = useState(null);
  const [activeTab, setActiveTab] = useState('all'); // 'all' | 'upi' | 'bank' | 'gateway'

  const copyToClipboard = (text, key) => {
    navigator.clipboard.writeText(text);
    setCopiedKey(key);
    setTimeout(() => {
      setCopiedKey(null);
    }, 2000);
  };

  const paymentData = {
    upiId: 'proridoultimate@idfcbank',
    mobile: '9108670001',
    whatsappPhone: '919873041678',
    bank: {
      accountName: 'ProRido Ultimate Mobility',
      bankName: 'IDFC FIRST Bank',
      accountNumber: '10298978371',
      ifsc: 'IDFB0021231',
      accountType: 'Current Account',
      branch: 'Bengaluru'
    },
    razorpayUrl: 'https://pages.razorpay.com/gorido',
    qrUrl: 'https://api.qrserver.com/v1/create-qr-code/?size=300x300&data=upi%3A%2F%2Fpay%3Fpa%3Dproridoultimate%40idfcbank%26pn%3DPRORIDO%20ULTIMATE%20MOBILITY%26cu%3DINR'
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 via-white to-blue-50/20 py-10 sm:py-16 px-4 sm:px-6 lg:px-8">
      <SEO
        title="Make Online Payment | GoRido Premium Cabs"
        description="Pay securely for your cab reservation with UPI, QR scan, NEFT/IMPS bank transfer, or Razorpay payment gateway. 100% encrypted & verified."
      />

      <div className="max-w-5xl mx-auto">
        {/* Header Section */}
        <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-14">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-blue-50 border border-blue-200/80 text-primary text-xs font-bold tracking-wide uppercase mb-3.5 shadow-2xs">
            <Lock size={12} className="text-primary" />
            <span>Official Payment Portal</span>
          </div>
          <h1 className="text-2xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Make a Secure Payment
          </h1>
          <p className="mt-2.5 text-xs sm:text-sm text-slate-600 leading-relaxed">
            Choose your preferred payment method below. Your transaction is verified, safe, and backed by 24×7 customer assistance.
          </p>

          {/* Trust strip */}
          <div className="mt-5 inline-flex flex-wrap items-center justify-center gap-4 text-xs font-medium text-slate-700 bg-white/80 border border-slate-200/80 rounded-2xl px-4 py-2 shadow-xs">
            <span className="flex items-center gap-1 text-emerald-600 font-semibold">
              <ShieldCheck size={15} /> 100% Secure &amp; Verified
            </span>
            <span className="text-slate-300">•</span>
            <span className="flex items-center gap-1 text-slate-600">
              <CheckCircle2 size={14} className="text-blue-500" /> Zero Surcharge
            </span>
            <span className="text-slate-300">•</span>
            <span className="flex items-center gap-1 text-slate-600">
              <Sparkles size={14} className="text-amber-500" /> Instant Receipt
            </span>
          </div>
        </div>

        {/* Top Fast Card: Razorpay Payment Gateway */}
        <div className="mb-8 rounded-3xl bg-gradient-to-r from-blue-600 via-indigo-600 to-blue-700 p-6 sm:p-8 text-white shadow-xl shadow-blue-600/15 relative overflow-hidden">
          <div className="absolute right-0 top-0 -mt-10 -mr-10 w-64 h-64 bg-white/10 rounded-full blur-2xl pointer-events-none" />
          
          <div className="relative z-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div className="max-w-xl">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-white/15 text-white text-[11px] font-bold uppercase tracking-wider mb-2.5 border border-white/20">
                <CreditCard size={13} />
                <span>Credit / Debit Cards, NetBanking, International &amp; Amex</span>
              </div>
              <h2 className="text-xl sm:text-2xl font-bold">
                Pay Online via Razorpay PG
              </h2>
              <p className="text-xs sm:text-sm text-blue-100 mt-1.5 leading-relaxed">
                Accepts Visa, MasterCard, RuPay, Amex, Corporate Cards, 50+ NetBanking banks &amp; Digital Wallets with instant payment confirmation.
              </p>
            </div>

            <a
              href={paymentData.razorpayUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-white text-blue-700 hover:bg-blue-50 font-extrabold text-sm transition-all shadow-md hover:scale-[1.02] active:scale-[0.98] shrink-0 cursor-pointer"
            >
              <span>Proceed to Razorpay PG</span>
              <ExternalLink size={16} />
            </a>
          </div>
        </div>

        {/* Two-Column Grid: Left (UPI & QR) | Right (Bank Transfer) */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8">
          
          {/* ================= LEFT COLUMN: UPI & QR ================= */}
          <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/90 shadow-sm flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between pb-4 border-b border-slate-100">
                <div className="flex items-center gap-2.5">
                  <div className="w-10 h-10 rounded-xl bg-blue-50 flex items-center justify-center text-primary">
                    <QrCode size={20} />
                  </div>
                  <div>
                    <span className="text-[10px] font-bold uppercase tracking-wider text-primary block">
                      Fastest Option
                    </span>
                    <h3 className="text-lg font-bold text-slate-900">
                      Scan &amp; Pay via UPI
                    </h3>
                  </div>
                </div>
                <span className="text-[11px] font-semibold text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-lg border border-emerald-200">
                  Zero Fees
                </span>
              </div>

              {/* QR Code Container */}
              <div className="mt-6 flex flex-col items-center justify-center bg-slate-50/70 p-5 rounded-2xl border border-slate-100">
                <div className="p-3 bg-white rounded-2xl shadow-sm border border-slate-200">
                  <img
                    src={paymentData.qrUrl}
                    alt="GoRido UPI Payment QR Code"
                    width="200"
                    height="200"
                    className="w-48 h-48 sm:w-52 sm:h-52 object-contain"
                  />
                </div>
                <span className="mt-3 text-xs font-semibold text-slate-600">
                  Scan using Google Pay, PhonePe, Paytm, or BHIM
                </span>
              </div>

              {/* UPI ID Field with 1-Click Copy */}
              <div className="mt-6 space-y-3">
                <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200/90 flex items-center justify-between gap-2">
                  <div>
                    <span className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                      UPI ID (VPA)
                    </span>
                    <span className="text-xs sm:text-sm font-extrabold text-slate-900 break-all select-all">
                      {paymentData.upiId}
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => copyToClipboard(paymentData.upiId, 'upi')}
                    className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all flex items-center gap-1 cursor-pointer shrink-0 ${
                      copiedKey === 'upi'
                        ? 'bg-emerald-600 text-white'
                        : 'bg-white border border-slate-200 hover:border-primary text-slate-700 hover:text-primary shadow-2xs'
                    }`}
                  >
                    {copiedKey === 'upi' ? (
                      <>
                        <Check size={13} />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy size={13} />
                        <span>Copy UPI</span>
                      </>
                    )}
                  </button>
                </div>

                {/* Mobile Number Field */}
                <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200/90 flex items-center justify-between gap-2">
                  <div>
                    <span className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                      UPI Mobile Number
                    </span>
                    <span className="text-xs sm:text-sm font-extrabold text-slate-900 select-all">
                      {paymentData.mobile}
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => copyToClipboard(paymentData.mobile, 'mobile')}
                    className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all flex items-center gap-1 cursor-pointer shrink-0 ${
                      copiedKey === 'mobile'
                        ? 'bg-emerald-600 text-white'
                        : 'bg-white border border-slate-200 hover:border-primary text-slate-700 hover:text-primary shadow-2xs'
                    }`}
                  >
                    {copiedKey === 'mobile' ? (
                      <>
                        <Check size={13} />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy size={13} />
                        <span>Copy No.</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            </div>

            <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
              <span>Supports all major UPI apps</span>
              <span className="font-semibold text-slate-700">Instant confirmation</span>
            </div>
          </div>

          {/* ================= RIGHT COLUMN: BANK TRANSFER ================= */}
          <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/90 shadow-sm flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between pb-4 border-b border-slate-100">
                <div className="flex items-center gap-2.5">
                  <div className="w-10 h-10 rounded-xl bg-blue-50 flex items-center justify-center text-primary">
                    <Building2 size={20} />
                  </div>
                  <div>
                    <span className="text-[10px] font-bold uppercase tracking-wider text-primary block">
                      Direct Transfer
                    </span>
                    <h3 className="text-lg font-bold text-slate-900">
                      NEFT / RTGS / IMPS
                    </h3>
                  </div>
                </div>
                <span className="text-[11px] font-semibold text-blue-700 bg-blue-50 px-2.5 py-1 rounded-lg border border-blue-200">
                  Current Account
                </span>
              </div>

              {/* Bank Details Rows */}
              <div className="mt-5 space-y-2.5">
                {/* Account Name */}
                <div className="p-3 rounded-xl bg-slate-50 border border-slate-200/80 flex items-center justify-between gap-2">
                  <div>
                    <span className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                      Account Name / Beneficiary
                    </span>
                    <span className="text-xs sm:text-sm font-extrabold text-slate-900 select-all">
                      {paymentData.bank.accountName}
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => copyToClipboard(paymentData.bank.accountName, 'accName')}
                    className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all flex items-center gap-1 cursor-pointer shrink-0 ${
                      copiedKey === 'accName'
                        ? 'bg-emerald-600 text-white'
                        : 'bg-white border border-slate-200 hover:border-primary text-slate-700 hover:text-primary shadow-2xs'
                    }`}
                  >
                    {copiedKey === 'accName' ? <Check size={13} /> : <Copy size={13} />}
                    <span>{copiedKey === 'accName' ? 'Copied' : 'Copy'}</span>
                  </button>
                </div>

                {/* Account Number */}
                <div className="p-3 rounded-xl bg-slate-50 border border-slate-200/80 flex items-center justify-between gap-2">
                  <div>
                    <span className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                      Account Number
                    </span>
                    <span className="text-sm sm:text-base font-extrabold text-slate-900 font-mono tracking-wider select-all">
                      {paymentData.bank.accountNumber}
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => copyToClipboard(paymentData.bank.accountNumber, 'accNum')}
                    className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all flex items-center gap-1 cursor-pointer shrink-0 ${
                      copiedKey === 'accNum'
                        ? 'bg-emerald-600 text-white'
                        : 'bg-white border border-slate-200 hover:border-primary text-slate-700 hover:text-primary shadow-2xs'
                    }`}
                  >
                    {copiedKey === 'accNum' ? <Check size={13} /> : <Copy size={13} />}
                    <span>{copiedKey === 'accNum' ? 'Copied' : 'Copy'}</span>
                  </button>
                </div>

                {/* IFSC Code */}
                <div className="p-3 rounded-xl bg-slate-50 border border-slate-200/80 flex items-center justify-between gap-2">
                  <div>
                    <span className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                      IFSC Code
                    </span>
                    <span className="text-sm sm:text-base font-extrabold text-slate-900 font-mono tracking-wider select-all">
                      {paymentData.bank.ifsc}
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => copyToClipboard(paymentData.bank.ifsc, 'ifsc')}
                    className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all flex items-center gap-1 cursor-pointer shrink-0 ${
                      copiedKey === 'ifsc'
                        ? 'bg-emerald-600 text-white'
                        : 'bg-white border border-slate-200 hover:border-primary text-slate-700 hover:text-primary shadow-2xs'
                    }`}
                  >
                    {copiedKey === 'ifsc' ? <Check size={13} /> : <Copy size={13} />}
                    <span>{copiedKey === 'ifsc' ? 'Copied' : 'Copy'}</span>
                  </button>
                </div>

                {/* Bank Name */}
                <div className="p-3 rounded-xl bg-slate-50 border border-slate-200/80 flex items-center justify-between gap-2">
                  <div>
                    <span className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                      Bank Name &amp; Type
                    </span>
                    <span className="text-xs sm:text-sm font-extrabold text-slate-900">
                      {paymentData.bank.bankName} · {paymentData.bank.accountType}
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => copyToClipboard(paymentData.bank.bankName, 'bankName')}
                    className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all flex items-center gap-1 cursor-pointer shrink-0 ${
                      copiedKey === 'bankName'
                        ? 'bg-emerald-600 text-white'
                        : 'bg-white border border-slate-200 hover:border-primary text-slate-700 hover:text-primary shadow-2xs'
                    }`}
                  >
                    {copiedKey === 'bankName' ? <Check size={13} /> : <Copy size={13} />}
                    <span>{copiedKey === 'bankName' ? 'Copied' : 'Copy'}</span>
                  </button>
                </div>
              </div>

              {/* Instructions Callout */}
              <div className="mt-4 p-3.5 rounded-xl bg-amber-50/70 border border-amber-200 text-xs text-amber-900 space-y-1">
                <span className="font-bold flex items-center gap-1.5 text-amber-900">
                  <Info size={14} className="shrink-0 text-amber-700" />
                  Transfer Instructions:
                </span>
                <p className="text-[11px] leading-relaxed text-amber-800">
                  Please add your <strong>Booking / Estimate ID</strong> or your registered phone number in the remarks when initiating NEFT/RTGS/IMPS transfer.
                </p>
              </div>
            </div>

            {/* WhatsApp Confirmation CTA */}
            <div className="mt-6 pt-4 border-t border-slate-100">
              <a
                href={`https://api.whatsapp.com/send?phone=${paymentData.whatsappPhone}&text=${encodeURIComponent(
                  'Hi GoRido, I have transferred the payment via Bank / UPI. Please find the payment screenshot attached for confirmation.'
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-3 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs sm:text-sm font-extrabold transition-all flex items-center justify-center gap-2 shadow-sm cursor-pointer"
              >
                <MessageCircle size={16} />
                <span>Share Screenshot on WhatsApp</span>
              </a>
            </div>
          </div>

        </div>

        {/* Security & Assistance Footer Notice */}
        <div className="mt-10 p-5 rounded-2xl bg-white border border-slate-200/90 text-center text-xs text-slate-500">
          <p>
            Need assistance with payment? Call or WhatsApp our 24×7 customer desk at{' '}
            <a href="tel:+919873041678" className="font-bold text-primary hover:underline">
              +91 98730 41678
            </a>{' '}
            or email us at{' '}
            <a href="mailto:cs@gorido.in" className="font-bold text-primary hover:underline">
              cs@gorido.in
            </a>
            .
          </p>
        </div>
      </div>
    </div>
  );
}
