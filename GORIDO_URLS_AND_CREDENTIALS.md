# 🚗 GoRido — Website URLs & Login Credentials

> **Document For:** Client Reference & Internal Handover  
> **Website:** [https://gorido.in](https://gorido.in)  
> **Last Updated:** October 2026

---

## 🌐 Public Pages (No Login Required)

| Page | URL | Description |
| :--- | :--- | :--- |
| **Homepage** | `https://gorido.in/` | Main landing page with booking widget |
| **Services** | `https://gorido.in/services` | All cab service types & fare overview |
| **Outstation Cabs** | `https://gorido.in/services/intercity-outstation-cabs` | Outstation round-trip service page |
| **Airport Transfer** | `https://gorido.in/services/airport-cab-transfer` | Airport cab flat-fare service page |
| **Hourly Rental** | `https://gorido.in/services/hourly-city-cabs` | Hourly city rental service page |
| **Wedding Cars** | `https://gorido.in/services/wedding-car-rental` | Wedding car hire service page |
| **Tempo Traveller** | `https://gorido.in/services/private-group-van-rental` | Group van rental service page |
| **Bus Charter** | `https://gorido.in/services/luxury-group-charter-coach` | Bus hire for large groups |
| **Fleet / Cars** | `https://gorido.in/cars` | Full vehicle catalog with specs |
| **Book a Cab** | `https://gorido.in/booking` | Live booking form & fare calculator |
| **Contact Us** | `https://gorido.in/contact` | Customer support & enquiry form |
| **About Us** | `https://gorido.in/about` | Company story, values & trust badges |
| **Blog** | `https://gorido.in/blog` | Travel guides & destination articles |
| **FAQ** | `https://gorido.in/faq` | Frequently asked questions |
| **Cities We Serve** | `https://gorido.in/our-presence` | 100+ city coverage map |
| **Airports** | `https://gorido.in/airports` | 100 airport transfer pages |
| **Corporate Enquiry** | `https://gorido.in/business-enquiry` | Corporate & fleet booking enquiry |
| **Partner With Us** | `https://gorido.in/partner-with-us` | Cab owner / fleet partner signup |
| **Privacy Policy** | `https://gorido.in/privacy-policy` | User data & privacy terms |
| **Terms of Service** | `https://gorido.in/terms-of-service` | Service terms & conditions |
| **Cancellation Policy** | `https://gorido.in/cancellation-refund` | Refund & cancellation slabs |

---

## 🔐 Admin Panel (Single Login — All Modules Below)

> **One login unlocks everything:** CRM, Vendor, Customers, Analytics, Pricing, Blog, Coupons, etc.

### 🗝️ Admin Login Credentials

| Field | Value |
| :--- | :--- |
| **Login URL** | `https://gorido.in/` → Click **Sign In** → Select **Email / Admin** tab |
| **Primary Email** | `admin@gorido.in` |
| **Password** | `Admin@123` |
| **Alternative Email** | `rshekhar418@gmail.com` |
| **Alternative Password** | `Admin@123` |
| **Role** | Owner / Full Admin Access |

### 📋 Admin Panel Pages (All Accessible After Admin Login)

| Module | URL | What It Does |
| :--- | :--- | :--- |
| **Dashboard** | `https://gorido.in/owner` | Overview: bookings, revenue, quick stats |
| **CRM** | `https://gorido.in/owner/crm` | Lead pipeline, deal tracking, Zoho sync |
| **Vendor Management** | `https://gorido.in/owner/vendors` | Vendor directory, whitelisting, ratings |
| **Customer Management** | `https://gorido.in/owner/customers` | Customer list, trip history, spend metrics |
| **Manage Bookings** | `https://gorido.in/owner/bookings` | View, edit, confirm, cancel all bookings |
| **Manage Cars / Fleet** | `https://gorido.in/owner/cars` | Add/edit/delete vehicles, photos, specs |
| **Manage Services** | `https://gorido.in/owner/services` | Enable/disable services, update terms |
| **Pricing Management** | `https://gorido.in/owner/pricing` | Route rates, per-km fares, CSV bulk upload |
| **Coupons Management** | `https://gorido.in/owner/coupons` | Create/manage promo codes & discounts |
| **Enquiry Management** | `https://gorido.in/owner/enquiries` | Customer queries, corporate & partner leads |
| **Payment Tracking** | `https://gorido.in/owner/payments` | Razorpay order IDs, captures, refunds |
| **Blog CMS** | `https://gorido.in/owner/blog` | Create, edit, publish blog articles |
| **Analytics** | `https://gorido.in/owner/analytics` | Revenue charts, city demand, vehicle stats |
| **Profile / Settings** | `https://gorido.in/owner/profile` | Admin profile, business info, settings |

---

## 👤 Customer Portal (Separate — Customer's Own Login)

> Customers sign in using their **own registered mobile number or email**.  
> No shared credentials — each customer has their own account.

| Section | URL | How to Access |
| :--- | :--- | :--- |
| **Sign In** | `https://gorido.in/` → Click **Sign In** | Enter registered mobile or email |
| **My Bookings** | `https://gorido.in/my-bookings` | View, track & download trip invoices |
| **My Profile & Rewards** | `https://gorido.in/profile` | Account settings, loyalty points, referrals |

---

## 🚗 Fleet Partner / Vendor Portal

> Fleet partners log in with **their registered partner email & password**.

| Section | URL | Credentials |
| :--- | :--- | :--- |
| **Partner Login** | `https://gorido.in/` → Sign In → **Fleet Partner** tab | Partner's email & password |
| **Partner Dashboard** | `https://gorido.in/owner` | Full fleet & booking management access |
| **Register as Partner** | `https://gorido.in/owner-request` | New partner onboarding form |

---

## 🤖 AI Chatbot / Booking Assistant

> The AI chatbot is **built into the website** and requires **no separate login**.

| Feature | Where It Appears | Description |
| :--- | :--- | :--- |
| **AI Chat Widget** | Floating button on all pages | Gemini AI concierge for booking help |
| **AI Booking Flow** | `https://gorido.in/booking` | Natural language booking & fare queries |

---

## 📱 How to Sign In — Step by Step

### For Admin:
1. Go to `https://gorido.in`
2. Click the **Sign In** button (top-right in navbar)
3. Select the **Email / Admin** tab
4. Enter: `admin@gorido.in` / `Admin@123`
5. Click **Sign In →**
6. You will be redirected directly to the **Admin & Fleet Panel** at `/owner`

### For Customers:
1. Go to `https://gorido.in`
2. Click **Sign In**
3. Enter your **10-digit mobile number** (default tab)
4. Complete verification and access **My Bookings** & **Profile**

### For Fleet Partners:
1. Go to `https://gorido.in`
2. Click **Sign In** → Select **Fleet Partner** tab
3. Enter registered partner email & password
4. Access the **Partner Dashboard**

---

## 🚀 Production Deployment & HostArmada FTP

> The production frontend at **https://gorido.in** is deployed directly to HostArmada LiteSpeed web hosting via secure FTPS (explicit TLS).

### 🔑 HostArmada FTP Credentials

| Parameter | Value |
| :--- | :--- |
| **Host / Server** | `mumult3.hostarmada.net` |
| **Port** | `21` |
| **Protocol** | `FTPS (Explicit TLS)` |
| **Username** | `ftpaccount@gorido.in` |
| **Password** | `Z+Cuwb9=~r.PRj8wJPf` |
| **Remote Target Directory** | `/` (root public_html) |
| **Local Source Directory** | `client/dist` |

### ⚡ One-Command Deployment

To compile and deploy to the live server automatically:

```bash
# 1. Build the production bundle
cd client && npm run build

# 2. Deploy to HostArmada FTP (from project root)
npm run deploy:ftp
```

---

> **Note:** There is **no separate login page** for CRM, Vendor, or Analytics.  
> All admin modules are accessed through a **single admin login** at `admin@gorido.in`.
