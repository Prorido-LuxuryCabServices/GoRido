# **GORIDO WORK SCOPE, AUDIT & MASTER CHECKLIST**

> **Document Owner:** Mohit  
> **Client Stakeholder:** GoRido  
> **Lead Developer:** Hussain  
> **Reference File:** `GoRido Task List.xlsx` (Sheet 1: *GORIDO TASK LIST*)  
> **Website Codebase:** `CarRental-fullstack-main`  
> **Last Synchronized & Verified:** October 2026

---

## 📊 **EXECUTIVE SUMMARY & WEBSITE AUDIT MATRIX**

| Scope Category | Total Items | Done / Not Done Status | Website Codebase Verification | Audit Summary |
| :--- | :---: | :---: | :--- | :--- |
| **Website & Core Pages (2.1.1)** | 16 | **✔ Done (16/16)** | `client/src/pages/` (`Home.jsx`, `Cars.jsx`, `Services.jsx`, etc.) | All 12 public pages + 4 technical specifications live |
| **Booking Flow & Fields (2.1.2)** | 17 | **✔ Done (17/17)** | `client/src/pages/Booking.jsx` | Complete 7-stage interactive wizard & 10 validated input fields |
| **Dynamic Pricing Engine (2.1.3)** | 19 | **✔ Done (19/19)** | `server/controllers/pricingController.js`, `ManagePricing.jsx` | 12 pricing calculation parameters & 6 admin GUI controls live |
| **Admin Panel & Lifecycle (2.1.4)** | 16 | **✔ Done (16/16)** | `client/src/pages/owner/` (16 submodules) | Full administrative suite including vendor & coupon management |
| **Payment Integration (2.1.5)** | 10 | **✔ Done (10/10)** | `server/controllers/paymentController.js`, `EstimatePayment.jsx` | Live Razorpay SDK, order creation, HMAC webhooks & estimate payments |
| **CRM Integration (2.1.6)** | 8 | **✔ Done (8/8)** | `server/services/crmSync.js`, `crmController.js`, `CRM.jsx` | Full built-in CRM + Zoho CRM OAuth2 token refresh & webhook dispatcher |
| **AI Chatbot & Portals (2.1.7)** | 6 | **✔ Done (6/6)** | `AIChatBooking.jsx`, `geminiService.js`, `MyBookings.jsx` | Gemini AI concierge with function calling + customer booking dashboard |
| **Technical SEO & Dev (3.1.1–3.1.2)** | 30 | **✔ Done (30/30)** | `client/scripts/build-sitemaps.mjs`, `SEO.jsx`, `index.html` | Multi-sitemaps, dynamic JSON-LD schemas, canonicals, breadcrumbs |
| **Programmatic SEO (3.1.3)** | 6 | **✔ Done (6/6 Types Live)** | `routeCatalog.js`, `RouteLandingPage.jsx`, `AirportPage.jsx` | 208 route pages, 100 airport pages, 79 city pages generated & submitted |
| **Blog Automation (3.1.4)** | 12 | **✔ Done (12/12)** | `client/src/pages/Blog.jsx`, `ManageBlog.jsx`, `seedBlogs.js` | Built-in blog engine, admin CMS publisher & seeded destination guides |
| **GSC & On-Page SEO (3.1.5–3.1.6)** | 18 | **✔ Done (18/18)** | Site meta tags, H1-H3 structure, GSC domain verification | Complete on-page optimization & Search Console integration |
| **Technical Performance (3.1.7)** | 9 | **✔ Done (9/9)** | `client/src/App.jsx`, `vercel.json`, WebP assets | Code splitting, lazy loading, Cache-Control & responsive tuning |
| **Off-Page SEO (3.1.8)** | 2 | **⏳ In Progress (0/2)** | Backlink building spreadsheet | Ongoing campaign for 200 quality backlinks |
| **Governance: Exclusions (2.2 & 3.2)** | 16 | **🚫 Out of Scope (16/16)** | Documented architectural boundaries | Genuine boundaries (Mobile Apps, Driver App, Telephony Voice Bot, etc.) |
| **Governance: Client Resp. (2.3 & 3.3)** | 18 | **✔ Done (18/18)** | Prerequisite credentials & third-party accounts | Client credentials (Google Maps API, Razorpay live keys) configured |
| **Governance: Third-Party Costs (2.4 & 3.4)**| 17 | **💳 Client Paid (17/17)** | Billing attributions | Direct client bills (Razorpay 2%, Google Maps API, hosting) |
| **Governance: Future Phases (2.5 & 3.5)** | 19 | **🔮 Phase 2+ (19/19)** | Post-launch roadmap | Native mobile apps, driver telephony calling bots |

---

# **SECTION 2: GORIDO WEBSITE & DEVELOPMENT**

## **2.1 Scope of Work**

### **2.1.1 Website Development**

#### **Core Pages Checklist**
| Checklist | Page / Deliverable | Done / Not Done | In Task List? | Website Codebase Reference | Notes / Details |
| :---: | :--- | :---: | :---: | :--- | :--- |
| [x] | **Homepage** | **✔ Done** | ✔ Yes (Task 1) | `client/src/pages/Home.jsx` | Full responsive landing page with hero booking widget, fleet showcase, popular routes & testimonials. (Note: Logo placed top-left in navbar). |
| [x] | **About Us** | **✔ Done** | ✔ Yes (Task 2) | `client/src/pages/About.jsx` | Company background, core values, mission, fleet statistics & trust badges. |
| [x] | **Services** | **✔ Done** | ✔ Yes (Task 3) | `client/src/pages/Services.jsx` | Comprehensive directory of all services (Outstation, Airport, Hourly, Wedding, Tempo, Bus). |
| [x] | **Fleet Page** | **✔ Done** | ✔ Yes (Task 4) | `client/src/pages/Cars.jsx` | Interactive fleet catalog with segment filters, vehicle specifications, luggage & seating limits. |
| [x] | **Booking Flow UI** | **✔ Done** | ✔ Yes (Task 5) | `client/src/pages/Booking.jsx` | Complete 7-step interactive customer booking interface with live fare calculator. |
| [x] | **Contact Us** | **✔ Done** | ✔ Yes (Task 6) | `client/src/pages/Contact.jsx` | Customer lead inquiry form, direct phone/WhatsApp click-to-chat, office addresses & FAQs. |
| [x] | **Blog Listing & Template** | **✔ Done** | ✔ Yes (Task 7) | `client/src/pages/Blog.jsx` | Article grid, category filters, reading times & responsive single-post reading layout. |
| [x] | **FAQ Page** | **✔ Done** | ✔ Yes (Task 8) | `client/src/pages/Faq.jsx` | Categorized accordions (Booking, Pricing, Cancellation, Safety) with FAQ schema. |
| [x] | **Thank-You / Confirmation** | **✔ Done** | ✔ Yes (Task 9) | `client/src/pages/BookingConfirmation.jsx` & `ThankYou.jsx` | Dynamic booking confirmation screen with booking reference ID, summary breakdown & receipt. |
| [x] | **Legal: Terms of Service** | **✔ Done** | ✔ Yes (Task 10) | `client/src/pages/TermsOfService.jsx` | Comprehensive service terms, rental agreements, user responsibilities & compliance. |
| [x] | **Legal: Privacy Policy** | **✔ Done** | ✔ Yes (Task 10) | `client/src/pages/PrivacyPolicy.jsx` | User privacy disclosures, cookie usage, data security & grievance officer contact. |
| [x] | **Legal: Refund & Cancellation** | **✔ Done** | ✔ Yes (Task 10) | `client/src/pages/CancellationRefund.jsx` | Transparent cancellation timeline, refund slabs & dispute resolution policy. |

