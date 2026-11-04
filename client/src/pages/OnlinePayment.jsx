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
import PaymentLogosStrip from '../components/PaymentLogos';

export default function OnlinePayment() {
  const { currency = '₹' } = useAppContext() || {};
  const [copiedKey, setCopiedKey] = useState(null);
  const [activeTab, setActiveTab] = useState('gateway'); // 'gateway' | 'upi' | 'bank'

  const copyToClipboard = (text, key) => {
    navigator.clipboard.writeText(text);
    setCopiedKey(key);
    setTimeout(() => {
      setCopiedKey(null);
    }, 2000);
  };

  const paymentData = {
    upiId: 'goridopremiumcabs@idfcbank',
    mobile: '9873041678',
    whatsappPhone: '919873041678',
    bank: {
      accountName: 'GoRido Premium Cabs',
      bankName: 'IDFC FIRST Bank',
      accountNumber: '10298981475',
      ifsc: 'IDFB0021231',
      accountType: 'Current Account',
      branch: 'Bengaluru'
    },
    razorpayUrl: 'https://pages.razorpay.com/gorido',
    qrUrl: 'https://api.qrserver.com/v1/create-qr-code/?size=300x300&data=upi%3A%2F%2Fpay%3Fpa%3Dgoridopremiumcabs%40idfcbank%26pn%3DGoRido%20Premium%20Cabs%26cu%3DINR'
  };

  const tabs = [
    { id: 'gateway', label: 'Cards & NetBanking', shortLabel: 'Cards / PG', icon: CreditCard },
    { id: 'upi', label: 'Scan & Pay (UPI / QR)', shortLabel: 'UPI / QR', icon: QrCode },
    { id: 'bank', label: 'Bank Transfer (IMPS/NEFT)', shortLabel: 'Bank Transfer', icon: Building2 },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 via-white to-blue-50/20 py-10 sm:py-16 px-4 sm:px-6 lg:px-8">
      <SEO
        title="Make Online Payment | GoRido Premium Cabs"
        description="Pay securely for your cab reservation with UPI, QR scan, NEFT/IMPS bank transfer, or Razorpay payment gateway. 100% encrypted & verified."
      />

      <div className="max-w-4xl mx-auto">
        {/* Header Section */}
        <div className="text-center max-w-2xl mx-auto mb-8 sm:mb-12">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-blue-50 border border-blue-200/80 text-primary text-xs font-bold tracking-wide uppercase mb-3 shadow-2xs">
            <Lock size={12} className="text-primary" />
            <span>Official Payment Portal</span>
          </div>
          <h1 className="text-2xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Make a Secure Payment
          </h1>
          <p className="mt-2 text-xs sm:text-sm text-slate-600 leading-relaxed">
            Choose your preferred payment method below. Your transaction is verified, safe, and backed by 24×7 customer assistance.
          </p>

          {/* Trust badges */}
          <div className="mt-4 inline-flex flex-wrap items-center justify-center gap-3 sm:gap-4 text-xs font-medium text-slate-700 bg-white/90 border border-slate-200/80 rounded-2xl px-4 py-2 shadow-xs">
            <span className="flex items-center gap-1 text-emerald-600 font-semibold">
              <ShieldCheck size={15} /> 100% Encrypted &amp; Verified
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

        {/* Unified Payment Hub Card */}
        <div className="bg-white rounded-3xl border border-slate-200 shadow-xl overflow-hidden">
          
          {/* Method Selection Tabs */}
          <div className="bg-slate-50 border-b border-slate-200 p-2 sm:p-3">
            <div className="grid grid-cols-3 gap-1.5 sm:gap-2">
              {tabs.map((tab) => {
                const Icon = tab.icon;
                const isSelected = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setActiveTab(tab.id)}
                    className={`flex items-center justify-center gap-1.5 sm:gap-2 py-2.5 sm:py-3 px-2 sm:px-4 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer ${
                      isSelected
                        ? 'bg-primary text-white shadow-md shadow-blue-600/20'
                        : 'bg-white/80 hover:bg-white text-slate-600 hover:text-slate-900 border border-slate-200/70'
                    }`}
                  >
                    <Icon size={16} className={`shrink-0 ${isSelected ? 'text-white' : 'text-slate-500'}`} />
                    <span className="hidden sm:inline">{tab.label}</span>
                    <span className="sm:hidden text-[11px] truncate">{tab.shortLabel}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Tab Content Panel */}
          <div className="p-5 sm:p-8 md:p-10">

            {/* ================= TAB 1: RAZORPAY PAYMENT GATEWAY ================= */}
            {activeTab === 'gateway' && (
              <div className="space-y-6 animate-fadeIn">
                <div className="rounded-2xl bg-gradient-to-r from-blue-600 via-indigo-600 to-blue-700 p-6 sm:p-8 text-white relative overflow-hidden shadow-lg shadow-blue-600/15">
                  <div className="absolute right-0 top-0 -mt-10 -mr-10 w-64 h-64 bg-white/10 rounded-full blur-2xl pointer-events-none" />
                  
                  <div className="relative z-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
                    <div className="max-w-xl">
                      <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-white/15 text-white text-[11px] font-bold uppercase tracking-wider mb-2.5 border border-white/20">
                        <CreditCard size={13} />
                        <span>Instant Checkout</span>
                      </div>
                      <h2 className="text-xl sm:text-2xl font-black tracking-tight">
                        Pay via Razorpay Payment Gateway
                      </h2>
                      <p className="text-xs sm:text-sm text-blue-100 mt-1.5 leading-relaxed">
                        Pay using Visa, MasterCard, RuPay, Amex, Corporate Cards, 50+ NetBanking banks &amp; Digital Wallets with zero transaction surcharges.
                      </p>
                    </div>

                    <a
                      href={paymentData.razorpayUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full md:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-white text-blue-700 hover:bg-blue-50 font-extrabold text-sm transition-all shadow-md hover:scale-[1.02] active:scale-[0.98] shrink-0 cursor-pointer text-center"
                    >
                      <span>Proceed to Razorpay PG</span>
                      <ExternalLink size={16} />
                    </a>
                  </div>
                </div>

                {/* Gateway Trust & Accepted Payment Icons */}
                <div className="p-4 sm:p-5 rounded-2xl bg-slate-50 border border-slate-200/80 flex flex-col sm:flex-row items-center justify-between gap-4">
                  <div className="flex items-center gap-2.5 text-xs text-slate-600">
                    <ShieldCheck size={18} className="text-emerald-600 shrink-0" />
                    <span>256-Bit SSL Bank Level Encryption · Instant payment confirmation</span>
                  </div>
                  <PaymentLogosStrip />
                </div>
              </div>
            )}

            {/* ================= TAB 2: UPI & QR SCAN ================= */}
            {activeTab === 'upi' && (
              <div className="space-y-6 animate-fadeIn">
                <div className="flex flex-col md:flex-row items-center gap-6 sm:gap-8">
                  {/* QR Code Container */}
                  <div className="flex flex-col items-center justify-center bg-slate-50 p-5 rounded-2xl border border-slate-200 shrink-0 w-full sm:w-auto">
                    <div className="p-3 bg-white rounded-2xl shadow-sm border border-slate-200">
                      <img
                        src={paymentData.qrUrl}
                        alt="GoRido UPI Payment QR Code"
                        width="200"
                        height="200"
                        className="w-48 h-48 sm:w-52 sm:h-52 object-contain"
                      />
                    </div>
                    <span className="mt-3 text-xs font-semibold text-slate-600 text-center">
                      Scan using Google Pay, PhonePe, Paytm, or BHIM
                    </span>
                  </div>

                  {/* UPI ID & Mobile Details */}
                  <div className="flex-1 w-full space-y-3.5">
                    <div>
                      <span className="text-[10px] font-bold uppercase tracking-wider text-primary block mb-1">
                        Fast &amp; Direct
                      </span>
                      <h2 className="text-lg sm:text-xl font-bold text-slate-900">
                        Scan QR Code or Pay via UPI ID
                      </h2>
                      <p className="text-xs text-slate-500 mt-1 leading-relaxed">
                        Transfers via UPI are free of charge, instant, and directly credited to GoRido Premium Cabs.
                      </p>
                    </div>

                    {/* UPI ID (VPA) */}
                    <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 flex items-center justify-between gap-2">
                      <div className="min-w-0">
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
                        {copiedKey === 'upi' ? <Check size={13} /> : <Copy size={13} />}
                        <span>{copiedKey === 'upi' ? 'Copied' : 'Copy UPI'}</span>
                      </button>
                    </div>

                    {/* UPI Phone Number */}
                    <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 flex items-center justify-between gap-2">
                      <div className="min-w-0">
                        <span className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                          UPI Registered Mobile Number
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
                        {copiedKey === 'mobile' ? <Check size={13} /> : <Copy size={13} />}
                        <span>{copiedKey === 'mobile' ? 'Copied' : 'Copy No.'}</span>
                      </button>
                    </div>

                    {/* WhatsApp confirmation CTA */}
                    <a
                      href={`https://api.whatsapp.com/send?phone=${paymentData.whatsappPhone}&text=${encodeURIComponent(
                        'Hi GoRido, I have transferred the payment via UPI. Please find the payment screenshot attached for confirmation.'
                      )}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full py-3 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs sm:text-sm font-bold transition-all flex items-center justify-center gap-2 shadow-sm cursor-pointer mt-2"
                    >
                      <MessageCircle size={16} />
                      <span>Share Screenshot on WhatsApp</span>
                    </a>
                  </div>
                </div>
              </div>
            )}

            {/* ================= TAB 3: DIRECT BANK TRANSFER ================= */}
            {activeTab === 'bank' && (
              <div className="space-y-6 animate-fadeIn">
                <div className="flex items-center justify-between pb-3 border-b border-slate-100">
                  <div>
                    <span className="text-[10px] font-bold uppercase tracking-wider text-primary block">
                      Direct Bank Transfer
                    </span>
                    <h2 className="text-lg sm:text-xl font-bold text-slate-900">
                      NEFT / RTGS / IMPS Account Details
                    </h2>
                  </div>
                  <span className="text-[11px] font-semibold text-blue-700 bg-blue-50 px-2.5 py-1 rounded-lg border border-blue-200">
                    Current Account
                  </span>
                </div>

                {/* Bank Details Rows */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {/* Account Name */}
                  <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 flex items-center justify-between gap-2">
                    <div className="min-w-0">
                      <span className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                        Beneficiary Name
                      </span>
                      <span className="text-xs sm:text-sm font-extrabold text-slate-900 truncate block select-all">
                        {paymentData.bank.accountName}
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={() => copyToClipboard(paymentData.bank.accountName, 'accName')}
                      className={`px-2.5 py-1.5 rounded-lg text-xs font-bold transition-all flex items-center gap-1 cursor-pointer shrink-0 ${
                        copiedKey === 'accName'
                          ? 'bg-emerald-600 text-white'
                          : 'bg-white border border-slate-200 hover:border-primary text-slate-700 hover:text-primary'
                      }`}
                    >
                      {copiedKey === 'accName' ? <Check size={12} /> : <Copy size={12} />}
                      <span>{copiedKey === 'accName' ? 'Copied' : 'Copy'}</span>
                    </button>
                  </div>

                  {/* Account Number */}
                  <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 flex items-center justify-between gap-2">
                    <div className="min-w-0">
                      <span className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                        Account Number
                      </span>
                      <span className="text-xs sm:text-base font-extrabold text-slate-900 font-mono tracking-wider truncate block select-all">
                        {paymentData.bank.accountNumber}
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={() => copyToClipboard(paymentData.bank.accountNumber, 'accNum')}
                      className={`px-2.5 py-1.5 rounded-lg text-xs font-bold transition-all flex items-center gap-1 cursor-pointer shrink-0 ${
                        copiedKey === 'accNum'
                          ? 'bg-emerald-600 text-white'
                          : 'bg-white border border-slate-200 hover:border-primary text-slate-700 hover:text-primary'
                      }`}
                    >
                      {copiedKey === 'accNum' ? <Check size={12} /> : <Copy size={12} />}
                      <span>{copiedKey === 'accNum' ? 'Copied' : 'Copy'}</span>
                    </button>
                  </div>

                  {/* IFSC Code */}
                  <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 flex items-center justify-between gap-2">
                    <div className="min-w-0">
                      <span className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                        IFSC Code
                      </span>
                      <span className="text-xs sm:text-base font-extrabold text-slate-900 font-mono tracking-wider truncate block select-all">
                        {paymentData.bank.ifsc}
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={() => copyToClipboard(paymentData.bank.ifsc, 'ifsc')}
                      className={`px-2.5 py-1.5 rounded-lg text-xs font-bold transition-all flex items-center gap-1 cursor-pointer shrink-0 ${
                        copiedKey === 'ifsc'
                          ? 'bg-emerald-600 text-white'
                          : 'bg-white border border-slate-200 hover:border-primary text-slate-700 hover:text-primary'
                      }`}
                    >
                      {copiedKey === 'ifsc' ? <Check size={12} /> : <Copy size={12} />}
                      <span>{copiedKey === 'ifsc' ? 'Copied' : 'Copy'}</span>
                    </button>
                  </div>

                  {/* Bank & Branch */}
                  <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 flex items-center justify-between gap-2">
                    <div className="min-w-0">
                      <span className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                        Bank &amp; Branch
                      </span>
                      <span className="text-xs sm:text-sm font-extrabold text-slate-900 truncate block">
                        {paymentData.bank.bankName} ({paymentData.bank.branch})
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={() => copyToClipboard(paymentData.bank.bankName, 'bankName')}
                      className={`px-2.5 py-1.5 rounded-lg text-xs font-bold transition-all flex items-center gap-1 cursor-pointer shrink-0 ${
                        copiedKey === 'bankName'
                          ? 'bg-emerald-600 text-white'
                          : 'bg-white border border-slate-200 hover:border-primary text-slate-700 hover:text-primary'
                      }`}
                    >
                      {copiedKey === 'bankName' ? <Check size={12} /> : <Copy size={12} />}
                      <span>{copiedKey === 'bankName' ? 'Copied' : 'Copy'}</span>
                    </button>
                  </div>
                </div>

                {/* Transfer Remarks Instructions */}
                <div className="p-4 rounded-xl bg-amber-50/80 border border-amber-200 text-xs text-amber-900 space-y-1">
                  <span className="font-bold flex items-center gap-1.5 text-amber-900">
                    <Info size={14} className="shrink-0 text-amber-700" />
                    Transfer Remarks Instructions:
                  </span>
                  <p className="text-[11px] leading-relaxed text-amber-800">
                    Please mention your <strong>Booking / Estimate ID</strong> or your registered mobile number in the remarks when initiating NEFT/RTGS/IMPS transfer.
                  </p>
                </div>

                {/* WhatsApp confirmation CTA */}
                <a
                  href={`https://api.whatsapp.com/send?phone=${paymentData.whatsappPhone}&text=${encodeURIComponent(
                    'Hi GoRido, I have transferred the payment via Bank IMPS/NEFT. Please find the payment screenshot attached for confirmation.'
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-3.5 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs sm:text-sm font-bold transition-all flex items-center justify-center gap-2 shadow-sm cursor-pointer"
                >
                  <MessageCircle size={16} />
                  <span>Share Transfer Screenshot on WhatsApp</span>
                </a>
              </div>
            )}

          </div>
        </div>

        {/* Security & Assistance Footer Notice */}
        <div className="mt-8 p-5 rounded-2xl bg-white border border-slate-200 text-center text-xs text-slate-500 shadow-xs">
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
