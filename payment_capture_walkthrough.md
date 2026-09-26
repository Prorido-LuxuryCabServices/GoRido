# 24-Hour Payment Hold & Capture — Client Walkthrough
### GoRido Mobility Solutions | Payment Gateway Setup

---

## 🎯 The Problem We're Solving

> **Current situation (before this change):**
> A customer books a ₹50,000 trip and pays by card.
> The money **instantly settles** to GoRido's account.
> If that customer calls 2 hours later and says "I want to cancel" —
> GoRido has to **refund ₹50,000** and Razorpay charges a **refund fee** on top.
>
> **After this change:**
> The ₹50,000 is **held** for 24 hours (not settled yet).
> If the customer cancels within 24 hours → money goes back to customer **with zero charges**.
> After 24 hours → money settles to GoRido automatically.

---

## 🔄 The Full Flow — Step by Step

### STEP 1 — Customer Books & Pays
```
Customer visits gorido.in
  → Selects trip (e.g. Delhi to Agra, ₹4,500)
  → Clicks "Pay Now"
  → Enters card details (Visa / Mastercard / Amex / Diners)
  → Clicks "Confirm Payment"
```

**What happens behind the scenes:**
- Razorpay receives the card details
- Razorpay contacts the customer's bank
- Bank says: *"OK, I will HOLD ₹4,500 on this card"*
- Money is **blocked** from the customer's account (they can see it as a pending charge)
- But the money has **NOT moved** to GoRido yet
- Razorpay sends a signal to GoRido's system: *"Payment authorized ✅"*

---

### STEP 2 — GoRido's System Records the Hold
```
GoRido Backend receives the signal:
  → Booking status      → "Confirmed"
  → Payment status      → "Paid"
  → Capture status      → "Authorized" (money is held, not settled)
  → Authorized at       → timestamp recorded (e.g. 25 Sep 2026, 2:00 PM)
```

The customer gets a **booking confirmation** — their booking is confirmed and their seat is reserved.

---

### STEP 3 — The 24-Hour Window (Grace Period)

```
┌─────────────────────────────────────────────────────────┐
│                    24-HOUR WINDOW                       │
│                                                         │
│  2:00 PM  ──────────────────────────  2:00 PM           │
│  Day 1                                Day 2             │
│                                                         │
│  ◀──────────── FREE CANCELLATION ZONE ─────────────▶   │
│                                                         │
│  If customer cancels here → ₹0 charges to GoRido       │
│  If no cancellation → money auto-captures at Day 2      │
└─────────────────────────────────────────────────────────┘
```

**During this window:**
- Customer's ₹4,500 is still held on their card
- GoRido can **void the hold** (release) at any time — completely free
- No money has moved yet, so no refund fee applies

---

### STEP 4 — Two Possible Outcomes

#### ✅ Scenario A: No Cancellation (Normal booking)
```
After 24 hours pass...

Our system (the cron job) runs automatically every hour.
It checks: "Are there any authorized payments older than 24 hours?"
It finds this booking → calls Razorpay API → CAPTURE ₹4,500
Money moves from customer's bank → GoRido's account
Booking status stays: Confirmed ✅
```

#### ❌ Scenario B: Customer Cancels Within 24 Hours
```
Customer calls GoRido support within 24 hours
Admin goes to dashboard → Manage Bookings → Cancel booking
System sends "void" signal to Razorpay
Razorpay releases the hold on customer's card
Customer sees the pending charge disappear from their account
GoRido pays: ₹0 in refund fees
```

---

### STEP 5 — The Cron Job (The Automation Engine)

This is the code that was just implemented. It runs **automatically, every hour, 24×7** on GoRido's server.