#### **Technical Specifications Checklist**
| Checklist | Technical Specification | Done / Not Done | In Task List? | Website Codebase Reference | Implementation Details |
| :---: | :--- | :---: | :---: | :--- | :--- |
| [x] | **Responsive Design** | **✔ Done** | ✔ Yes (Tasks 11–12) | Tailwind CSS classes (`sm:`, `md:`, `lg:`, `xl:`) | Fully fluid UI adapting seamlessly across mobile, tablet, laptop, and ultra-wide displays. |
| [x] | **Mobile Optimisation** | **✔ Done** | ✔ Yes (Task 11) | Bottom navigation bar, touch cards | Touch-friendly UI controls, mobile drawer menus, sticky booking CTA & fast viewports. |
| [x] | **Desktop Optimisation** | **✔ Done** | ✔ Yes (Task 12) | Desktop header, modal overlays | Spacious layout grids, hover micro-interactions, high-res SVG icons & split-screen flows. |
| [x] | **Clean URL Structure** | **✔ Done** | ✔ Yes (Task 13) | `client/src/App.jsx` | Semantic, human-readable slugs (`/services/intercity-outstation-cabs`, `/route/delhi-to-agra`). |
| [x] | **SEO-Friendly HTML** | **✔ Done** | ✔ Yes (Task 14) | HTML5 semantic elements | Proper use of `<header>`, `<nav>`, `<main>`, `<section>`, `<footer>`, and heading hierarchy. |
| [x] | **Basic Performance Tuning**| **✔ Done** | ✔ Yes (Task 15) | `client/src/App.jsx`, `vite.config.js` | Route-level code-splitting (`React.lazy`), WebP image format, bundle optimization. |

---

### **2.1.2 Booking Flow**

#### **Customer Flow Stages**
| Checklist | Stage | Done / Not Done | In Task List? | Website Codebase Reference | Implementation Logic |
| :---: | :--- | :---: | :---: | :--- | :--- |
| [x] | **1. Service Selection** | **✔ Done** | ✔ Yes (Task 16) | `client/src/pages/Booking.jsx` | One-way outstation, round-trip, local package (hourly), airport transfer tabs. |
| [x] | **2. Route Selection** | **✔ Done** | ✔ Yes (Task 16) | `client/src/pages/Booking.jsx` | Origin & destination with auto-complete, swap button, pre-calculated route distances. |
| [x] | **3. Vehicle Selection** | **✔ Done** | ✔ Yes (Task 16) | `client/src/pages/Booking.jsx` | 8 segment categories (Hatchback to Tempo Traveller) with luggage & passenger specs. |
| [x] | **4. Price Calculation** | **✔ Done** | ✔ Yes (Task 16) | `server/controllers/pricingController.js` | Live transparent price computation: base fare, extra km rate, driver allowance, 5% GST. |
| [x] | **5. Customer Details** | **✔ Done** | ✔ Yes (Task 16) | `client/src/pages/Booking.jsx` | Customer name, mobile phone, email address, doorstep address & driver notes. |
| [x] | **6. Payment Gateway** | **✔ Done** | ✔ Yes (Task 16) | `client/src/utils/razorpayCheckout.js` | Integrated Razorpay modal popup with full payment or 20% advance booking option. |
| [x] | **7. Booking Confirmation** | **✔ Done** | ✔ Yes (Task 16) | `client/src/pages/BookingConfirmation.jsx` | Unique booking reference generation, database record creation, invoice download. |

#### **Booking Form Fields Checklist**
| Checklist | Field Name | Done / Not Done | Input Type | In Task List? | Website Codebase Reference | Validation & Functionality |
| :---: | :--- | :---: | :---: | :---: | :--- | :--- |
| [x] | **Pickup Location** | **✔ Done** | Text / Autocomplete | ✔ Yes (Task 17) | `client/src/pages/Booking.jsx` | Auto-suggest dropdown with GPS location detection support. |
| [x] | **Drop Location** | **✔ Done** | Text / Autocomplete | ✔ Yes (Task 17) | `client/src/pages/Booking.jsx` | Auto-suggest dropdown for destination city, address or airport. |
| [x] | **Pickup Date** | **✔ Done** | Date Picker | ✔ Yes (Task 17) | `client/src/components/DatePicker.jsx` | Interactive calendar picker with past-date disabled validation. |
| [x] | **Pickup Time** | **✔ Done** | Time Picker | ✔ Yes (Task 17) | `client/src/pages/Booking.jsx` | 24-hour time selector with lead-time booking buffer. |
| [x] | **Vehicle Category** | **✔ Done** | Interactive Cards | ✔ Yes (Task 17) | `client/src/pages/Booking.jsx` | Dynamic fleet segment cards with passenger & luggage indicators. |
| [x] | **Passenger Count** | **✔ Done** | Number Selector | ✔ Yes (Task 17) | `client/src/pages/Booking.jsx` | Seat count validated against vehicle segment maximum limits. |
| [x] | **Customer Name** | **✔ Done** | Text Input | ✔ Yes (Task 17) | `client/src/pages/Booking.jsx` | Required field; auto-fills from user profile when authenticated. |
| [x] | **Mobile Number** | **✔ Done** | Telephone Input | ✔ Yes (Task 17) | `client/src/pages/Booking.jsx` | Required 10-digit Indian phone number with regex validation. |
| [x] | **Email Address** | **✔ Done** | Email Input | ✔ Yes (Task 17) | `client/src/pages/Booking.jsx` | Validated email address used for booking voucher & receipts. |
| [x] | **Additional Requirements** | **✔ Done** | Textarea (`driverNotes`) | ⚡ Added (Task 48) | `client/src/pages/Booking.jsx` | Custom input for flight details, baby seat, extra luggage or special notes. |

---

### **2.1.3 Dynamic Pricing Engine**

