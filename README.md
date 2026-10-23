# 🚗 GoRido — Full-Stack Pan-India Car Rental & Chauffeur Mobility Platform

[![Node.js](https://img.shields.io/badge/Node.js-v18%2B-339933?logo=node.js&logoColor=white)](https://nodejs.org/)
[![Express.js](https://img.shields.io/badge/Express.js-v5.1-000000?logo=express&logoColor=white)](https://expressjs.com/)
[![React](https://img.shields.io/badge/React-v19.1-61DAFB?logo=react&logoColor=black)](https://react.dev/)
[![Vite](https://img.shields.io/badge/Vite-v6.3-646CFF?logo=vite&logoColor=white)](https://vitejs.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-v4.1-38B2AC?logo=tailwind-css&logoColor=white)](https://tailwindcss.com/)
[![MongoDB Atlas](https://img.shields.io/badge/MongoDB-Atlas_v8.16-47A248?logo=mongodb&logoColor=white)](https://www.mongodb.com/atlas)
[![Razorpay](https://img.shields.io/badge/Payments-Razorpay_SDK-0C2340?logo=razorpay&logoColor=white)](https://razorpay.com/)
[![Google Gemini](https://img.shields.io/badge/AI_Assistant-Gemini_1.5_Flash-4285F4?logo=google&logoColor=white)](https://ai.google.dev/)
[![ImageKit](https://img.shields.io/badge/CDN-ImageKit.io-0055FF?logo=imagekit&logoColor=white)](https://imagekit.io/)
[![Cloudinary](https://img.shields.io/badge/Storage-Cloudinary-3448C5?logo=cloudinary&logoColor=white)](https://cloudinary.com/)
[![Tests Passing](https://img.shields.io/badge/Tests-18%2F18_Passing-brightgreen?logo=checkmarx&logoColor=white)](#-automated-testing--qa-verification)
[![License: ISC](https://img.shields.io/badge/License-ISC-blue.svg)](https://opensource.org/licenses/ISC)

> **GoRido** ([https://gorido.in](https://gorido.in)) is an enterprise-grade, Pan-India online car rental and chauffeur mobility platform. Built on the modern **MERN stack (MongoDB, Express 5, React 19, Node.js)**, GoRido connects travelers across 100+ Indian cities and 100 airports with verified self-drive vehicles, intercity one-way & round-trip outstation cabs, airport transfers, corporate fleet leases, wedding luxury cars, and private group van/bus charters.

---

## 📑 Table of Contents

- [🌟 Platform Overview & Key Highlights](#-platform-overview--key-highlights)
- [🏛️ System Architecture](#️-system-architecture)
- [✨ Core Features](#-core-features)
  - [Customer & Rider Experience](#-customer--rider-experience)
  - [Google Gemini 24/7 AI Concierge](#-google-gemini-247-ai-concierge)
  - [Unified Master Admin / Owner ERP Suite](#-unified-master-admin--owner-erp-suite)
  - [Fintech, Razorpay Hold & Invoicing Engine](#-fintech-razorpay-hold--invoicing-engine)
  - [High-Traffic Hyper-Local SEO Engine](#-high-traffic-hyper-local-seo-engine)
- [🏗️ Technology Stack](#️-technology-stack)
- [📁 Repository & Directory Layout](#-repository--directory-layout)
- [⚙️ Installation & Local Setup](#️-installation--local-setup)
  - [Prerequisites](#-prerequisites)
  - [1. Clone Repository](#1-clone-repository)
  - [2. Install Dependencies](#2-install-dependencies)
  - [3. Configure Environment Variables](#3-configure-environment-variables)
  - [4. Seed Database & Assets](#4-seed-database--assets)
  - [5. Run Development Servers](#5-run-development-servers)
- [🔐 Master Access & Default Credentials](#-master-access--default-credentials)
- [🔗 Comprehensive REST API Reference](#-comprehensive-rest-api-reference)
- [🧪 Automated Testing & QA Verification](#-automated-testing--qa-verification)
- [☁️ Production Deployment Guide](#️-production-deployment-guide)
- [📜 Available NPM Scripts](#-available-npm-scripts)
- [📞 Brand Identity, Support & Socials](#-brand-identity-support--socials)
- [📄 License & Credits](#-license--credits)

---

## 🌟 Platform Overview & Key Highlights

GoRido has been engineered for production performance, high search visibility, and frictionless customer conversions:

- **577+ Verified SEO-Indexed Landing Pages**: 100 airport hubs, 209 intercity highway routes, 80 metro & tier-2/3 cities, 158 city-service pairs, and 32 long-form travel guides.
- **Embedded AI Travel Concierge**: 24/7 interactive chat assistant powered by Google Gemini 1.5 Flash for fare calculation, vehicle recommendation, and instant 1-click booking checkout links.
- **Single-Sign-On Master Admin ERP (`/owner`)**: Centralized control panel uniting CRM Leads & Deals, Fleet Partner Onboarding, Vendor Payouts, Driver Dispatch, Dynamic Pricing Engine, Discount Coupons, Blog CMS, Testimonials Moderation, and Real-Time Financial Analytics.
- **Fintech Payment Engine with 24-Hour Manual Hold**: Integrated Razorpay checkout supporting UPI, Cards, Net Banking, and manual payment authorization hold mode with automated hourly capture scheduler & webhook reconciliation.
- **Automated GST Invoicing & Communications**: PDFKit-powered tax invoices generated on demand (CGST/SGST/IGST breakdown) paired with Nodemailer automated email receipts and SMS OTP dispatch.
- **Multi-Cloud Asset Pipeline**: High-speed global asset delivery via ImageKit.io CDN with Cloudinary secondary fallback storage.
- **Hardened Security Baseline**: Strict Helmet headers, CORS whitelisting, MongoDB injection sanitization, tiered rate limiting (auth, payment, AI, global), and JWT role-based access control (RBAC).

---

## 🏛️ System Architecture

```mermaid
flowchart TD
    subgraph ClientLayer ["Client Layer (React 19 + Vite 6 + Tailwind CSS v4)"]
        UI["Web App (Desktop / Mobile SPA)"]
        ChatWidget["Gemini AI Floating Assistant"]
        AdminUI["Unified Owner ERP Portal (/owner)"]
    end

    subgraph GatewayLayer ["Backend API Gateway (Express 5.1 / Node.js)"]
        Sec["Security Middleware\n(Helmet, CORS, Rate Limiters)"]
        Auth["Auth Controller\n(JWT, Bcrypt, Google OAuth)"]
        BookingEngine["Booking & Dispatch Engine"]
        PriceEngine["Dynamic Pricing Engine"]
        AIService["Google Gemini Service Layer"]
        Invoicing["PDFKit GST Invoice Generator"]
        EmailService["Nodemailer Transactional Mailer"]
    end

    subgraph ExternalServices ["Third-Party Cloud Infrastructure"]
        Atlas[("MongoDB Atlas Cloud\n(Mongoose 8.16)")]
        Rzp["Razorpay Payment Gateway\n(Manual 24h Hold / Webhook)"]
        GeminiAPI["Google AI Studio (Gemini 1.5)"]
        CDN["ImageKit.io CDN & Cloudinary"]
        Gmail["SMTP Relay (Gmail / Google Workspace)"]
        CRM["External CRM Webhook (Zoho, Zapier, Make)"]
    end

    UI -->|HTTPS / REST| Sec
    ChatWidget -->|HTTPS / REST| Sec
    AdminUI -->|Bearer JWT| Sec

    Sec --> Auth
    Sec --> BookingEngine
    Sec --> PriceEngine
    Sec --> AIService

    BookingEngine --> Atlas
    PriceEngine --> Atlas
    BookingEngine --> Rzp
    BookingEngine --> Invoicing
    BookingEngine --> EmailService
    BookingEngine --> CRM

    AIService --> GeminiAPI
    EmailService --> Gmail
    UI -->|Fast Asset Delivery| CDN
```

---

## ✨ Core Features

### 👤 Customer & Rider Experience
- **Seamless Authentication**: Dual-mode login via Mobile Phone + OTP (fast checkout) or traditional Email + Password, alongside Google OAuth 2.0 integration.
- **Comprehensive Trip Modalities**:
  - **One-Way Intercity Drops**: Affordable per-km highway rates with zero return charges.
  - **Round-Trip Outstation**: Multi-day trips with custom itinerary planning.
  - **Airport Transfers**: Flat-rate pickups/drop-offs with meet & greet options across 100 airports.
  - **Local Hourly Rentals**: 4hr/40km, 8hr/80km, and 12hr/120km flexible city packages.
  - **Specialized Charters**: Wedding luxury cars, Tempo Travellers (9-26 seats), and luxury coaches.
- **Dynamic Fare Calculator**: Transparent fare breakdowns including base fare, extra-km rates, driver allowances, night charges, GST, and toll/state tax inclusions.
- **Self-Service Customer Portal (`/my-bookings`, `/profile`)**:
  - Live ride status tracking (`Pending`, `Confirmed`, `En Route`, `Completed`, `Cancelled`).
  - 1-Click instant downloadable GST PDF tax invoices.
  - Automated cancellation policy check with refund estimation.
  - Rider loyalty rewards ledger (100 welcome points on signup).

### 🤖 Google Gemini 24/7 AI Concierge
- Embedded floating chat widget accessible from every viewport across all 577+ pages.
- Understands natural language travel inquiries (e.g., *"Need a 7-seater Innova from Delhi to Jaipur tomorrow morning"*).
- Calculates exact highway road distances between 100+ Indian cities and airport terminals.
- Recommends the optimal car segment based on passenger count and luggage volume.
- Generates 1-click pre-populated checkout links directly into the booking flow.
- Zero login required for prospective passengers.

### 👑 Unified Master Admin / Owner ERP Suite
Accessible via the single master login (`/owner`), giving platform administrators complete control over every operational aspect:

| Subsystem | Direct Route | Operational Capabilities |
| :--- | :--- | :--- |
| **Executive Dashboard** | `/owner` | Real-time booking metrics, active fleet status, revenue graphs, quick operational shortcuts. |
| **CRM Leads & Deals** | `/owner/crm` | Visual sales pipeline stages, phone/WhatsApp lead conversion, deal values, and external CRM sync. |
| **Vendor Management** | `/owner/vendors` | Onboarded fleet vendors directory, vehicle allocation, ratings, payout history. |
| **Fleet Partner Portal** | `/owner/fleet-partners` | External car owner partner onboarding, revenue-share tracking, vehicle approvals. |
| **Booking & Dispatch** | `/owner/manage-bookings` | Real-time booking board, driver & vehicle assignment, manual status overrides, refund triggers. |
| **Dynamic Pricing Engine**| `/owner/manage-pricing` | Per-km rates, night allowances, vehicle category multipliers, toll/permit inclusions, seasonal surcharges. |
| **Fleet Catalog Manager** | `/owner/manage-cars` | View, search, toggle availability, edit vehicle specs, and manage multi-angle photos. |
| **Add Vehicle Wizard** | `/owner/add-car` | Multi-image vehicle uploader with automatic ImageKit CDN sync, seating, luggage, fuel tags. |
| **Discount Coupons** | `/owner/manage-coupons` | Percentage and flat discount promo codes, usage counters, minimum order thresholds, expiry dates. |
| **Blog & Content CMS** | `/owner/manage-blog` | Rich travel guide CMS: create, edit, publish, or draft SEO articles with author tags and cover media. |
| **Reviews & Testimonials**| `/owner/reviews` | Moderate, approve, and pin verified 5-star passenger testimonials to the homepage. |
| **Customer Directory** | `/owner/manage-customers`| Registered rider profiles, trip frequencies, cumulative spend, and loyalty points ledger. |
| **Inquiries & Quotes** | `/owner/manage-enquiries`| Corporate enquiry handling, customized quote generation, and tokenized payment links (`/pay-estimate/:token`). |
| **Financial Analytics** | `/owner/analytics` | Revenue trends, route volume heatmaps, peak travel days, and vehicle category profit breakdown. |

### 💳 Fintech, Razorpay Hold & Invoicing Engine
- **Razorpay Checkout**: Seamless support for UPI (Google Pay, PhonePe, Paytm, BHIM), Credit/Debit Cards, Net Banking, and Wallets.
- **24-Hour Manual Hold Mode (`PAYMENT_CAPTURE_MODE=manual_hold`)**:
  - Payment is authorized and placed on hold at checkout.
  - Automatic Node-Cron scheduler (`services/captureService.js`) checks authorized holds hourly.
  - Automatically captures payment once driver is dispatched or within 24 hours.
  - Avoids chargebacks and costly refund fees if a booking cannot be fulfilled.
- **Webhook Reconciliation**: Secure webhook listener (`/api/payment/webhook`) with raw-body HMAC SHA-256 signature verification guarantees booking confirmation even if a user closes their browser mid-checkout.
- **GST-Compliant Invoicing**: Automated PDF generation via PDFKit with customizable Company GSTIN, registered office address, bank details, HSN/SAC codes, and SGST/CGST/IGST tax splits.

### 🚀 High-Traffic Hyper-Local SEO Engine
- **577 Pre-Built & Dynamically Sitemapped URLs**:
  - `sitemap-airports.xml`: 100 Dedicated Airport Taxi Hubs (IGI Delhi, BOM Mumbai, BLR Bengaluru, HYD Hyderabad, etc.).
  - `sitemap-routes.xml`: 209 Intercity Route Corridors (Delhi to Agra, Mumbai to Pune, Bengaluru to Mysore, etc.).
  - `sitemap-cities.xml`: 80 Metropolitan and Tier-2/3 City Hub pages.
  - `sitemap-city-services.xml`: 158 Hyper-local landing pages (e.g., *"Airport Cab in Dehradun"*, *"Tempo Traveller in Haridwar"*).
  - `sitemap-pages.xml`: 14 Core foundational pages.
  - `sitemap-services.xml`: 9 Specialized service category pages.
  - `sitemap-blogs.xml`: 7 Foundational long-form travel itineraries (32 articles in database library).
  - `sitemap.xml`: Master parent sitemap index for search engine crawlers.
- **Automated Build Integration**: `client/scripts/build-sitemaps.mjs` automatically synchronizes all XML sitemaps during `npm run build`.
- **Structured Schema Markup**: Embedded JSON-LD schemas for `CarRental`, `LocalBusiness`, `Organization`, `Article`, `FAQPage`, and `BreadcrumbList`.

---

## 🏗️ Technology Stack

| Layer | Technologies & Libraries |
| :--- | :--- |
| **Frontend Core** | React 19.1.0, Vite 6.3.5, React Router DOM 7.6.2, JavaScript (ES Module) |
| **Frontend Styling & UI** | Tailwind CSS v4.1.10 (`@tailwindcss/vite`), Lucide React, React Hot Toast |
| **Animations & 3D** | Motion (Framer Motion 12.19), GSAP 3.15, Lenis Smooth Scroll 1.3, Three.js 0.186 |
| **Backend Runtime** | Node.js (v18+ / v20+ Recommended), Express.js 5.1.0 (ES Module `type: "module"`) |
| **Database & ODM** | MongoDB Atlas Cloud, Mongoose 8.16.0 |
| **Security & Hardening** | Helmet 8.3, Express-Rate-Limit 8.7, CORS 2.8, Bcrypt 6.0, JSONWebToken 9.0 |
| **Payment Gateway** | Razorpay SDK 2.9.8 (Manual Hold, Auto Capture Cron, Webhook Signature Verification) |
| **AI Integration** | Google Gemini Generative AI SDK (`gemini-1.5-flash`) via Google AI Studio |
| **Document Generation**| PDFKit 0.20.2 (Automated GST Tax Invoices) |
| **Email & Messaging** | Nodemailer 9.0.5 (SMTP Relay / Gmail App Passwords) |
| **Media & Asset CDN** | ImageKit.io SDK 6.0, Cloudinary SDK 2.11, Multer 2.0 |
| **SEO & Analytics** | Google Tag Manager (GTM), GA4, Microsoft Clarity, Custom XML Sitemap Generator |

---

## 📁 Repository & Directory Layout

```
CarRental-fullstack-main/
├── client/                               # Frontend Application (React 19 + Vite 6 + Tailwind CSS v4)
│   ├── public/                           # Static assets, robots.txt, XML sitemaps
│   │   ├── sitemap.xml                   # Master sitemap index
│   │   ├── sitemap-airports.xml          # 100 Airport landing pages
│   │   ├── sitemap-routes.xml            # 209 Intercity route pages
│   │   ├── sitemap-cities.xml            # 80 City hub pages
│   │   ├── sitemap-city-services.xml     # 158 Local service pages
│   │   ├── sitemap-blogs.xml             # Travel blog articles
│   │   └── sitemap-pages.xml             # Core business pages
│   ├── scripts/
│   │   └── build-sitemaps.mjs            # Sitemap generation build script
│   ├── src/
│   │   ├── assets/                       # UI illustrations, brand marks
│   │   ├── components/                   # Navbar, Footer, Preloader, AIChatBooking, CarCard, etc.
│   │   ├── context/                      # AppContext (Auth state, bookings, global modals)
│   │   ├── data/                         # Airport, route, and city master datasets
│   │   ├── pages/                        # Public views: Home, Cars, Booking, Services, Airports, etc.
│   │   │   └── owner/                    # Admin ERP: Dashboard, CRM, Vendors, Bookings, Pricing, etc.
│   │   ├── utils/                        # Analytics helpers (GA4 / GTM / Clarity)
│   │   ├── App.jsx                       # Master route definitions & lazy-loading layout
│   │   ├── index.css                     # Tailwind v4 theme configuration
│   │   └── main.jsx                      # React 19 application root
│   ├── .env.example                      # Frontend environment variable template
│   ├── package.json                      # Frontend dependencies & scripts
│   ├── vercel.json                       # Vercel deployment & SPA routing rewrites
│   └── vite.config.js                    # Vite bundler configuration
│
├── server/                               # Backend Application (Express 5.1 REST API + Node.js)
│   ├── configs/                          # Database connection (db.js), env validation, seeder
│   ├── controllers/                      # Business logic: user, owner, booking, pricing, payment, ai, blog
│   ├── middleware/                       # JWT auth, owner verification, rate limiting, multer upload
│   ├── models/                           # Mongoose schemas: User, Car, Booking, Airport, Blog, Enquiry, etc.
│   ├── routes/                           # API route definitions (/api/*)
│   ├── scripts/                          # Seeding, automated testing & asset migration utilities
│   │   ├── seedAirports.js               # Seeds 100 airport hubs & surcharge rules
│   │   ├── seedFleet.js                  # Seeds 78+ fleet models with specs & ImageKit URLs
│   │   ├── seedBlogs.js                  # Seeds 32 comprehensive travel guides
│   │   ├── syncProductionPricingData.js  # Production pricing matrix sync tool
│   │   ├── testPaymentHold.js            # Razorpay 24h manual hold & capture verification
│   │   ├── testRegressionSuite.js        # 18-point automated API & security regression suite
│   │   └── testE2EFlow.js                # End-to-end checkout & booking lifecycle test
│   ├── services/                         # Background services: captureService (Cron), promoService, crmSync
│   ├── utils/                            # PDF invoice generator, email sender, token helpers
│   ├── .env.example                      # Backend environment variable template
│   ├── package.json                      # Backend dependencies & scripts
│   └── server.js                         # Server entrypoint, middleware chain & route mounting
│
├── scripts/
│   └── serveAuditReport.js               # Local web server hosting interactive QA audit report
├── audit-report.html                     # Full-stack QA audit report & verification dashboard
├── audit-report.css                      # Visual styling for audit dashboard
├── GORIDO_MASTER_HANDOVER.md             # Complete client handover & operations guide
├── GORIDO_URLS_AND_CREDENTIALS.md        # Credentials directory & admin route map
├── FULL_STACK_AUDIT_REPORT.md            # Comprehensive technical audit & security remediations
├── package.json                          # Root workspace orchestrator
└── README.md                             # Project documentation (this file)
```

---

## ⚙️ Installation & Local Setup

### 🔧 Prerequisites

Before starting, ensure you have the following installed on your machine:
- **Node.js**: `v18.x` or `v20.x` or higher ([Download Node.js](https://nodejs.org/))
- **npm**: `v9.x` or higher
- **MongoDB**: A free cloud cluster on [MongoDB Atlas](https://www.mongodb.com/atlas) or a local MongoDB server (`mongodb://localhost:27017/gorido`)
- **Git**: Installed and configured on your terminal

---

### 1. Clone Repository

```bash
git clone https://github.com/Hussain-2025/Gorido.git
cd Gorido
```

---

### 2. Install Dependencies

Install all dependencies for both the frontend client and the backend server:

```bash
# 1. Install Server Dependencies
cd server
npm install

# 2. Install Client Dependencies
cd ../client
npm install

# Return to root directory
cd ..
```

---

### 3. Configure Environment Variables

#### A. Backend Configuration (`server/.env`)
Create a `.env` file in the `server/` directory:

```bash
cp server/.env.example server/.env
```

Populate the variables in `server/.env`:

```ini
# ===============================================
# GoRido Backend API Server Environment Variables
# ===============================================

# Primary MongoDB Atlas Connection String
MONGODB_URI=mongodb+srv://<username>:<password>@cluster0.mongodb.net/gorido?retryWrites=true&w=majority

# JWT Authentication Secret Key
JWT_SECRET=your_super_secret_jwt_key_here_min_32_characters

# Server Port & Allowed Frontend Origin
PORT=3000
CLIENT_URL=http://localhost:5173

# Master Admin Email
ADMIN_EMAIL=admin@gorido.in

# ImageKit CDN Credentials (Optional for asset uploads)
IMAGEKIT_PUBLIC_KEY=public_your_imagekit_key
IMAGEKIT_PRIVATE_KEY=private_your_imagekit_secret
IMAGEKIT_URL_ENDPOINT=https://ik.imagekit.io/your_id/

# Razorpay Payment Gateway Credentials
RAZORPAY_KEY_ID=rzp_test_your_razorpay_key_id
RAZORPAY_KEY_SECRET=your_razorpay_secret_key
RAZORPAY_WEBHOOK_SECRET=your_razorpay_webhook_secret

# SMTP Email Configuration (Gmail App Password or SMTP provider)
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=your_email@gmail.com
SMTP_PASS=your_16_character_app_password

# Google Gemini AI API Key (AI Travel Concierge)
GEMINI_API_KEY=your_google_gemini_api_key

# Cloudinary Storage Credentials (Optional fallback)
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_cloudinary_api_key
CLOUDINARY_API_SECRET=your_cloudinary_api_secret

# Razorpay 24h Payment Capture Mode ('manual_hold' or 'automated')
PAYMENT_CAPTURE_MODE=manual_hold
CAPTURE_RUN_ON_BOOT=false

# Company Details for GST Invoices (Leave blank until official)
COMPANY_GSTIN=05AAAAA0000A1Z5
COMPANY_ADDRESS=Sector 62, Noida|Uttar Pradesh, 201309
COMPANY_BANK_NAME=HDFC Bank Ltd
COMPANY_BANK_ACCOUNT=50200000000000
COMPANY_BANK_IFSC=HDFC0000123
```

#### B. Frontend Configuration (`client/.env`)
Create a `.env` file in the `client/` directory:

```bash
cp client/.env.example client/.env
```

Populate the variables in `client/.env`:

```ini
# ===============================================
# GoRido Client (Vite Frontend) Environment Variables
# ===============================================

# Platform Currency Symbol
VITE_CURRENCY=₹

# Backend API Endpoint URL
VITE_BASE_URL=http://localhost:3000

# Google Maps Places API Key (Autocomplete & Distance Matrix)
VITE_GOOGLE_MAPS_API_KEY=your_google_maps_api_key

# Razorpay Publishable Public Key ID
VITE_RAZORPAY_KEY_ID=rzp_test_your_razorpay_key_id

# Google Search Console Verification Token (Optional)
VITE_GOOGLE_SITE_VERIFICATION=

# Web Analytics (Optional)
VITE_GTM_ID=
VITE_GA4_ID=
VITE_CLARITY_ID=
```

---

### 4. Seed Database & Assets

Populate MongoDB with the verified production fleet catalog, airport locations, pricing matrix, and travel articles:

```bash
cd server

# Seed all initial data (Airports + Fleet catalog)
npm run seed:all

# Seed the 32 SEO travel guides into the blog collection
node scripts/seedBlogs.js

# Ensure admin account exists
node scripts/setupAdminAccount.js

cd ..
```

---

### 5. Run Development Servers

You can run both client and server from the root directory or in separate terminal tabs:

#### Option A: From the Root Directory
```bash
# Terminal 1: Start Backend API Server (Port 3000)
npm run dev:server

# Terminal 2: Start Frontend Client (Port 5173)
npm run dev:client
```

#### Option B: From Individual Subdirectories
```bash
# In /server
npm run dev

# In /client
npm run dev
```

Your applications will be live at:
- **Frontend Client**: [http://localhost:5173](http://localhost:5173)
- **Backend API**: [http://localhost:3000](http://localhost:3000)
- **API Health Check**: [http://localhost:3000/](http://localhost:3000/)

---

## 🔐 Master Access & Default Credentials

GoRido features a **Unified Access Architecture**. One administrative login provides full single-sign-on access across the CRM, Vendor Hub, Fleet Management, Dynamic Pricing, and Financial portals.

### 👑 Master Administrator Portal
- **Login URL**: [http://localhost:5173/](http://localhost:5173/) $\rightarrow$ Click **"Sign In"** on the Navbar $\rightarrow$ Select **"Email / Admin"** tab (or navigate directly to `/owner`).
- **Primary Admin Email**: `admin@gorido.in`
- **Primary Password**: `Admin@123`
- **Alternative Admin**: `rshekhar418@gmail.com` (Password: `Admin@123`)
- **Direct Portal Route**: `/owner`

### 👤 Customer & Rider Access
- **Customer Sign In**: Open the Sign In modal $\rightarrow$ Select **"Mobile Phone"** for instant SMS OTP checkout, or **"Email"** for standard customer login.
- **My Bookings**: `/my-bookings` (Track live rides, download invoices, cancel trips)
- **User Profile**: `/profile` (Manage personal info, GST details, rewards balance)

---

## 🔗 Comprehensive REST API Reference

All backend endpoints are prefixed with `/api` and protected by tiered rate limiters and Helmet security headers.

### 🛡️ Authentication & User Routes (`/api/user`)
| Method | Endpoint | Access | Description |
| :--- | :--- | :---: | :--- |
| `POST` | `/api/user/register` | Public | Register a new customer account |
| `POST` | `/api/user/login` | Public | Authenticate user via email/password & issue JWT |
| `POST` | `/api/user/google-login` | Public | Authenticate or register using Google OAuth credential |
| `POST` | `/api/user/send-otp` | Public | Dispatch 6-digit SMS OTP to customer phone |
| `POST` | `/api/user/verify-otp` | Public | Validate OTP and issue session token |
| `POST` | `/api/user/forgot-password`| Public | Initiate password recovery email link |
| `POST` | `/api/user/reset-password` | Public | Reset password using verified recovery token |
| `GET` | `/api/user/profile` | Authenticated | Retrieve authenticated user's profile and rewards |
| `PUT` | `/api/user/profile` | Authenticated | Update user profile, contact info, and default GST details |

---

### 👑 Owner & Admin ERP Routes (`/api/owner`)
*All owner routes require `Bearer <JWT_TOKEN>` with `role: "owner"`.*

| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `GET` | `/api/owner/dashboard` | KPI summary: active bookings, monthly revenue, fleet status |
| `GET` | `/api/owner/bookings` | Retrieve all platform bookings with filtering & pagination |
| `PATCH`| `/api/owner/booking-status`| Update booking status (`Confirmed`, `En Route`, `Completed`, `Cancelled`) |
| `POST` | `/api/owner/assign-driver` | Assign driver name, phone, and vehicle registration number |
| `GET` | `/api/owner/cars` | Retrieve full fleet inventory including inactive vehicles |
| `POST` | `/api/owner/cars` | Add a new car with multi-image upload support |
| `PUT` | `/api/owner/cars/:id` | Update car specifications, rates, or availability status |
| `DELETE`| `/api/owner/cars/:id` | Soft delete or remove vehicle from catalog |
| `GET` | `/api/owner/pricing` | Fetch dynamic pricing tables, surge rules, and city rates |
| `POST` | `/api/owner/pricing` | Update base rates, per-km charges, and night allowances |
| `GET` | `/api/owner/coupons` | List all promotional coupon codes and redemption stats |
| `POST` | `/api/owner/coupons` | Create a new discount promo code |
| `DELETE`| `/api/owner/coupons/:id` | Deactivate or delete promo code |
| `GET` | `/api/owner/customers` | List all registered customers with lifetime spend metrics |
| `GET` | `/api/owner/analytics` | Fetch route-by-route volume, revenue breakdowns, top cities |

---

### 🚗 Bookings & Rides (`/api/bookings`)
| Method | Endpoint | Access | Description |
| :--- | :--- | :---: | :--- |
| `POST` | `/api/bookings/create` | Public / Auth | Create a pending booking order and calculate verified fare |
| `GET` | `/api/bookings/my-bookings` | Authenticated | Retrieve all bookings associated with the current user |
| `GET` | `/api/bookings/:id` | Auth / Owner | Inspect booking details (enforces IDOR ownership checks) |
| `GET` | `/api/bookings/:id/invoice` | Auth / Owner | Generate and stream a GST-compliant PDF invoice |
| `POST` | `/api/bookings/:id/cancel` | Auth / Owner | Request cancellation and calculate eligible refund |

---

### 💳 Payments & Razorpay (`/api/payment`)
| Method | Endpoint | Access | Description |
| :--- | :--- | :---: | :--- |
| `POST` | `/api/payment/create-order`| Public / Auth | Create a Razorpay Order ID for upfront or hold authorization |
| `POST` | `/api/payment/verify` | Public / Auth | Verify Razorpay payment signature and confirm booking |
| `POST` | `/api/payment/webhook` | Webhook (Secret) | Razorpay automated webhook reconciliation listener |
| `POST` | `/api/payment/capture/:id`| Owner Only | Manually trigger capture on an authorized payment hold |

---

### 🤖 AI Travel Concierge (`/api/ai`)
| Method | Endpoint | Access | Description |
| :--- | :--- | :---: | :--- |
| `POST` | `/api/ai/chat` | Public | Conversational trip planning, fare queries & recommendations |
| `POST` | `/api/ai/distance` | Public | Compute intercity driving distance and estimated highway travel time |

---

### ✈️ Airport Hubs & Landing Pages (`/api/airports`)
| Method | Endpoint | Access | Description |
| :--- | :--- | :---: | :--- |
| `GET` | `/api/airports` | Public | List all 100 airport hubs with terminal details and coordinates |
| `GET` | `/api/airports/:code` | Public | Retrieve detailed airport page data (fares, pickup points, FAQs) |

---

### 📰 Travel Blogs & CMS (`/api/blogs`)
| Method | Endpoint | Access | Description |
| :--- | :--- | :---: | :--- |
| `GET` | `/api/blogs` | Public | Retrieve published travel guides and road trip itineraries |
| `GET` | `/api/blogs/:slug` | Public | Retrieve specific travel guide by slug with SEO metadata |
| `POST` | `/api/blogs` | Owner Only | Create a new blog post |
| `PUT` | `/api/blogs/:id` | Owner Only | Update an existing blog post |
| `DELETE`| `/api/blogs/:id` | Owner Only | Delete a blog post |

---

## 🧪 Automated Testing & QA Verification

GoRido includes an automated test pipeline covering the full booking lifecycle, Razorpay manual hold logic, security boundaries, and API regressions.

### 🏃 Running Test Suites

From the `server/` directory:

```bash
# 1. Run Complete Automated Regression Suite (18/18 checks)
npm run test:regression

# 2. Run Razorpay 24h Payment Hold & Auto-Capture Verification
npm run test:hold

# 3. Run End-to-End Booking Lifecycle Simulation
npm run test:e2e

# 4. Run All Test Suites Sequentially
npm test
```

### 📊 Local Interactive Audit Report
You can inspect the complete interactive full-stack audit dashboard locally in your browser:

```bash
# From root directory
npm run report
```
Navigate to: **[http://localhost:3456/audit-report.html](http://localhost:3456/audit-report.html)**

---

## ☁️ Production Deployment Guide

### 🌐 Frontend Deployment (Vercel)
The client includes a custom `vercel.json` with SPA routing fallbacks:

1. Push your code to GitHub.
2. In Vercel, import the repository and set the **Root Directory** to `client`.
3. Set the **Build Command** to: `npm run build` *(executes `node scripts/build-sitemaps.mjs && vite build`)*.
4. Set the **Output Directory** to: `dist`.
5. Add all environment variables from `client/.env.example` in Vercel Project Settings.
6. Deploy!

### 🖥️ Backend Deployment (Render / Railway / VPS)
1. Create a new Node.js Web Service on **Render** or **Railway**.
2. Set the **Root Directory** to `server`.
3. Set the **Build Command** to: `npm install`.
4. Set the **Start Command** to: `node server.js`.
5. Configure all environment variables from `server/.env.example`.
6. Add your production backend URL into `client/.env` as `VITE_BASE_URL`.
7. Add your frontend production domain into `server/.env` as `CLIENT_URL`.

> [!TIP]
> **Performance Recommendation**: For production backends on Render, upgrade to the **Starter Plan ($7/month)** to eliminate the 30-second cold-start delay experienced on the Free tier.

---

## 📜 Available NPM Scripts

### Root Workspace (`package.json`)
| Script | Command | Purpose |
| :--- | :--- | :--- |
| `npm run dev:server` | `npm --prefix server run dev` | Launch backend with nodemon hot-reloading |
| `npm run dev:client` | `npm --prefix client run dev` | Launch Vite frontend development server |
| `npm run test:hold` | `npm --prefix server run test:hold` | Execute payment hold authorization test |
| `npm run test:e2e` | `npm --prefix server run test:e2e` | Execute end-to-end booking flow simulation |
| `npm run report` | `node scripts/serveAuditReport.js` | Serve local interactive audit dashboard on port 3456 |

### Server Subdirectory (`server/package.json`)
| Script | Command | Purpose |
| :--- | :--- | :--- |
| `npm run dev` | `nodemon server.js` | Start server with file watching |
| `npm start` | `node server.js` | Production start command |
| `npm run seed:all` | `seedAirports.js && seedFleet.js` | Seed all airport and fleet database collections |
| `npm run seed:fleet` | `node scripts/seedFleet.js` | Seed 78+ vehicle models with ImageKit URLs |
| `npm run seed:airports` | `node scripts/seedAirports.js` | Seed 100 airport hubs and surcharge data |
| `npm run test:regression` | `node scripts/testRegressionSuite.js` | Run the 18-assertion security and API suite |
| `npm run test:hold` | `node scripts/testPaymentHold.js` | Test manual hold mode and cron capture jobs |
| `npm run test:e2e` | `node scripts/testE2EFlow.js` | Simulate live customer booking to invoice generation |
| `npm test` | Runs hold, regression, and e2e suites | Comprehensive continuous integration command |

### Client Subdirectory (`client/package.json`)
| Script | Command | Purpose |
| :--- | :--- | :--- |
| `npm run dev` | `vite` | Launch Vite dev server on port 5173 |
| `npm run build` | `build-sitemaps.mjs && vite build` | Generate dynamic XML sitemaps and bundle production assets |
| `npm run preview` | `vite preview` | Locally preview the production build |
| `npm run lint` | `eslint .` | Lint codebase for syntax and code style rules |

---

## 📞 Brand Identity, Support & Socials

All official social handles, corporate addresses, and customer support channels are linked directly across the GoRido website and JSON-LD structured schemas:

- 🌐 **Official Website**: [https://gorido.in](https://gorido.in)
- 📸 **Instagram**: [@gorido_car_rental](https://www.instagram.com/gorido_car_rental/)
- 📘 **Facebook**: [facebook.com/rajshekharsocial](https://www.facebook.com/rajshekharsocial/)
- 🐦 **X (Twitter)**: [@GoRidoCarRental](https://x.com/GoRidoCarRental)
- ✉️ **Support Email**: [cs@gorido.in](mailto:cs@gorido.in)
- 💬 **WhatsApp / Phone**: `+91 98730 41678`
- 🏢 **Registered Office**: Sector 62, Noida, Uttar Pradesh 201309, India

---

## 📄 License & Credits

- **License**: Released under the [ISC License](https://opensource.org/licenses/ISC). Free for commercial and private use.
- **Project Lead**: Developed and architected by Hussain ([@Hussain-2025](https://github.com/Hussain-2025)) & Mohit.
- **Repository**: [https://github.com/Hussain-2025/Gorido.git](https://github.com/Hussain-2025/Gorido.git)

---

<p align="center">
  <b>GoRido</b> — Delivering comfortable, reliable, and intelligent journeys across India. 🇮🇳
</p>