```
Every hour, at the top of the hour:
  ┌─────────────────────────────────────────────┐
  │  CRON JOB RUNS                              │
  │                                             │
  │  1. Look in database for bookings where:    │
  │     • Payment = "authorized"                │
  │     • Authorized more than 24 hours ago     │
  │     • Payment method = Card (Razorpay)      │
  │                                             │
  │  2. For each matching booking:              │
  │     → Call Razorpay: "Capture this payment" │
  │     → Update DB: status = "captured"        │
  │     → Log the result                        │
  │                                             │
  │  3. Print summary:                          │
  │     "Captured: 3 | Skipped: 0 | Failed: 0" │
  └─────────────────────────────────────────────┘
```

**No one has to do anything manually.** It runs by itself, every single hour.

---

## 💳 UPI vs Cards — What's Different?

| | UPI (PhonePe, GPay, etc.) | Cards (Visa, Mastercard, Amex, Diners) |
|---|---|---|
| **Settlement** | Instant — cannot be held | Can be held for 24 hours |
| **Refund fee** | ₹0 always (UPI is free) | High MDR if settled, ₹0 if voided within 24h |
| **24h hold possible?** | ❌ No — not technically possible | ✅ Yes — this is what we implemented |
| **Action needed** | None | Enable Manual Capture on Razorpay Dashboard |

> **In simple words:** UPI customers already get free refunds (zero charges). So the 24h hold only needs to apply to card customers — and that's exactly what we built.

---

## 🖥️ What Was Built in Code

### New File Created:
**`server/services/captureService.js`**
- Runs every 60 minutes automatically
- Finds all card payments authorized 24+ hours ago
- Calls Razorpay's capture API for each one
- Updates the booking record in database
- Logs everything for audit trail

### Files Updated:
**`server/server.js`** — Added 2 lines to start the scheduler when the server boots

**`server/.env`** — Added `PAYMENT_CAPTURE_MODE=manual_hold` to activate the system

---

## ⚙️ What Razorpay Needs to Do (One-Time Setup)

This is the **only action that cannot be done in code** — it must be done on the Razorpay Dashboard:

```
Razorpay Dashboard
  → Settings
    → Payment Capture
      → Change from "Automatic" to "Manual"
                                    ▲
                            THIS ONE TOGGLE
                         activates everything
```

**This is what the conference call with Razorpay is for.**
The Razorpay SPOC (relationship manager) will:
1. Log into GoRido's merchant account
2. Switch capture mode to Manual
3. Confirm which card types support auth-hold on GoRido's account
4. Run a test transaction together to verify

---

## 📊 Real Example: ₹10,000 Booking

| Time | Event | Money Status |
|---|---|---|
| Day 1, 10:00 AM | Customer pays ₹10,000 by Visa card | Held on customer's card |
| Day 1, 11:00 AM | Cron job runs — 1 hour old, skip | Still held |
| Day 1, 2:00 PM | Customer calls, wants to cancel | Admin voids → ₹10,000 released, GoRido pays ₹0 |

*OR if customer does NOT cancel:*

| Time | Event | Money Status |
|---|---|---|
| Day 1, 10:00 AM | Customer pays ₹10,000 by Visa card | Held on customer's card |
| Day 2, 10:00 AM | 24 hours pass | Still held |
| Day 2, 11:00 AM | Cron job runs — finds this booking | Captured → ₹10,000 moves to GoRido's account |

---

## 🔒 Safety & Audit Trail

Every capture attempt is logged with:
- Booking ID
- Payment ID
- Amount captured
- Time of capture
- Success / Failure reason

The admin panel (`Manage Payments`) shows all these records.

---

## ✅ Summary — What Changes After This Setup

| Before | After |
|---|---|
| Every card payment settles instantly | Card payments held for 24 hours |
| Refund = money movement + fees | Cancel within 24h = zero fees |
| Manual work needed to refund | System handles everything automatically |
| High refund costs on large bookings | Safe window to cancel before any cost |

---

> **Bottom line for the client:**
> *"If any customer wants to cancel within 24 hours of booking, GoRido pays zero. After 24 hours, the money automatically settles to your account. You don't have to do anything — the system runs by itself, every hour."*
