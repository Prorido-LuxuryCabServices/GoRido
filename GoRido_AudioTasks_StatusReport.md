# GoRido Audio Transcript — Tasks Status Report
> Source: `merged_file.txt` (voice notes transcribed via TurboScribe)  
> Prepared: 2026-09-25

---

## 🌐 WEBSITE / HOMEPAGE

### ✅ DONE
- Live deployed at **gorido.in** (confirmed in audio)
- Featured cars section — colour scheme is vibrant and energetic ✔
- Intercity, Outstation, Airport, Hourly services shown on homepage ✔
- WhatsApp / Book Instant CTA buttons present ✔
- Popular intercity routes section present ✔
- Promo code/coupon system exists in admin ✔
- Google Maps API integrated (free tier) ✔
- Pickup & drop location fields exist ✔
- Search console listing started for gorido.in ✔

### ❌ NOT DONE / PENDING
- **Remove "One Way" option** across the entire site (no player in India offers true one-way; must be removed immediately — critical)
- **USPs / Achievements section** needs to be filled with GoRido-specific, measurable, practical USPs (not copied from ProRido)
- **Homepage design flow** should be scroll-storytelling (video-style): car → family boarding → happy journey → value drop — not static/old banner
- **Gorido branding on number plates** of featured cars (front banner only — not badge/label on sides)
- **Remove duplicate "Services" section** on homepage (intercity, airport, outstation listed in two places)
- **Remove "Why Mumbai?" / city name** under each car in featured section (misleading — looks city-locked)
- **Remove blog section from homepage** (not relevant for this audience; move to links/separate section)
- **Remove "Hacks" keyword** from background image — SEO blacklisted word
- **Homepage max 4 scroll sections**, each with a clear "Book Now" CTA
- **Don't show phone number visibly** — replace with "Contact Us → WhatsApp" flow; avoid spam
- **Remove 100%** verified language ("100% verified drivers" is risky/unverifiable claim)
- **Logo update** — current logo looks "kiddish"; use black & white, clean version; GoRido cars should appear moving forward not under the text
- **Remove "Presence" word** — replace with "Cities We Serve" or similar
- **Remove "Free Cancellation"** claim (no policy confirmed)
- **Remove "All-inclusive fixed pricing"** — GoRido audience wants per-km breakup, not lump sum
- **Remove "Chauffeur"** word across entire site — use "Driver" (audience doesn't know the word)
- **Remove "Certified Chauffeur"** — replace with "Verified Driver"
- **Remove "Auto/Manual Gearbox", petrol type, colour choice** from fleet/car cards
- **Remove "Self-Drive" word** from pricing engine display
- **Remove "one-way"** from pricing engine

---

## 🚗 FLEET / CAR PAGES

### ✅ DONE
- Fleet page exists with car cards
- Budget, seater info displayed
- Scroller / filter section present

### ❌ NOT DONE / PENDING
- **Car ordering** should go: Economy → Hot Selling → Spacious → Premium → Luxury (not reverse)
- **Remove colour options** (white, silver, etc.) — no guaranteed colour
- **Remove gearbox (automatic/manual)** — may change; misleading
- **Remove petrol/city** labels
- **Remove "Trip" word** from "Book Trip" — use "Book Now"
- **Load full fleet upfront** — don't hide behind a click/load more initially
- **Car USP section**: each car should show bags count, passenger count + unique USP (e.g. recliner seat, captain seat, VIP cabin) — remove the generic "ideal for" section and merge into car card
- **Show Gorido number plate branding** on the front-banner car image

---

## ✈️ AIRPORT PAGE

### ✅ DONE
- Airport transfer page exists
- Meet & Greet section, USPs listed
- Small video playing on the page
- 24×7 availability mentioned

### ❌ NOT DONE / PENDING
- **Remove "Pre-cooled", "Sanitised"** language — not economy relevant
- **Remove "Assistance with luggage"** — replace with simpler language
- **Replace "Transparent Toll & Parking Inclusive"** with "Zero Hidden Fees" (toll/parking varies at every airport)
- **Replace small video with USP infographic video** — the loop video gives no message; should tell a trust-building story
- **Fix "4.9 Driver Rating"** — clarify if it's average; currently misleading
- **Replace "33 hubs"** with "100+ hubs" — and separate airport count from city count
- **Remove phone number CTA** from airport page → use WhatsApp instead
- **Reduce the 6-point section** to 3 points on right side
- **Remove "Never Miss a Flight" duplicate section** (appears twice on page)
- **Remove "Live Fleet Dispatch Active"** — replace with simple "24×7 Available"
- **Remove outstation/intercity routes** showing up inside airport page — not relevant
- **Fix pricing** — ₹799 car pricing not updated on airport page

---

## 💰 PRICING ENGINE (Admin)

### ✅ DONE
- Pricing engine exists linked to Excel + admin panel
- Has: Kilometer rates, Driver Night Charge, Airport Transfer, Category Rules
- Promo codes / coupons work
- Schedule pricing toggle exists (basic)

### ❌ NOT DONE / PENDING
- **Add Intercity/Outstation permit charges** to pricing engine
- **Add Parking charges** field
- **Add "Published / Scheduled" toggle** so price updates can be staged
- **Auto-blog scheduling** integrated into pricing/content scheduler (Month 2 priority)
- **Remove "One Way" pricing** from outstation engine — charge double + 30km always
- **Add rule: Outstation = Round Trip always + 30km garage-to-garage + 2hrs driver allowance** (HIGHEST PRIORITY — implement immediately)
- **Per-km rate on left, tentative total on right** in the booking widget (not just total)

---

## 🧑‍💼 ADMIN PANEL

### ✅ DONE
- Managed Bookings panel exists
- Payment status update: Paid / Failed / Refunded ✔
- Booking status: Confirmed / Completed / Cancelled ✔
- Driver assignment works ✔
- GST Invoice generation (CGST/SGST) works ✔
- Inquiry/Lead management section exists ✔
- Coupon management exists ✔

### ❌ NOT DONE / PENDING
- **Remove UTGST** from invoice — only CGST+SGST (same state = Uttarakhand) or IGST (outside Uttarakhand)
- **GST logic**: Services in Uttarakhand → CGST + SGST; Services outside → IGST 5% combined
- **Add "Vendor Assigned" section** in Manage Bookings — alongside Driver Assignment
- **Whitelisted Vendors section** — separate from Whitelisted Customers; dropdown-selectable
- **Whitelisted Customers section** — with dropdown/manual add
- **Excel bulk upload** for vendors & customers (download template → fill → upload)
- **Add "+" button in Managed Bookings** to create agent/manual bookings (for calls/WhatsApp orders)
- **Lead → Estimate → Invoice workflow** missing: leads should convert → send estimate → customer accepts → pay now → auto-create booking
  - Reference: Zoho Invoice estimate flow (create dummy Zoho account to study)
- **WhatsApp integration** for inquiries — bookings coming via WhatsApp should land in admin CRM
- **Email integration** for inquiries — all contact forms + email replies should appear in CRM
- **Inquiry source tracking** — which page the inquiry came from (Outstation page, Airport page, etc.)
- **Action buttons on Inquiry view** — currently shows notes only; needs: "Mark Converted", "Send Estimate", "Assign Driver", "Send Payment Link"
- **WhatsApp API key** needed from client (confirmed to be collected)
- **Add gorido.in** to Google Search Console (partially done — email access granted to arshsekhar418)

---

## 💳 PAYMENT GATEWAY

### ✅ DONE
- Razorpay integrated as primary gateway ✔
- `payment_capture: 0` (manual capture) mode available in `createPaymentOrder` ✔
- `captureStatus: "authorized"` field tracked in Booking model ✔
- `capturePayment` admin endpoint exists for manual capture ✔
- Webhook handler for `payment.authorized` / `payment.captured` events ✔
- Multiple gateway scaffolding: PhonePe, GPay, OpenBook (stub/demo level)

### ❌ NOT DONE / PENDING
- **24-Hour Auto-Capture Cron Job NOT implemented** — the most critical missing piece (see separate section below)
- **No `node-cron` or scheduler package** installed in server
- **GoRido payment gateway credentials** not yet received from client (confirmed to be sent)
- **Multiple payment gateway (live) integration** — PhonePe, GPay, OpenBook are stubs only
- **Payment link from admin** to customer — not yet wired into inquiry/estimate flow

---

## 🗺️ SEO & CONTENT

### ✅ DONE
- Site deployed and basic routes present
- Google Search Console access granted

### ❌ NOT DONE / PENDING
- **Old ProRido URL redirects** to GoRido — must be done immediately to preserve traffic
- **30+ initial blogs** — minimum 1 per city, per service, per car (for backlinks and Google indexing)
- **Auto-blog scheduler** (planned for Month 2)
- **Intercity SEO pages** — state-level → city-level → city-pair level deep linking (e.g., Delhi → Agra with sub-pages for pickup/drop combinations)
- **Remove "Hacks" background image** — blacklisted SEO keyword

---

## 🖥️ BACKEND / INFRASTRUCTURE

### ✅ DONE
- Node.js Express backend on Render (free tier) ✔
- MongoDB with Mongoose ✔
- Cloudinary for images/videos ✔
- FTP access to hosting server (Hostarmada) given ✔

### ❌ NOT DONE / PENDING
- **Render is free tier** — slow cold starts, auto-shutdown after inactivity; upgrade to paid Render for production
- **Google Maps API limit** — currently on free tier; cost estimate to be sent to client
- **ProRido payment gateway multi-integration** link to be sent and integrated
- **Backend shift decision** (WordPress front → full Node.js) — pending separate call; currently on WordPress frontend + Node.js backend (hybrid)
- **Domain redirect** for admin panel — `annotation.prodido.in` or `pay.prodido.com` decision pending

---

> [!IMPORTANT]
> **3 things marked as HIGHEST PRIORITY by client:**
> 1. Remove "One Way" immediately — users may book and we'd have to honour it
> 2. Fix outstation pricing rule: Round-trip + 30km (garage-to-garage) + 2hr driver allowance
> 3. 24-hour payment capture delay (see payment section + Option 1 analysis)