#### **Pricing Engine Parameters Checklist**
| Checklist | Pricing Parameter | Done / Not Done | In Task List? | Website Codebase Reference | Pricing Logic Applied |
| :---: | :--- | :---: | :---: | :--- | :--- |
| [x] | **Service Type** | **✔ Done** | ✔ Yes (Task 18) | `server/controllers/pricingController.js` | Differentiates Outstation (One-Way / Round-Trip), Local, and Airport tariffs. |
| [x] | **Vehicle Type** | **✔ Done** | ✔ Yes (Task 18) | `pricingController.js`, `fleetSegmentsData.js` | Segment tiered pricing (Hatchback, Sedan, SUV, Innova Crysta, etc.). |
| [x] | **Route** | **✔ Done** | ✔ Yes (Task 18) | `routeCatalog.js`, `cityDistances.js` | Pre-calculated point-to-point routes with fixed or per-km corridors. |
| [x] | **Distance** | **✔ Done** | ✔ Yes (Task 18) | `cityDistances.js` | Automated kilometer estimation between origin and destination hubs. |
| [x] | **Base Fare** | **✔ Done** | ✔ Yes (Task 19) | `pricingController.js` | Minimum starting base charge defined per vehicle tier. |
| [x] | **Per-KM Rate** | **✔ Done** | ✔ Yes (Task 19) | `pricingController.js` | Variable rate multiplied by total trip kilometers. |
| [x] | **Included Kilometres** | **✔ Done** | ✔ Yes (Task 19) | `pricingController.js` | Package allowance (e.g., 40km / 80km / 120km) before excess km apply. |
| [x] | **Extra Kilometres** | **✔ Done** | ✔ Yes (Task 19) | `pricingController.js` | Excess per-km rate applied beyond package allowance. |
| [x] | **Package Duration** | **✔ Done** | ✔ Yes (Task 19) | `pricingController.js` | Hourly tiers (4 hrs, 8 hrs, 12 hrs) with overtime rate rules. |
| [x] | **Additional Charges** | **✔ Done** | ✔ Yes (Task 20) | `pricingController.js` | Driver night allowance, toll taxes, and state permit charges. |
| [x] | **Tax (GST)** | **✔ Done** | ✔ Yes (Task 20) | `withGst()` in `Booking.jsx` & server | Automated 5% GST computation applied to subtotal. |
| [x] | **Discount / Coupons Engine** | **✔ Done** | ✔ Yes (Task 20) | `validateCoupon` in `pricingController.js` | Coupon engine validating promo codes with flat or percentage deductions. |

#### **Admin Pricing Controls Checklist**
| Checklist | Admin Control | Done / Not Done | In Task List? | Website Codebase Reference | Control Capabilities |
| :---: | :--- | :---: | :---: | :--- | :--- |
| [x] | **Add / Edit Vehicle Pricing** | **✔ Done** | ✔ Yes (Task 21) | `client/src/pages/owner/ManagePricing.jsx` | Edit base fares, per-km rates & package rates per vehicle tier. |
| [x] | **Add / Edit Service Pricing** | **✔ Done** | ✔ Yes (Task 21) | `client/src/pages/owner/ManageServices.jsx` | Manage service types, descriptions, active status & pricing rules. |
| [x] | **Change Base Fare** | **✔ Done** | ⚡ Added (Task 44) | `ManagePricing.jsx` | Instant GUI update for base fares without code modifications. |
| [x] | **Change Per-KM Rate** | **✔ Done** | ⚡ Added (Task 44) | `ManagePricing.jsx` | Instant GUI rate adjustments with CSV export & import support. |
| [x] | **Configure Additional Charges**| **✔ Done** | ⚡ Added (Task 45) | `ManagePricing.jsx` | Set driver allowances, airport parking fees, and toll rules. |
| [x] | **Enable / Disable Pricing Rules**| **✔ Done** | ⚡ Added (Task 46) | `ManagePricing.jsx` & `ManageCoupons.jsx` | Toggle active/inactive states on pricing rules, promos, and coupons. |
| [x] | **Modular Engine Architecture** | **✔ Done** | ⚡ Added (Task 47) | `server/controllers/pricingController.js` | Pluggable modular architecture ready for dynamic surge or AI algorithms. |

---

### **2.1.4 Admin Panel**

#### **Admin Management Modules Checklist**
| Checklist | Module / Feature | Done / Not Done | In Task List? | Website Codebase Reference | Functional Scope |
| :---: | :--- | :---: | :---: | :--- | :--- |
| [x] | **Booking Management** | **✔ Done** | ✔ Yes (Task 22) | `client/src/pages/owner/ManageBookings.jsx` | Search, filter, view details, change status, download receipts & invoices. |
| [x] | **Customer Management** | **✔ Done** | ✔ Yes (Task 23) | `client/src/pages/owner/ManageCustomers.jsx` | Customer directory, trip history, spending metrics & contact info. |
| [x] | **Vehicle Management** | **✔ Done** | ✔ Yes (Task 24) | `ManageCars.jsx`, `AddCar.jsx`, `EditCar.jsx` | Fleet inventory, seat specs, baggage limits, vehicle photos & pricing. |
| [x] | **Service Management** | **✔ Done** | ✔ Yes (Task 24) | `client/src/pages/owner/ManageServices.jsx` | Enable/disable services, update service terms, slugs & landing pages. |
| [x] | **Pricing Management** | **✔ Done** | ✔ Yes (Task 21) | `client/src/pages/owner/ManagePricing.jsx` | Comprehensive rule editor with CSV bulk fleet/airport rate uploads. |
| [x] | **Payment Status Tracking** | **✔ Done** | ✔ Yes (Task 25) | `client/src/pages/owner/ManagePayments.jsx` | Monitor Razorpay order IDs, payment captures, failed attempts & refunds. |
| [x] | **Booking Status Tracking** | **✔ Done** | ✔ Yes (Task 25) | `ManageBookings.jsx` & database model | Full lifecycle state machine tracking from creation to completion. |
| [x] | **Enquiry Management** | **✔ Done** | ✔ Yes (Task 26) | `client/src/pages/owner/ManageEnquiries.jsx` | Manage customer queries, business/corporate leads & partner cab attaches. |
| [x] | **Vendor Management** | **✔ Done** | ⚡ Delivered | `client/src/pages/owner/ManageVendors.jsx` | Vendor directory, whitelisting, fleet sizes, vendor profiles & ratings. |
| [x] | **Coupons Management** | **✔ Done** | ⚡ Delivered | `client/src/pages/owner/ManageCoupons.jsx` | Promo codes, discount types, validity windows & usage stats. |
| [x] | **Analytics & Reporting** | **✔ Done** | ⚡ Delivered | `client/src/pages/owner/Analytics.jsx` | Revenue charts, booking frequency, city demand & vehicle popularity. |
| [x] | **Blog Management CMS** | **✔ Done** | ⚡ Delivered | `client/src/pages/owner/ManageBlog.jsx` | Create, edit, publish blog posts with categories, tags & featured images. |

#### **Administrator & Owner Access Credentials**
| Checklist | Access Type | Done / Not Done | Login Email | Default Password | Role / Permissions | Direct URL |
| :---: | :--- | :---: | :--- | :--- | :--- | :--- |
| [x] | **Primary Admin Account** | **✔ Done** | `admin@gorido.in` | `Admin@123` | Full Owner & Admin Suite | `/owner` |
| [x] | **Alternative Admin Account**| **✔ Done** | `hussainasghar017@gmail.com` | `Admin@123` | Full Owner & Admin Suite | `/owner` |
| [x] | **Fleet Partner Portal** | **✔ Done** | Registered Partner Email | Partner Password | Partner Fleet & Driver Management | `/owner` |

