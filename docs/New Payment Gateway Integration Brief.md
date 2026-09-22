# GoRido Payment Gateway — Technical Documentation

**For:** New payment gateway onboarding call  
**Product:** GoRido (not ProRido)  
**Urgency:** Documentation requested for a call **tomorrow**  
**Sources:** Voice notes (`payment1` + `payment2.txt`)

---

## 1. What they asked for

| # | Ask | Needed by |
| --- | --- | --- |
| 1 | Platform GoRido is built on, and how to integrate | Gateway onboarding form |
| 2 | Integration option to give them (not WordPress) | Same |
| 3 | Capture mode: **manual** (up to 24h hold) or **automated** (instant capture) | Same — **decision pending** |
| 4 | Documentation: how payment is configured, and the technology | Call tomorrow |

**ProRido** is WordPress. **GoRido is not.** Do not register GoRido as a WordPress / WooCommerce site.

---

## 2. Technology (what to tell them)

| Layer | GoRido | ProRido (out of scope) |
| --- | --- | --- |
| Type | Custom website | WordPress |
| Frontend | React 19 + Vite | WordPress theme / plugins |
| Backend | Node.js + Express | WordPress / PHP |
| Database | MongoDB (Mongoose) | WordPress DB |
| Payments today | **Razorpay** — Orders API + Checkout JS + webhooks | Separate WP flow |
| Currency | INR | INR |

**Form answer (copy-paste):**

> Custom website. Node.js backend + React frontend. Not WordPress. Integration type: **Custom / REST API + Checkout SDK + Webhooks.**

---

## 3. How payment is configured today (Razorpay)

### 3.1 Checkout path

1. Customer completes booking on the React site and chooses **Pay Online**.
2. Backend creates a Razorpay **order** (`POST /api/payment/create-order`).
3. Frontend opens **Razorpay Checkout** (`checkout.js`) with that `order_id`.
4. Customer pays via UPI / cards / netbanking.
5. Frontend sends payment ids + signature to `POST /api/payment/verify`.
6. Server verifies HMAC; on success, booking = **paid** + **confirmed**.
7. Razorpay also posts to `POST /api/payment/webhook` (`payment.captured` / `payment.failed`).

```
React checkout
    → POST /api/payment/create-order     (Node creates gateway order)
    → Razorpay Checkout JS
    → POST /api/payment/verify           (signature check)
    → POST /api/payment/webhook          (capture / fail from gateway)
    → Booking marked paid / confirmed
```

### 3.2 Our APIs

| Method | Endpoint | Role |
| --- | --- | --- |
| `POST` | `/api/payment/create-order` | Create order (amount in paise, INR, booking id in notes) |
| `POST` | `/api/payment/verify` | Verify payment signature after checkout |
| `POST` | `/api/payment/webhook` | Server-to-server capture / failure |
| `GET` | `/api/payment/transactions` | Admin payment log |

### 3.3 Server config (names only — never send live secrets)

| Variable | Purpose |
| --- | --- |
| `RAZORPAY_KEY_ID` | Public checkout key |
| `RAZORPAY_KEY_SECRET` | Server order + signature verify |
| `RAZORPAY_WEBHOOK_SECRET` | Webhook HMAC |

Code: `server/controllers/paymentController.js`, `server/routes/paymentRoutes.js`, `client/src/pages/Booking.jsx`.

### 3.4 Capture mode in production today

**Automated capture.** Money is taken on successful payment. Webhook event used: `payment.captured`. There is **no** 24-hour manual capture in the current app.

---

## 4. How a new gateway should integrate (same methodology)

Give them this as the integration option:

1. Tick **Custom / API / Others** — not WordPress, Shopify, or WooCommerce.
2. Provide **Orders (or equivalent) API**, **Checkout / JS / redirect**, and **webhooks**.
3. We will:
   - Create the order from **Node.js**
   - Open checkout on **React**
   - Verify the payment on our server
   - Confirm booking from **webhook** (source of truth)
4. We need from them: Key ID, Key Secret, Webhook secret, **sandbox + live**, INR, webhook event list.

---

## 5. Manual vs automated capture (they must choose)

| | Automated | Manual (24h) |
| --- | --- | --- |
| What happens | Pay → money taken immediately | Pay → **authorise / hold**; we capture later (up to 24 hours) |
| Booking UX today | Matches current GoRido | **Not built** — needs admin Capture + timeout |
| Use when | Instant confirmed bookings | Hold until trip is accepted / cancel without a full refund |

**Recommendation:** keep **automated** unless ops explicitly wants a 24-hour hold.

---

## 6. Reply for the gateway (and for tomorrow’s call)

> GoRido is a custom React + Node.js application, not WordPress. ProRido is WordPress and is a different product.  
> Please set up **custom API integration**: create-order, checkout/SDK, payment verify, and webhooks.  
> Currency: INR. Current live gateway: Razorpay with **auto-capture**.  
> Capture mode for the new gateway: **Automated** *(change to Manual — 24h hold if you decide otherwise)*.  
> We will not use a WordPress or WooCommerce plugin for GoRido.

---

## 7. Still needed before / on the call

- [ ] Name of the **new** payment gateway  
- [ ] Capture: **automated** or **manual 24h**  
- [ ] Sandbox keys + webhook secret  
- [ ] Confirm GoRido only (not ProRido)

---

## 8. Voice-note wording

**Payment 1**  
GoRido platform + how to integrate (ProRido is WordPress). Methodology and integration option. Manual capturing (delay 24 hours) vs automated (auto-captured).

**Payment 2**  
Send documentation of the payment gateway: how it is configured and what technology it uses — urgently, call with them tomorrow.
