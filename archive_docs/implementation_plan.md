# Implementation Plan: Payment Gateway Architecture & Inquiry Estimate Workflow

Strictly aligned with the Founder Requirements Brief and user specifications:
- **Supported Gateways Only:** **Razorpay**, **PhonePe**, **GPay (UPI)**, and **OpenBook** (removed all others like Cashfree, PayU, Stripe).
- **ADM-05 Lead Workflow:** Inquiry CRM $\rightarrow$ Generate & Send Estimate $\rightarrow$ Customer Pay Now Link $\rightarrow$ Confirmed Booking with GST Invoice.
- **HOME-10 Payment Trust:** Visual payment logos (UPI, PhonePe, GPay, OpenBook, RuPay, Visa, Mastercard, NetBanking) on checkout and homepage.
- **Capture Modes:** Automated capture (default) + Manual 24h authorization hold support.

---

## User Review Required

> [!IMPORTANT]
> **Gateway Lineup:**
> We will configure the payment router to support:
> 1. **Razorpay** (Cards, NetBanking, UPI)
> 2. **PhonePe** (Direct UPI / PG integration)
> 3. **Google Pay (GPay)** (Direct UPI Intent & Flow)
> 4. **OpenBook** (Open.money payment gateway & invoicing)
> All other gateways (PayU, Cashfree, Stripe) have been excluded as requested.

---

## Proposed Changes

### 1. Backend Payment Models & Unified Gateway Router

#### [MODIFY] [`server/models/Booking.js`](file:///c:/Users/SKY/Desktop/CarRental-fullstack-main/server/models/Booking.js)
- Update `paymentMethod` and `paymentGateway` enums to:
  `["razorpay", "phonepe", "gpay", "openbook", "pay_on_pickup", "offline"]`.
- Add transaction fields: `gatewayOrderId`, `gatewayPaymentId`, `gatewaySignature`, `captureMode` (`automated` | `manual_hold`), `captureStatus` (`authorized` | `captured` | `refunded`).

#### [MODIFY] [`server/controllers/paymentController.js`](file:///c:/Users/SKY/Desktop/CarRental-fullstack-main/server/controllers/paymentController.js)
- Implement unified order creation dispatching to the selected provider:
  - **Razorpay:** Orders API (existing, robust).
  - **PhonePe:** Standard Merchant API order creation.
  - **GPay (UPI):** UPI collect/intent payload generator.
  - **OpenBook (Open.money):** Open Payment Token & Order Creation API.
- Implement unified verification and webhook handler for Razorpay, PhonePe, and OpenBook.
- Support Admin "Capture" for held transactions within 24 hours.

#### [MODIFY] [`server/routes/paymentRoutes.js`](file:///c:/Users/SKY/Desktop/CarRental-fullstack-main/server/routes/paymentRoutes.js)
- Add `/api/payment/gateways` to return active gateways and public keys.
- Add `/api/payment/create-order` supporting `gateway` parameter (`razorpay` | `phonepe` | `gpay` | `openbook`).
- Add `/api/payment/verify` supporting signature checks for the active gateways.

---

### 2. Inquiry-to-Estimate Workflow (ADM-05)

#### [MODIFY] [`server/models/Enquiry.js`](file:///c:/Users/SKY/Desktop/CarRental-fullstack-main/server/models/Enquiry.js)
- Add estimate fields:
  - `estimateAmount`: Number
  - `estimateDetails`: String
  - `estimateToken`: String (unique URL token)
  - `estimateStatus`: `["pending", "sent", "accepted", "paid", "expired"]`
  - `convertedBookingId`: ObjectId referencing `Booking`

#### [MODIFY] [`server/controllers/enquiryController.js`](file:///c:/Users/SKY/Desktop/CarRental-fullstack-main/server/controllers/enquiryController.js)
- `generateEstimate`: Admin enters quote, generates secure public token and pre-filled WhatsApp/Email message.
- `getEstimateByToken`: Public endpoint for the customer to view quote details.
- `convertEstimateToBooking`: Triggered when customer completes payment, creating a `Booking` record marked as `paid` and generating an invoice.

---

### 3. Frontend Checkout UI & Trust Badges (HOME-10 & BOOK-09)

#### [MODIFY] [`client/src/pages/Booking.jsx`](file:///c:/Users/SKY/Desktop/CarRental-fullstack-main/client/src/pages/Booking.jsx)
- **Visual Gateway & Trust Selector:**
  - Online payment options showcasing **Razorpay**, **PhonePe**, **GPay**, and **OpenBook**.
  - Crisp, relatable payment badges (UPI, GPay, PhonePe, Paytm, RuPay, Visa, Mastercard, NetBanking).
  - Clear toggle between:
    - *Pay Online (Instant UPI / PhonePe / GPay / Cards / OpenBook)*
    - *Pay Cash or UPI to Driver on Pickup (Zero Advance)*

#### [NEW] [`client/src/pages/EstimatePayment.jsx`](file:///c:/Users/SKY/Desktop/CarRental-fullstack-main/client/src/pages/EstimatePayment.jsx)
- Public customer page `/pay-estimate/:token`:
  - Shows trip proposal, car category, dates, and itemized fare.
  - One-click "Pay with Razorpay / PhonePe / GPay / OpenBook" button.
  - Redirects to `/booking-confirmation/:bookingId` upon success.

#### [MODIFY] [`client/src/App.jsx`](file:///c:/Users/SKY/Desktop/CarRental-fullstack-main/client/src/App.jsx)
- Register route `/pay-estimate/:token`.

---

### 4. Admin Management (ADM-05 & Payments)

#### [MODIFY] [`client/src/pages/owner/ManageEnquiries.jsx`](file:///c:/Users/SKY/Desktop/CarRental-fullstack-main/client/src/pages/owner/ManageEnquiries.jsx)
- Add "Send Estimate" button in enquiry modal:
  - Fill proposed price, pickup/drop, and service.
  - Copy estimate link or share directly via WhatsApp.
  - Real-time indicator when estimate is viewed or paid.

#### [MODIFY] [`client/src/pages/owner/ManagePayments.jsx`](file:///c:/Users/SKY/Desktop/CarRental-fullstack-main/client/src/pages/owner/ManagePayments.jsx)
- Gateway configuration tab: toggle active status of Razorpay, PhonePe, GPay, OpenBook.
- Transaction list displaying gateway used, transaction ID, capture status, and one-click capture for authorizations.

---

## Verification Plan

### Automated Verification
- `npm run build` in `client/` to verify zero compile or bundle errors.
- Test endpoint health with mock payloads for order creation and verification.

### Manual Verification
1. **Checkout Gateway Test:** Navigate to `/booking`, reach Step 2, test selecting Razorpay, PhonePe, GPay, OpenBook, and Pay on Pickup.
2. **Inquiry Estimate Test:** Create estimate in `/owner/enquiries`, open `/pay-estimate/:token`, simulate payment, and verify it converts to a booking with invoice in `/owner/bookings`.