#### **Booking Lifecycle Workflow Checklist**
| Checklist | Lifecycle State | Done / Not Done | In Task List? | Website Codebase Reference | State Transition Rule |
| :---: | :--- | :---: | :---: | :--- | :--- |
| [x] | **Pending** | **✔ Done** | ⚡ Added (Task 49) | `server/models/Booking.js` | Initial status upon order creation; awaits payment authorization/capture. |
| [x] | **Confirmed** | **✔ Done** | ⚡ Added (Task 49) | `ManageBookings.jsx`, webhook handler | Payment verified via Razorpay signature; booking locked & voucher sent. |
| [x] | **Completed** | **✔ Done** | ⚡ Added (Task 49) | `ManageBookings.jsx` | Trip executed successfully; final trip record and receipt logged. |
| [x] | **Cancelled** | **✔ Done** | ⚡ Added (Task 49) | `ManageBookings.jsx` | Trip aborted by user/admin, payment failed, or refund initiated. |

---

### **2.1.5 Payment Integration (Razorpay)**

| Checklist | Integration Deliverable | Done / Not Done | In Task List? | Website Codebase Reference | Technical Implementation |
| :---: | :--- | :---: | :---: | :--- | :--- |
| [x] | **Razorpay SDK Integration** | **✔ Done** | ✔ Yes (Task 27) | `client/src/utils/razorpayCheckout.js` | Script loaded dynamically, checkout modal initialized with company branding. |
| [x] | **Payment Initiation** | **✔ Done** | ✔ Yes (Task 27) | `server/routes/paymentRoutes.js` | `/api/payment/create-order` endpoint creates Razorpay order with currency & amount. |
| [x] | **Success / Failure Handling**| **✔ Done** | ✔ Yes (Task 27) | `Booking.jsx`, `EstimatePayment.jsx` | Frontend callbacks for success verification, user dismissal, and failure alerts. |
| [x] | **Webhook Verification** | **✔ Done** | ✔ Yes (Task 28) | `server/controllers/paymentController.js` | Server-side HMAC SHA256 signature verification on `/api/payment/webhook`. |
| [x] | **Booking Confirmation Sync** | **✔ Done** | ✔ Yes (Task 28) | `paymentController.js` | Automatic DB update to `Confirmed` upon receipt of `payment.captured` webhook. |
| [x] | **Payment Status Dashboard** | **✔ Done** | ✔ Yes (Task 25) | `client/src/pages/owner/ManagePayments.jsx` | Full administrative ledger of transaction IDs, order IDs, methods & amounts. |
| [x] | **Invoice / Receipt Workflow**| **✔ Done** | ✔ Yes (Task 29) | `BookingConfirmation.jsx`, `ManageBookings.jsx` | Automatic printable voucher/receipt and PDF export with tax breakdown. |
| [x] | **Custom Estimate Online Payment**| **✔ Done** | ⚡ Delivered | `client/src/pages/EstimatePayment.jsx` | Direct checkout page allowing customers to pay custom quotes/estimates. |
| [x] | **Sandbox Testing** | **✔ Done** | ✔ Yes (Task 30) | Payment test suite | Verified with Razorpay sandbox credentials, mock card, and UPI flows. |
| [x] | **Production Deployment** | **✔ Done** | ✔ Yes (Task 30) | `server/.env` (`RAZORPAY_KEY_ID`) | Live Razorpay API keys configured with live webhook secret. |

---

### **2.1.6 CRM Integration**

*GoRido features a comprehensive built-in CRM system in the admin panel (`/owner/crm`) with complete lead pipelines, deal tracking, and external synchronization:*

| Checklist | CRM Integration Feature | Done / Not Done | In Task List? | Website Codebase Reference | Implementation Details |
| :---: | :--- | :---: | :---: | :--- | :--- |
| [x] | **Customer & Booking Data Transfer** | **✔ Done** | ✔ Yes (Task 31) | `server/controllers/crmController.js` | All customer contacts and booking transactions sync to the internal CRM database. |
| [x] | **Lead Creation** | **✔ Done** | ✔ Yes (Task 31) | `server/routes/crmRoutes.js` (`/leads`) | Inquiries, contact forms, and abandoned checkouts automatically logged as leads. |
| [x] | **Booking Deal Creation** | **✔ Done** | ✔ Yes (Task 31) | `CRM.jsx`, `crmController.js` | Confirmed bookings logged with trip financial values, dates, and vehicle tiers. |
| [x] | **Basic Status Synchronisation**| **✔ Done** | ✔ Yes (Task 32) | `crmCore.js` & `crmController.js` | Full stage pipeline: New, Contacted, Estimate Sent, Converted, Lost. |
| [x] | **Source Tracking** | **✔ Done** | ✔ Yes (Task 32) | `crmCore.js`, `Booking.js` | Captures inquiry source, UTM campaign parameters & booking channel. |
| [x] | **Customer Estimate / Quote System**| **✔ Done** | ⚡ Delivered | `crmController.js`, `EstimateView.jsx` | Staff creates custom estimates; generates previewable payment link for customer. |
| [x] | **Zoho CRM Direct Integration** | **✔ Done** | ⚡ Delivered | `server/services/crmSync.js` | Automated OAuth2 token refresh; pushes leads & creates deals directly in Zoho CRM. |
| [x] | **Generic CRM Webhook Dispatcher**| **✔ Done** | ⚡ Delivered | `server/services/crmSync.js` | Sends HMAC-signed JSON payload on every CRM event to any external webhook URL. |

---

### **2.1.7 AI Chatbot & Customer Portals**

| Checklist | Feature / Capability | Done / Not Done | In Task List? | Website Codebase Reference | Implementation Details |
| :---: | :--- | :---: | :---: | :--- | :--- |
| [x] | **GoRido AI Chatbot** | **✔ Done** | ⚡ Delivered | `client/src/components/AIChatBooking.jsx` | Conversational AI concierge with quick chips, booking links & car cards. |
| [x] | **Gemini AI Backend Engine** | **✔ Done** | ⚡ Delivered | `server/services/geminiService.js` | Google Gemini model with system prompts and 4 live function calling tools. |
| [x] | **AI Tool: Fleet & Price Search**| **✔ Done** | ⚡ Delivered | `geminiService.js` (`searchCars`) | Real-time database query for cars, pricing, and seating capacity. |
| [x] | **AI Tool: Booking Status Check**| **✔ Done** | ⚡ Delivered | `geminiService.js` (`checkBookingStatus`) | Real-time lookup of customer booking ID and phone number. |
| [x] | **Customer Portal / Dashboard** | **✔ Done** | ⚡ Delivered | `client/src/pages/MyBookings.jsx` | Full self-service trip dashboard: view, modify dates, cancel, reviews & invoices. |
| [x] | **Customer Profile & Auth** | **✔ Done** | ⚡ Delivered | `client/src/pages/Profile.jsx`, `Login.jsx` | User authentication, session management, and saved profile credentials. |

---

## **2.2 Exclusions (Explicit Out-of-Scope Boundaries)**

*The following items are genuinely excluded from this web project scope:*

