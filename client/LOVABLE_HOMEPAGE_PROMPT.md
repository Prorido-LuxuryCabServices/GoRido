# GoRido - Homepage Design Specification & Master Prompt for Lovable

> **How to Use This Document**:  
> Copy and paste this prompt directly into [Lovable.dev](https://lovable.dev) to generate or iterate on the GoRido homepage. It contains complete design guidelines, visual references, color tokens, layout hierarchy, interactive behaviors, and production-ready copy.

---

## 1. Project Overview & Brand Identity

* **Product Name**: **GoRido** (`GoRido .`)
* **Industry**: Premium Car Rental, Outstation Cabs & Airport Transfers
* **Tone & Mood**: High-end, trustworthy, modern, clean, and frictionless. Inspired by Uber Black, Airbnb Luxe, and Sixt.
* **Core Value Proposition**: Seamless intercity and local travel with 100% transparent pricing, polite verified chauffeurs, and zero hidden charges.

### Design System & Color Palette
* **Primary Brand Blue**: `#1D61F2` (Royal Electric Blue — used for primary buttons, active tabs, accent text, and icons)
* **Secondary / Dark Slate**: `#0F172A` (Tailwind `slate-900` for bold titles and high-contrast text)
* **Body Text**: `#475569` (Tailwind `slate-600`) / `#64748B` (`slate-500`)
* **Surface & Backgrounds**:
  * Page Background: `#FFFFFF` with subtle top gradients (`slate-50/50` to white)
  * Card Surfaces: Pure White `#FFFFFF` with high-elevation soft drop-shadows: `shadow-[0_20px_50px_-12px_rgba(15,23,42,0.12),0_4px_16px_rgba(15,23,42,0.04)]`
  * Input Borders: `#E2E8F0` (`slate-200/90`), active focus ring `ring-2 ring-blue-500/20 border-[#1D61F2]`
* **Status & Trust Accents**:
  * Emerald Green: `#10B981` (Free cancellation, zero hidden charges)
  * Purple / Indigo: `#8B5CF6` (Instant confirmation, premium offers)
  * Amber / Gold: `#F59E0B` (Hourly packages, customer ratings)
* **Typography**:
  * Primary Font: `Plus Jakarta Sans` or `Inter` (sans-serif)
  * Headings: Extra-bold / Black (`font-extrabold` / `font-black`), tight tracking (`tracking-tight`)

---

## 2. Global Navigation Bar (Header)

* **Layout**: Sticky top navigation with subtle translucent backdrop-blur (`bg-white/90 backdrop-blur-md border-b border-slate-100`).
* **Brand Logo**:
  * Left: Blue car icon in rounded square + bold logo text **GoRido** with royal blue dot `.`.
* **Nav Links (Center)**:
  * `Home` (Active, font-semibold, blue dot indicator)
  * `Services & Fares` (Dropdown: Outstation Cabs, Airport Transfers, Hourly City Rentals)
  * `Fleet`
  * `Book Now`
  * `About`
  * `Contact`
* **Right Actions**:
  * `Sign In / Register` button: Solid royal blue `#1D61F2`, rounded-xl, font-bold, white text.
  * Mobile: Clean hamburger menu with slide-in drawer.

---

## 3. Section-by-Section Blueprint

### Section 1: Hero Section (Seamless Rides, Transparent Pricing)

#### Visual Composition
* **Background**:
  * Full-width right-side background visual: High-resolution black luxury BMW sedan driving dynamically on a multi-lane highway, with modern glass skyscrapers and skyline under a crisp daylight sky.
  * Left-side desktop gradient mask: Smooth fade into pure white (`from-white via-white/80 to-transparent`) so headline and text have 100% solid contrast and readability.
  * Top-Right Ambient Glow: Soft radial sky-blue gradient orb (`bg-gradient-to-bl from-blue-500/25 via-sky-400/15 to-transparent blur-3xl`).
  * Floating Badge (Top-Right): Pill card floating over sky:
    * Blue shield icon + bold text **"Safe. Reliable."** + subtext *"On-Time."*.

#### Left Column (Hero Content)
1. **Eyebrow Badge**: Soft blue pill badge (`bg-blue-50 border border-blue-200/80 text-blue-600 text-xs font-semibold px-4 py-1.5 rounded-full inline-flex items-center gap-2 mb-4`).
   * Content: `☆ Trusted by 10,000+ Happy Customers`
2. **Main Headline**:
   ```
   Seamless Rides,
   Transparent Pricing.
   ```
   * *"Transparent Pricing."* is highlighted in royal blue `#1D61F2`.
   * Styling: `text-4xl sm:text-5xl lg:text-[54px] font-extrabold text-slate-900 tracking-tight leading-[1.14]`.
3. **Subtitle**:
   * Text: *"Book one-way outstation cabs, hourly city rentals, and airport transfers with verified polite chauffeurs and zero hidden charges."*
4. **3 Feature Pills** (Row below subtitle):
   * `✓ Verified Chauffeurs` (Blue checkmark badge)
   * `🏷 Zero Hidden Charges` (Emerald price tag badge)
   * `⚡ Instant Confirmation` (Purple lightning badge)

---

### Section 2: Floating Multi-Service Booking Card

#### Container
* Wide horizontal card spanning across the lower hero with `rounded-3xl bg-white shadow-2xl border border-slate-200/80 overflow-hidden`.
* Grid: Split into **Left Sidebar (Tabs)** and **Right Form Area**.

#### A. Left Sidebar (Vertical Navigation Tabs)
* Width: ~240px (`lg:col-span-3 bg-slate-50/70 p-4 border-r border-slate-100 flex flex-col gap-2`).
* **Exactly 4 Tabs**:
  1. `🚗 Outstation One-Way` (Active by default: Solid royal blue `#1D61F2`, white text & icon, rounded-xl, shadow-md)
  2. `🔄 Outstation Round-Trip` (Inactive: Slate text, hover:bg-white)
  3. `🕒 Hourly Rentals` (Inactive)
  4. `✈ Airport Transfers` (Inactive)

#### B. Right Form Area (Input Row)
* **Standard 4-Column Balanced Grid** (`grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 w-full`):
  1. **PICKUP CITY**:
     * Label: `PICKUP CITY` (small uppercase bold gray)
     * Box: Rounded-2xl, border-slate-200, blue MapPin icon on left, select dropdown with major cities (e.g. `Delhi NCR`, `Mumbai`, `Bengaluru`, `Pune`, `Jaipur`), down chevron on right.
  2. **DESTINATION / DURATION**:
     * For Outstation: Blue MapPin icon, destination city selector (e.g. `Jaipur`, `Agra`, `Goa`).
     * For Hourly: Clock icon, package selector (`4 Hours / 40 KM`, `8 Hours / 80 KM`, `12 Hours / 120 KM`).
  3. **PICKUP DATE**:
     * Label: `PICKUP DATE`
     * Box: Calendar icon, date selector with current date formatted (`YYYY-MM-DD`).
  4. **PICKUP TIME / RETURN DATE**:
     * For One-Way / Hourly: Clock icon, time slot dropdown (e.g. `10:00 AM`, `01:16 PM`, etc.).
     * For Round-Trip: Calendar icon, return date picker.

* **Airport Mode (5 Integrated Fields)**:
  1. `TRIP`: Dropdown (*Airport Drop* or *Airport Pickup*).
  2. `PICKUP / DROP ADDRESS`: Search text input with live GPS location detect icon button.
  3. `AIRPORT / TERMINAL`: Plane icon, searchable datalist of major airport terminals (e.g. `Delhi IGI T3`, `Mumbai CSMIA T2`, `Bengaluru T1`).
  4. `DATE`: Calendar picker.
  5. `TIME`: Time slot selector.

#### C. Card Footer Row
* Border top separating form from footer (`pt-4 border-t border-slate-100/90 flex flex-col lg:flex-row items-center justify-between gap-5`).
* **Left: 3 Trust Micro-Features** (Outline circular icons):
  1. 🎯 **Free Cancellation** — *Up to 24 hrs*
  2. 🛡 **Best Price Guarantee** — *On every booking*
  3. 🎧 **24/7 Customer Support** — *Always here to help*
* **Right: Primary Action Button**:
  * Big rounded-2xl button in solid `#1D61F2` royal blue (`hover:bg-blue-700 shadow-lg shadow-blue-600/30 text-white px-8 py-3.5`):
  * Content:
    * Line 1: **"Find Available Cars →"** (Bold text with arrow)
    * Line 2: *"Compare prices & book instantly"* (Subtext in light blue)

---

### Section 3: Trust Bar, Live Stats & How It Works

1. **Brand Marquee / Trust Indicators**:
   * Continuous smooth ticker or logo wall of corporate and travel partners.
   * Key counters: `50,000+ Completed Trips`, `99.4% On-Time Pickup Rate`, `4.9★ Average Driver Rating`, `100+ Intercity Corridors`.
2. **"How GoRido Works" (3 Simple Steps)**:
   * **Step 1: Choose Route & Cab Type** (Select from Hatchback, Sedan, SUV, or Luxury).
   * **Step 2: Instant Transparent Quote** (All-inclusive fixed fares: tolls, state tax, and driver allowance included).
   * **Step 3: Chauffeur at Your Doorstep** (Real-time driver tracking, clean sanitized vehicle, zero cancellation drama).

---

### Section 4: Core Services Showcase (Clean Feature Cards)

* Grid of 4 sleek interactive cards with subtle watermark illustrations and badge tags:
  1. **One-Way Outstation Drops**: Pay only for one side. No return fare penalties.
  2. **Round-Trip Outstation**: Multi-day chauffeur stays, flexible itinerary, zero hassle.
  3. **Local Hourly Rentals**: Multiple stops within city limits for business meetings, shopping, and weddings.
  4. **Airport Express Transfers**: Guaranteed on-time airport pickup & drops with flight tracking and 30-min free waiting.

---

### Section 5: Featured Fleet Catalog

* Interactive tab filters: `All Fleet`, `Sedan (Dzire / Etios)`, `Executive (Honda City / Ciaz)`, `Premium SUV (Innova Crysta)`, `Luxury (BMW / Audi / Camry)`.
* **Vehicle Card Design**:
  * High-res car photography (side profile).
  * Specifications pill tags: `4 Passengers`, `2 Luggage Bags`, `AC / Clean Interior`, `Fuel Included`.
  * Pricing: Starting from `₹11 / km` or hourly flat rates.
  * CTA button: `Select & Book`.

---

### Section 6: Dynamic Pricing & Fare Transparency Engine

* Interactive comparison card highlighting GoRido vs Traditional Taxis:
  * Zero Surge Pricing vs High peak surges.
  * All-inclusive Tolls & Taxes vs Hidden roadside extras.
  * Verified Professional Chauffeurs vs Random unverified drivers.
  * Free Cancellation up to 24h vs Rigid cancellation fees.

---

### Section 7: Verified Rider Testimonials

* 3-column carousel or grid of authentic customer feedback:
  * Star rating (5/5 stars in amber).
  * Quote detailing outstation journey (e.g. Delhi to Jaipur, Mumbai to Pune).
  * Rider name, verified booking badge, route taken, and date.

---

### Section 8: Travel Guides & Road Trip Blog

* 3 editorial-style cards showcasing travel inspiration:
  * *"Top 10 Scenic Weekend Road Trips from Major Metros"*
  * *"How to Choose Between One-Way vs Round-Trip Outstation Cabs"*
  * *"Airport Transfer Checklist: Making Flights Stress-Free"*

---

### Section 9: Comprehensive Footer

* **Top Footer**:
  * Brand column: GoRido logo, mission statement, 24/7 emergency helpline number, support email.
  * Quick links: Services, Fleet, Business Travel, Airport Guide, FAQs, Terms of Service, Privacy Policy.
  * Popular Outstation Hubs: Delhi-Agra, Mumbai-Pune, Bengaluru-Mysuru, Chennai-Pondicherry.
* **Bottom Bar**:
  * Payment partner icons (Visa, Mastercard, UPI, RuPay, NetBanking).
  * Copyright notice: `© 2026 GoRido Technologies Inc. All rights reserved.`

---

## 4. Key Interactive Micro-Animations

* **Navbar**: Translucent blur on scroll with smooth elevation shadow.
* **Hero Search Card**:
  * Switching tabs triggers smooth cross-fade animation between input modes.
  * Location swap button (`⇄`) rotates 180 degrees smoothly on click.
  * Live GPS detect button pulses with feedback when fetching geolocation.
* **Buttons**:
  * Subtle hover lift (`translate-y-[-2px]`) and active tap depression (`scale-[0.98]`).
  * Shimmer or gradient glow on the main CTA button.