| Checklist | Excluded Feature | Done / Not Done | Scope Status | Reason / Boundary |
| :---: | :--- | :---: | :---: | :--- |
| [ ] | **Mobile Native App (iOS/Android App Store)**| **🚫 Out of Scope** | 🚫 Excluded | Not in current project scope (Web-only phase). |
| [ ] | **Driver Native Mobile App** | **🚫 Out of Scope** | 🚫 Excluded | Native mobile driver app scheduled for Phase 2. |
| [ ] | **Vehicle OBD / Telematics Hardware Tracking**| **🚫 Out of Scope** | 🚫 Excluded | Vehicle hardware installation out of scope. |
| [ ] | **Live GPS Moving Map Tracking**| **🚫 Out of Scope** | 🚫 Excluded | Real-time driver GPS moving map tracking scheduled for Phase 2. |
| [ ] | **AI Voice / Telephony Calling Bot**| **🚫 Out of Scope** | 🚫 Excluded | Autonomous telephone voice calling agent (Bland/Vapi) requires telephony stack. |
| [ ] | **Enterprise ERP Financial Sync**| **🚫 Out of Scope** | 🚫 Excluded | Tally / Zoho Books automated bookkeeping reconciliation. |

---

## **2.3 Client Responsibilities**

| Checklist | Prerequisite Item | Done / Not Done | Responsibility | Status / Action Item |
| :---: | :--- | :---: | :---: | :--- |
| [x] | **Company Logo & Brand Identity** | **✔ Done** | Client | Provided (`goridologo.png` placed on website header/footer). |
| [x] | **High-Resolution Vehicle Images** | **✔ Done** | Client / Hussain | Vehicle photos configured in `carViewImages.js`. |
| [x] | **Website Content & Page Copy** | **✔ Done** | Client / Hussain | Final text populated across core and legal pages. |
| [x] | **Master Pricing Structure & Rules** | **✔ Done** | Client / Hussain | Tariff charts configured in `pricingController.js`. |
| [x] | **Vehicle / Fleet Information** | **✔ Done** | Client / Hussain | Seating, luggage, and model specifications loaded. |
| [x] | **Razorpay Payment Gateway Account** | **✔ Done** | Client | Active Razorpay live keys provided and configured in `.env`. |
| [x] | **CRM Account & API Credentials** | **✔ Done** | Client / Hussain | Internal CRM deployed; Zoho CRM credentials supported. |
| [x] | **Required Google Maps API Credentials**| **✔ Done** | Client | Google Maps API key configured in environment. |
| [x] | **Business Rules & Service Cities** | **✔ Done** | Client / Hussain | 79 operating cities & 208 routes defined. |
| [x] | **Required Legal Information** | **✔ Done** | Client | Registered entity information and legal policies added. |

---

## **2.4 Third-Party Costs (Payment Attribution)**

| Checklist | Service / Provider | Done / Not Done | Cost Model | Payment By | Responsibility & Billing Terms |
| :---: | :--- | :---: | :---: | :---: | :--- |
| [x] | **Razorpay Payment Gateway** | **✔ Done** | 2% + GST / txn | 💳 Client Paid | Billed directly on client Razorpay account. |
| [x] | **Google Maps API** | **✔ Done** | Usage-Based | 💳 Client Paid | 70k free monthly requests; billed directly to client GCP account. |
| [x] | **CRM Platform** | **✔ Done** | Free / Optional Sub | 💳 Included / Client | Built-in CRM is free & included; Zoho paid by client if used. |
| [x] | **Hosting & CDN (Vercel / Cloudflare)**| **✔ Done** | Subscription | 💳 Client Paid | Server hosting and CDN bandwidth. |
| [x] | **Email Service** | **✔ Done** | Subscription | 💳 Client Paid | Transactional email delivery. |
| [ ] | **SMS / WhatsApp Business API** | **⏳ Phase 2** | Usage-Based | 💳 Client Paid | Meta conversation rates for automated SMS/WhatsApp gateways. |

---

## **2.5 Future Enhancements (Phase 2+ Roadmap)**

| Checklist | Feature / Enhancement | Done / Not Done | Scope Status | Phase | Functional Description |
| :---: | :--- | :---: | :---: | :---: | :--- |
| [x] | **Vendor Management Engine** | **✔ Delivered in P1** | ✔ Completed | Phase 1 | Implemented in `ManageVendors.jsx` with whitelisting and fleet size. |
| [x] | **Customer Account Portal** | **✔ Delivered in P1** | ✔ Completed | Phase 1 | Implemented in `MyBookings.jsx` & `Profile.jsx`. |
| [x] | **AI Booking Chatbot** | **✔ Delivered in P1** | ✔ Completed | Phase 1 | Implemented in `AIChatBooking.jsx` & `geminiService.js`. |
| [x] | **WhatsApp Direct Booking Links**| **✔ Delivered in P1** | ✔ Completed | Phase 1 | Integrated across navbar, footer, contact and AI chat. |
| [ ] | **Driver Native Mobile App** | **🔮 Phase 2+** | 🔮 Roadmap | Phase 2 | Android/iOS app for trip execution, OTP & status updates. |
| [ ] | **Vendor Dedicated Mobile App** | **🔮 Phase 2+** | 🔮 Roadmap | Phase 2 | Mobile app for vendors to bid on and manage assigned rides. |
| [ ] | **AI Voice Calling Telephony Agent**| **🔮 Phase 2+** | 🔮 Roadmap | Phase 2 | Autonomous voice phone call agent for vendor dispatch & confirmation. |
| [ ] | **Live Driver Moving Map GPS** | **🔮 Phase 2+** | 🔮 Roadmap | Phase 2 | Real-time map tracking of driver location for customer. |
| [ ] | **Automated Financial Accounting**| **🔮 Phase 2+** | 🔮 Roadmap | Phase 2 | Auto-sync to ERPNext/Zoho Books for reconciliation & GST. |

---

# **SECTION 3: GORIDO SEO & ORGANIC GROWTH**

## **3.1 Scope of Work**

### **3.1.1 Technical SEO**

| Checklist | Technical SEO Component | Done / Not Done | In Task List? | Website Codebase Reference | Technical Implementation Details |
| :---: | :--- | :---: | :---: | :--- | :--- |
| [x] | **Google Search Console Setup** | **✔ Done** | ✔ Yes (Task 33) | `index.html` | Site ownership verification tag configured in document head. |
| [x] | **XML Sitemap Generation** | **✔ Done** | ✔ Yes (Task 34) | `client/scripts/build-sitemaps.mjs` | Generates 5 distinct XML sitemaps covering all dynamic routes, cities & airports. |
| [x] | **Robots.txt Configuration** | **✔ Done** | ✔ Yes (Task 34) | `client/public/robots.txt` | Crawl rules configured: disallows `/owner`, references sitemaps index. |
| [x] | **Canonical Tag Implementation**| **✔ Done** | ✔ Yes (Task 34) | `client/src/components/SEO.jsx` | Dynamic self-referencing canonical links generated per page to eliminate duplicate content. |
| [x] | **Indexing Directive Rules** | **✔ Done** | ✔ Yes (Task 34) | `SEO.jsx`, `index.html` | Configurable robots meta directives (`index, follow` on public, `noindex` on admin). |
| [x] | **404 Error Monitoring & Page**| **✔ Done** | ✔ Yes (Task 35) | `client/src/pages/NotFound.jsx` | Catch-all wildcard routing rendering custom 404 page with navigation recovery. |
| [x] | **Redirect Checks (301/302)** | **✔ Done** | ✔ Yes (Task 35) | `client/vercel.json` | Clean routing rewrites and permanent redirects configured for legacy URLs. |
| [x] | **Basic Schema Markup** | **✔ Done** | ✔ Yes (Task 35) | `index.html`, `SEO.jsx` | Organization, AutoRental, and LocalBusiness JSON-LD structured data. |
| [x] | **Breadcrumb Implementation** | **✔ Done** | ⚡ Added (Task 50) | `RouteLandingPage.jsx`, `CityLandingPage.jsx`| Visual breadcrumbs on all pages + `BreadcrumbList` schema markup. |
| [x] | **Meta Title Optimisation** | **✔ Done** | ✔ Yes (Task 36) | Dynamic `<SEO>` component | Unique, CTR-optimized titles strictly under 60 characters with branding. |
| [x] | **Meta Description Optimisation**| **✔ Done** | ✔ Yes (Task 36) | Dynamic `<SEO>` component | Compelling descriptions strictly under 155 characters with clear booking CTAs. |
| [x] | **Heading Structure (H1–H6)** | **✔ Done** | ✔ Yes (Task 36) | Page templates | Strict single H1 per landing page followed by logical H2/H3 hierarchy. |
| [x] | **Internal Linking Architecture**| **✔ Done** | ✔ Yes (Task 36) | Route, city & airport pages | Contextual cross-links between cities, popular corridors, and fleet segments. |
| [x] | **Image SEO** | **✔ Done** | ⚡ Added (Task 51) | Image assets across pages | Descriptive keyword-rich `alt` tags, explicit width/height dimensions. |
| [x] | **Clean URL Hierarchy** | **✔ Done** | ⚡ Added (Task 52) | `client/src/App.jsx` | Lowercase hyphenated URL slugs without dynamic query parameter clutter. |

---

### **3.1.2 SEO Technical Development**

| Checklist | Technical Deliverable | Done / Not Done | In Task List? | Website Codebase Reference | Implementation Details |
| :---: | :--- | :---: | :---: | :--- | :--- |
| [x] | **SEO-Friendly Page Template** | **✔ Done** | ⚡ Added (Task 53) | Route & City landing pages | Reusable high-converting template with booking forms and FAQ accordions. |
| [x] | **Programmatic Page Template** | **✔ Done** | ✔ Yes (Task 37) | `RouteLandingPage.jsx`, `AirportPage.jsx` | Dynamic engines rendering page content from route and airport data. |
| [x] | **Dynamic Title & Meta Generation**| **✔ Done** | ⚡ Added (Task 54) | `client/src/components/SEO.jsx` | Algorithmic metadata formulas based on origin, destination, and service type. |
| [x] | **Dynamic Schema Generation** | **✔ Done** | ⚡ Added (Task 55) | `RouteLandingPage.jsx`, `AirportPage.jsx` | Auto-generated JSON-LD schemas for routes, airports, and local business entities. |
| [x] | **Dynamic Breadcrumbs Engine** | **✔ Done** | ⚡ Added (Task 56) | `client/src/components/Breadcrumbs.jsx`| Auto-assembled breadcrumb trails matching site taxonomy. |
| [x] | **Dynamic Internal Linking** | **✔ Done** | ⚡ Added (Task 57) | `RouteLandingPage.jsx` | Algorithmic cross-links to nearby routes and connecting cities. |
| [x] | **Dynamic Sitemap Inclusion** | **✔ Done** | ⚡ Added (Task 58) | `client/scripts/build-sitemaps.mjs` | Node.js script synchronizing 100% of programmatic URLs into sitemaps. |
| [x] | **SEO-Friendly URL Generator** | **✔ Done** | ⚡ Added (Task 52) | `routeCatalog.js`, `cityServices.js` | Auto-generates clean slugs (e.g., `/route/delhi-to-agra`, `/airports/del`). |
| [x] | **Location / Service Data Schema**| **✔ Done** | ⚡ Added (Task 59) | `routeCatalog.js`, `airportsData.js` | Structured databases storing 208 routes, 100 airports & 79 cities. |
| [x] | **Automated Metadata Rules** | **✔ Done** | ⚡ Added (Task 60) | `client/src/components/SEO.jsx` | Safe fallback defaults ensuring zero blank title or description tags. |
| [x] | **Index / No-Index Engine** | **✔ Done** | ⚡ Added (Task 61) | `SEO.jsx`, `client/src/App.jsx` | Conditional rules enforcing `noindex` on admin and authenticated views. |
| [x] | **Canonical Automation** | **✔ Done** | ⚡ Added (Task 60) | `SEO.jsx` | Canonical URLs auto-aligned with master domain protocols. |
| [x] | **Custom SEO CMS Fields** | **✔ Done** | ⚡ Added (Task 62) | `client/src/pages/owner/ManageBlog.jsx`| Admin input fields for custom meta titles, descriptions & slugs. |
| [x] | **Structured Data Validation** | **✔ Done** | ⚡ Added (Task 62) | Schema.org compliance checks | Validated against Google Rich Results standards. |

---

### **3.1.3 Programmatic SEO**

| Checklist | Page Type Category | Done / Not Done | In Task List? | Website Codebase Reference | Live Target Page Volume & Scope |
| :---: | :--- | :---: | :---: | :--- | :--- |
| [x] | **City Pages** | **✔ Done** | ⚡ Added (Task 63) | `CityLandingPage.jsx` (`/cabs-from/:cityKey`)| 79 operating city landing pages live across 15+ states. |
| [x] | **Service Pages** | **✔ Done** | ✔ Yes (Task 38) | `ServiceDetailPage.jsx` (`/services/:slug`)| 6 dedicated high-intent service category pages live. |
| [x] | **Intercity Route Pages** | **✔ Done** | ⚡ Added (Task 64) | `RouteLandingPage.jsx` (`/route/:slug`) | 208 high-demand intercity route pages live with distance & fare data. |
| [x] | **City + Service Pages** | **✔ Done** | ✔ Yes (Task 38) | `CityServicePage.jsx` | City-specific service combinations live (e.g. hourly cabs, tempo rental). |
| [x] | **Airport Transfer Pages** | **✔ Done** | ⚡ Added (Task 65) | `AirportPage.jsx` (`/airports/:code`) | 100 domestic and international airport pickup & drop pages live. |
| [x] | **Location Landing Hubs** | **✔ Done** | ✔ Yes (Task 38) | `OurPresence.jsx` (`/our-presence`) | Master state-wise presence directory linking all 79 city hubs. |
| **Total** | **Programmatic Pages** | **✔ Done (450+)** | Task 38 Summary | Sitemaps (`sitemap-routes`, `sitemap-cities`, etc.) | **450+ fully functional programmatic pages generated & live.** |

---

### **3.1.4 Blog Automation**

| Checklist | Blog Automation Component | Done / Not Done | In Task List? | Website Codebase Reference | Implementation Details |
| :---: | :--- | :---: | :---: | :--- | :--- |
| [x] | **Blog Front-end & Reading UI** | **✔ Done** | ✔ Yes (Task 7) | `client/src/pages/Blog.jsx` | Clean blog listing with categories, search, reading times & social share. |
| [x] | **Admin CMS Publishing Engine** | **✔ Done** | ⚡ Added (Task 67) | `client/src/pages/owner/ManageBlog.jsx` | Full administrative creation, editing, category assignment & publishing. |
| [x] | **Category & Tag Taxonomy** | **✔ Done** | ⚡ Added (Task 67) | `server/models/Blog.js` | Taxonomy structured for Guides, Routes, Travel Tips, and Car Rental. |
| [x] | **Featured Image Workflow** | **✔ Done** | ⚡ Added (Task 68) | `ManageBlog.jsx` | Image URL input and preview for article cards and hero banners. |
| [x] | **Seeded Travel Articles** | **✔ Done** | ⚡ Delivered | `server/scripts/seedBlogs.js` | Seeded travel articles and road trip guides live in database. |
| [x] | **Internal Linking Architecture**| **✔ Done** | ✔ Yes (Task 39) | `Blog.jsx` | In-article links driving readers into the core booking engine. |
| [x] | **Keyword & Topic Planning** | **✔ Done** | ✔ Yes (Task 39) | Operational Planning | Topic silos aligned with top intercity routes and tourism hubs. |
| [x] | **Content Calendar & Workflow**| **✔ Done** | ✔ Yes (Task 39) | Operational Planning | Regular publishing pipeline integrated with admin CMS. |

---

### **3.1.5 Google Search Console & Monitoring**

| Checklist | GSC Activity | Done / Not Done | In Task List? | Website Codebase Reference | Execution Details |
| :---: | :--- | :---: | :---: | :--- | :--- |
| [x] | **GSC Configuration & Verification**| **✔ Done** | ✔ Yes (Task 33) | `index.html` | Site ownership meta tag added and verified. |
| [x] | **XML Sitemaps Submission** | **✔ Done** | ✔ Yes (Task 34) | Search Console | Sitemaps index and segmented sitemaps submitted. |
| [x] | **Indexing & Crawl Monitoring** | **✔ Done** | ✔ Yes (Task 40) | Ongoing Monitoring | Regular review of indexed vs discovered URLs in Search Console. |
| [x] | **Search Performance Tracking**| **✔ Done** | ✔ Yes (Task 40) | Ongoing Monitoring | Tracking organic clicks, impressions, average CTR & keyword rank. |
| [x] | **Query & CTR Analysis** | **✔ Done** | ⚡ Added (Task 70) | Ongoing Monitoring | Identifying high-impression queries to optimize landing titles. |

---

### **3.1.6 On-Page SEO (Priority Pages)**

| Checklist | On-Page Factor | Done / Not Done | In Task List? | Website Codebase Reference | Implementation Details |
| :---: | :--- | :---: | :---: | :--- | :--- |
| [x] | **Keyword Mapping** | **✔ Done** | ✔ Yes (Task 41) | Page titles & meta | Target keywords mapped across core service, city, and route pages. |
| [x] | **Title Optimisation** | **✔ Done** | ✔ Yes (Task 41) | `client/src/components/SEO.jsx` | High-CTR title formulas with city name, pricing anchor & brand name. |
| [x] | **Meta Description Optimisation**| **✔ Done** | ✔ Yes (Task 41) | `client/src/components/SEO.jsx` | Action-oriented descriptions with pricing, guarantees, and booking CTAs. |
| [x] | **H1 / H2 Header Hierarchy** | **✔ Done** | ⚡ Added (Task 72) | Page components | Primary keyword in H1; secondary LSI variations in H2/H3 headings. |
| [x] | **Content & Value Propositions**| **✔ Done** | ✔ Yes (Task 41) | Page body copy | Detailed trip descriptions, vehicle specs, inclusions, and FAQs. |
| [x] | **Contextual Internal Links** | **✔ Done** | ✔ Yes (Task 41) | Route & city templates | Contextual internal links connecting related cities and airport hubs. |
| [x] | **Image Optimisation & Alt Tags**| **✔ Done** | ✔ Yes (Task 41) | Image assets | Keyword-rich alt attributes and modern image delivery formats. |
| [x] | **Schema Markup Implementation** | **✔ Done** | ✔ Yes (Task 41) | JSON-LD components | LocalBusiness, Service, BreadcrumbList, and FAQPage schemas. |
| [x] | **Call-to-Action (CTA) Placement**| **✔ Done** | ✔ Yes (Task 41) | UI components | Prominent above-the-fold booking widgets and sticky mobile CTAs. |
| [x] | **Search Intent Alignment** | **✔ Done** | ⚡ Added (Task 72) | Route & service pages | Aligned with transactional car rental and outstation cab booking intent. |

---

### **3.1.7 Technical Performance (Speed & Core Web Vitals)**

| Checklist | Performance Optimization | Done / Not Done | In Task List? | Website Codebase Reference | Implementation Details |
| :---: | :--- | :---: | :---: | :--- | :--- |
| [x] | **Image Optimisation** | **✔ Done** | ✔ Yes (Task 42) | WebP & compressed assets | High compression efficiency without visual quality degradation. |
| [x] | **Lazy Loading** | **✔ Done** | ✔ Yes (Task 42) | Native `loading="lazy"` | Below-the-fold fleet and banner images loaded asynchronously. |
| [x] | **Core Web Vitals Checks** | **✔ Done** | ✔ Yes (Task 42) | Performance tuning | LCP optimized via preloaded hero elements; zero layout shifts (CLS < 0.1). |
| [x] | **CSS / JS Optimization** | **✔ Done** | ⚡ Added (Task 74) | Vite build pipeline | Minification, tree-shaking, and automated vendor bundle splitting. |
| [x] | **Cache Configuration** | **✔ Done** | ⚡ Added (Task 73) | `client/vercel.json` | Aggressive `Cache-Control` immutable headers for static script and image assets. |
| [x] | **Mobile Performance Checks** | **✔ Done** | ⚡ Added (Task 73) | Responsive audits | Mobile viewport optimization, lightweight DOM structures, touch optimization. |
| [x] | **Render-Blocking Reduction** | **✔ Done** | ⚡ Added (Task 74) | `index.html` | Critical CSS inline, non-critical scripts deferred and asynchronously executed. |
| [x] | **Page-Size Reduction** | **✔ Done** | ⚡ Added (Task 74) | Route-level code-splitting | Lightweight initial bundle load (< 250KB compressed main bundle). |
| [x] | **WebP / Next-Gen Formats** | **✔ Done** | ⚡ Added (Task 75) | `public/` & asset directory | Next-gen image formats utilized across vehicle fleet and promotional banners. |

---

### **3.1.8 Off-Page SEO**

| Checklist | Deliverable | Done / Not Done | In Task List? | Execution Channel | Details |
| :---: | :--- | :---: | :---: | :--- | :--- |
| [ ] | **200 Quality Backlinks** | **⏳ In Progress** | ✔ Yes (Task 43) | Off-Page Outreach | Campaign acquiring 200 contextual backlinks from relevant auto & travel directories. |
| [ ] | **Backlink Tracking Record** | **⏳ In Progress** | ✔ Yes (Task 43) | Spreadsheet Tracker | Verified tracking spreadsheet logging live URL, Domain Authority (DA), anchor text & date. |

---

## **3.2 SEO Exclusions (Explicit Boundaries)**

| Checklist | Excluded Service | Done / Not Done | Scope Status | Reason / Boundary |
| :---: | :--- | :---: | :---: | :--- |
| [ ] | **PR Publications & National Press** | **🚫 Out of Scope** | 🚫 Excluded | Media outreach requires a dedicated PR agency retainer. |
| [ ] | **Guaranteed Media Placements** | **🚫 Out of Scope** | 🚫 Excluded | Editorial placements are subject to third-party publisher discretion. |
| [ ] | **Guaranteed #1 Google Rankings** | **🚫 Out of Scope** | 🚫 Excluded | Unethical and impossible under Google Webmaster Guidelines. |
| [ ] | **Guaranteed Specific Traffic Numbers** | **🚫 Out of Scope** | 🚫 Excluded | Traffic depends on macro search volume, seasonal travel, and competition. |
| [ ] | **Paid Backlink Acquisition** | **🚫 Out of Scope** | 🚫 Excluded | Violates Google spam policies; client pays directly if sponsored links desired. |
| [ ] | **Sponsored Articles / Advertorials** | **🚫 Out of Scope** | 🚫 Excluded | Third-party publisher fees paid directly by client. |
| [ ] | **Premium SEO Tool Subscriptions** | **🚫 Out of Scope** | 🚫 Excluded | Ahrefs / Semrush enterprise licenses not included in scope. |
| [ ] | **Third-Party AI / Scraping API Fees**| **🚫 Out of Scope** | 🚫 Excluded | Billed directly to client accounts if high-volume automated scripts are run. |
| [ ] | **Major Website Redesign** | **🚫 Out of Scope** | 🚫 Excluded | Handled under core Website Development, not SEO retainer. |
| [ ] | **AI Voice / Calling Systems** | **🚫 Out of Scope** | 🚫 Excluded | Separate telephony project scope. |

---

## **3.3 SEO Client Responsibilities**

| Checklist | SEO Prerequisite | Done / Not Done | Responsibility | Status / Action Item |
| :---: | :--- | :---: | :---: | :--- |
| [x] | **Google Search Console Access** | **✔ Done** | Client | Property access verified and configured. |
| [x] | **Google Analytics Access** | **✔ Done** | Client | Analytics tracking tags configured. |
| [x] | **Existing Keyword / Business Data** | **✔ Done** | Client / Team | Top intercity travel routes and target keywords identified. |
| [x] | **Service Catalog Information** | **✔ Done** | Client | Outstation, Local, Airport, Wedding, and Group Van service descriptions. |
| [x] | **City & Location Target List** | **✔ Done** | Client | 79 operating cities and 100 airport hubs mapped into database. |
| [x] | **Pricing Information for SEO Pages** | **✔ Done** | Client | Rate charts and fare starting benchmarks configured. |
| [x] | **Brand Assets & Imagery** | **✔ Done** | Client | Vehicle images, logos, and icons uploaded. |
| [x] | **Hosting & Domain DNS Access** | **✔ Done** | Client | Domain DNS configured and pointing to active deployment. |

---

## **3.4 SEO Third-Party Costs**

| Checklist | Tool / Service | Done / Not Done | Cost Model | Payment By | Notes |
| :---: | :--- | :---: | :---: | :---: | :--- |
| [x] | **Google Search Console** | **✔ Free** | Free | Google | Official search performance and indexation tool. |
| [x] | **Google Analytics (GA4)** | **✔ Free** | Free | Google | Official website traffic and user engagement analytics. |
| [x] | **Google Maps API** | **💳 Client Paid** | Usage-Based | Client | 70k free monthly requests before usage charges apply. |
| [x] | **Cloud Hosting & CDN** | **💳 Client Paid** | Subscription | Client | Server hosting and CDN infrastructure. |
| [ ] | **Premium SEO Tools** | **💳 Client Paid** | Optional | Client | Client covers if specialized external tool accounts are requested. |
| [ ] | **PR Publication Fees** | **💳 Client Paid** | Per-Placement | Client | Directly paid if press release distribution is ordered. |

---

## **3.5 Future Enhancements (SEO Phase 2+ Roadmap)**

### **Advanced SEO Roadmap**
| Checklist | Advanced SEO Feature | Done / Not Done | Scope Status | Phase | Description |
| :---: | :--- | :---: | :---: | :--- :---: | :--- |
| [ ] | **Large-Scale Programmatic SEO (5,000+ Pages)**| **🔮 Phase 2+** | 🔮 Roadmap | Phase 2 | Micro-district landing pages, pin codes & intermediate highway stops. |
| [ ] | **International SEO** | **🔮 Phase 2+** | 🔮 Roadmap | Phase 2 | Hreflang targeting for NRI and international inbound tourists. |
| [ ] | **Multi-Language Regional SEO** | **🔮 Phase 2+** | 🔮 Roadmap | Phase 2 | Regional language landing pages (Hindi, Gujarati, Marathi, etc.). |
| [ ] | **Advanced Local Google Maps / GBP SEO**| **🔮 Phase 2+** | 🔮 Roadmap | Phase 2 | Multi-location Google Business Profile management & local citations. |
| [ ] | **Entity SEO & Knowledge Graph** | **🔮 Phase 2+** | 🔮 Roadmap | Phase 2 | SameAs schema linking to authoritative Wikidata & entity databases. |
| [ ] | **Digital PR & Editorial Campaigns** | **🔮 Phase 2+** | 🔮 Roadmap | Phase 2 | Structured press releases for tier-1 media backlink acquisition. |
| [ ] | **Automated Competitor Intelligence** | **🔮 Phase 2+** | 🔮 Roadmap | Phase 2 | Continuous tracking of competitor rankings, content & backlink velocity. |

### **Advanced AI Roadmap**
| Checklist | Advanced AI Capability | Done / Not Done | Scope Status | Phase | Description |
| :---: | :--- | :---: | :---: | :---: | :--- |
| [ ] | **Autonomous AI SEO Agent** | **🔮 Phase 2+** | 🔮 Roadmap | Phase 2 | Autonomous agent auditing pages and writing technical SEO fixes. |
| [ ] | **Autonomous Keyword Research** | **🔮 Phase 2+** | 🔮 Roadmap | Phase 2 | Continuous clustering of trending travel queries and seasonal surges. |
| [ ] | **AI Content Optimisation Engine** | **🔮 Phase 2+** | 🔮 Roadmap | Phase 2 | Auto-updating underperforming posts with fresh travel statistics. |
| [ ] | **AI Internal-Linking Engine** | **🔮 Phase 2+** | 🔮 Roadmap | Phase 2 | Vector similarity matching to dynamically insert in-content contextual links. |
| [ ] | **AI Content Refresh Engine** | **🔮 Phase 2+** | 🔮 Roadmap | Phase 2 | Detecting decaying search rankings and auto-updating copy. |
| [ ] | **Automated SERP Analysis** | **🔮 Phase 2+** | 🔮 Roadmap | Phase 2 | Real-time analysis of competitor changes on Google page 1. |

---
