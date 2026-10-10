---
title: GoRido - Founder Feedback and Requirements Brief
project: GoRido (economy, driver-provided car rental, India)
source: Founder review call with the developer (Hussain), transcribed from audio and cleaned up
site_status: Live at gorido.in, with known bugs and gaps
purpose: Input for an AI coding agent to produce a phased implementation plan
---

# GoRido: Founder Feedback and Requirements Brief

## 0. Instructions for the AI agent

**Your task:** read this whole document, inspect the existing GoRido codebase, then produce a phased implementation plan. The plan should contain tasks, dependencies, the files or modules likely to change, and acceptance tests for each task.

Rules:
1. Every requirement has an ID (e.g. `PRC-01`). Reference IDs in your plan.
2. Priorities are P0 (do first), P1 (next), P2 (later). "Basis" says whether the founder stated the priority or it was inferred. Treat inferred priorities as suggestions.
3. Do not invent requirements. If something is marked `UNCLEAR`, list it as an open question in your plan. Do not silently decide.
4. Where the founder gave an instruction and its reverse at different points, the later and more specific instruction wins. Those cases are noted.
5. Section 3 (copy rules) applies to every page, component, email, invoice and metadata string in the codebase, not only the pages named.
6. Section 11 (ProRido) is out of scope. Do not plan it.

Conventions: "Founder" is the business owner giving feedback. "Dev" is Hussain. "USP" means unique selling point.

---

## 1. Project context

**Business:** GoRido is an economy, driver-provided car rental service. It is the deliberate opposite of the sister brand ProRido ("if ProRido is heads, GoRido is tails").

| | ProRido (do NOT copy) | GoRido (target) |
|---|---|---|
| Positioning | Premium, luxury | Economy (not cheap) |
| Service focus | Airport | Outstation |
| Pricing message | All-inclusive fixed price, customisation | Per-km rate plus visible breakup |
| Audience | Time-poor, want one-shot booking | Price-aware, want the breakup before paying |
| Platform | WordPress | Coded (MERN) |

**Services:** Outstation (primary focus), Airport, Hourly. "Intercity" and "Outstation" are the same thing for GoRido (see `PRC-01`). Show one outstation service, not two.

**Brand principles**
- Economy is not cheap. Never make desperate or absolute claims such as "Rs 5 per km, nobody beats us".
- Every commitment must be practical and measurable. If it cannot be measured or delivered, remove it.
- Zero jargon. Write for people who do not use English business terms.
- Founder floated "zero frills, zero headache, zero complexity" as a tone direction. Treat it as a candidate, not final copy.
- Founder's test for any USP: *"If you were booking for your parents or friends and saw this line, would you be convinced?"*
- Lesson from ProRido: traction only came after adding stats bars, USP bars and trust signals. GoRido needs the same, with different numbers (see `HOME-05`).

**Known stack and infrastructure** (stated in the call)
- Frontend hosted on HostArmada (FTP access exists). Backend runs on Render (free tier, slow, can sleep). Media on Cloudinary. Payments via Razorpay only. Google Maps on the free tier. Google Search Console for SEO.
- Whether the FTP hosting supports Node.js is **unconfirmed** (`INF-01`).

---

## 2. Priority summary

| Phase | Items | Basis |
|---|---|---|
| **P0: tonight / tomorrow morning** | `PRC-01`, `PRC-02`, `PRC-03`, `SEO-01` (redirects), `QA-01` (pricing verification) | Stated: "highest priority" |
| **P1: next** | `QA-02` (end-to-end test orders), `HOME-02` to `HOME-06`, `FLEET-*`, `AIR-*`, `GEN-*` copy cleanup, `ADM-01` to `ADM-06`, `ADM-GST`, `INF-*` decisions | Mixed. QA-02, USP change, car-page changes and section reduction were stated as next. Admin items are inferred |
| **P2: later** | `HOME-01` (scroll-story hero), hero image regeneration, `BRAND-*`, auto-blogging, multi-gateway payments | Stated: "focus on visuals later" |

Founder's stated order: fix pricing and redirects, then run 2 to 3 real end-to-end orders, then change USPs, car-page content and section count, then visuals.

**Why P0:** conversion is low because visitors still switch to WhatsApp or calls. The site's pricing is inaccurate (round-trip and the +30 km / +2 hr rule are not included). If someone books a one-way trip today, the business has to honour it at a loss.

---

## 3. Global copy and content rules

### 3.1 Remove or replace

| Remove / avoid | Reason | Replace with |
|---|---|---|
| "One-way" (label, option, logic) | Not offered by any Indian provider; those who advertise it charge round-trip. Would be misleading | Nothing. Remove entirely, including leftover ProRido logic |
| "Self-drive" | Not a GoRido service | Remove |
| "Chauffeur" | Audience does not understand it (founder: people say "chiefer") | "Driver" |
| "Certified" (driver) | Sounds premium and is not meaningful | "Verified" or "Trusted" driver; keep simple |
| "100% verified cars / drivers" | Absolute, risky claim | A measurable alternative (agent: propose options, founder to approve) |
| "All-inclusive fixed pricing" | Nothing here is all-inclusive; customers want a breakup | Per-km rate first, full breakup on the next screen |
| "Free cancellation up to 2 hours", "search availability" | Not a real commitment | Remove |
| "Presence" (section heading) | Jargon | "Cities we serve" |
| "Live fleet dispatch active" | Meaningless to customers | "Available 24x7" |
| "Pre-cooled, sanitised cabs" | Not plain English | Remove |
| "Inclusive toll and parking" (airport) | Airport charges change often | "Transparent billing" |
| "Book Trip" button in fleet | "Trip" reads like outstation | "Book Now" |
| Visible phone number | Attracts spam; a human call is costly | "Book Now", "Contact Us", WhatsApp |
| Blog block on homepage | Not needed for an economy audience | Footer / nav link only |
| Word "hacks" (visible in a hero background image, right side) | Blacklisted keyword; can harm SEO | Remove from the image. Keep all such terms off the site (see `SEO-05`) |
| Luxury-led imagery and luxury-first ordering | Misleading for economy; audience does not want it | Economy-appropriate photos; luxury listed last |

### 3.2 Rules
- **GEN-01** Avoid duplicated information. State each fact only where it is relevant.
- **GEN-02** No absolute or unmeasurable claims anywhere (hero, USP bar, stats, meta descriptions).
- **GEN-03** Do not mirror ProRido's numbers, USPs or layout. If ProRido has X, GoRido should read as the opposite.
- **GEN-04** Show human faces and emotion (families, happy passengers, on-time arrivals) rather than only cars. Founder observed the airport page shows humans only in one small video.

---

## 4. Website requirements

### 4.1 Homepage

- **HOME-01 (P2) Scroll-story hero.** Replace the old-style hero (moving car / bus / looping video). Use a scroll-driven story. Storyline as described by the founder:
  1. A very clean car with a mature, decently dressed driver and basic fittings (not luxury).
  2. Passengers and family.
  3. A happy family setting off.
  4. The family returning.
  5. Happy drop-off, end-to-end experience, value for money.

  After the story, go straight to the booking widget, the cars and the services. No "how to book" section or extra information.
  - Founder shared two reference sites earlier: one for flow, keywords and use cases (an economy rental site), one for scroll-storytelling design (seen as a Facebook video). **These links are not in this transcript** (see Section 10).
- **HOME-02 (P1) Page length.** Maximum 4 scrolls. Every scroll advances the story. Every scroll has a clear Book Now option.
- **HOME-03 (P1) Nav and middle bar.** Make the menu more prominent. The focus should sit on the middle band: USPs, achievements and "Why GoRido".
- **HOME-04 (P1) USP selection.** Founder previously sent a list of 15 to 20 USPs. For GoRido, "reverse" the ProRido selection, keep only practical and measurable ones, and apply the parents/friends test from Section 1. The USP list itself is not in this transcript.
- **HOME-05 (P1) Stats bar.** Use large-scale, GoRido-specific numbers. Founder: "100+ hubs" (not "33 hubs"); airport coverage should be "all airports in India". Do not reuse ProRido's numbers.
- **HOME-06 (P1) Featured section.** Founder liked the colours and energy. Keep them. Remove duplicate service blocks lower down.
- **HOME-07 (P1) Hero car images.** Regenerate **only the front hero banner** images. "GoRido" appears **on the number plates only**. No badging or labels on the car body.
- **HOME-08 (P1) Cars section.** Remove city-specific labels (e.g. "Mumbai", "Bandra") so visitors do not think cars exist only there. Label cars by differentiator, not "everyday smart". Founder's illustrative categories: economy, best-selling, spacious, premium, luxury, ultra-luxury (his words: "just throwing out of the bag").
- **HOME-09 (P1) Cities and routes.**
  - Rename the section "Cities we serve" and list cities only.
  - Order logically, grouped by state or region. Currently Delhi, Mumbai, Bangalore, Delhi is jumbled.
  - Popular routes must be **heavily interlinked** (city page links to route pages and back, e.g. Delhi, Agra, Mumbai, Pune, each linking to "where can I go from here"). See `SEO-03`.
- **HOME-10 (P1) Payment trust.** Show payment method logos (UPI, cards, net banking) to build trust.
- **HOME-11 (P1) Contact CTA.** No visible phone number. Use Book Now, Contact Us, WhatsApp. On the homepage, one chat/WhatsApp entry point, not two.
- **HOME-12 (P1)** Overall problem statement from the founder: colours are fine but trust is not building. "It looks like there are 100 websites and this is the 101st." Differentiate with real USPs, human imagery and measurable claims.

### 4.2 Booking form and results

- **BOOK-01 Route heading.** Show "Delhi to Agra" style heading. Add a reverse (swap) button in the centre. Default pickup city: Delhi / NCR.
- **BOOK-02 Exact addresses.** Take an exact pickup address and an exact drop address (Google Maps autocomplete, free tier). Reason: rates differ depending on where inside a ~60 km radius of the destination city the customer wants to go.
- **BOOK-03 Times.** Take pickup time and drop / return time. Duration matters. Example: a customer who wants 10 hours at the destination is priced differently from one who wants 12.
- **BOOK-04 Outstation only round-trip.** See Section 5.
- **BOOK-05 Results screen.** Left side: vehicle with per-km rate. Right side: tentative total. Do not show "all-inclusive full price" here.
- **BOOK-06 Next screen.** Show the full breakup before the customer confirms the order: per-km rate, driver allowance, permit charges, toll, parking and any other applicable components. The customer sees the breakup, then pays.
- **BOOK-07 Garage-to-garage rule** is disclosed in Terms and Conditions only, not prominently in the UI (but it must exist there, or it is misleading).
- **BOOK-08 Customer accounts.** Purpose of login: customers can see past bookings and invoices; the business builds records for later use.
- **BOOK-09 Payment.** Razorpay only for now. Multiple gateways at checkout are not possible currently.

### 4.3 Fleet page and car cards

- **FLEET-01 Order.** Sort from basic to premium. Luxury and ultra-luxury go last. "Nobody is interested in luxury for this audience."
- **FLEET-02 Filters.** All filters in one line, with the **budget** filter (founder called it perfect) and sort placed alongside.
- **FLEET-03 Remove from cards and filters:** colour choices, gearbox, transmission (automatic / manual), fuel type (petrol), city tags. Reason: too much detail and it can change over time. Keep tier labels such as "Premium", "Comfort".
- **FLEET-04 Load all cars at once.** No "load more" or click-to-see-more.
- **FLEET-05 Button.** "Book Now" (not "Book Trip").
- **FLEET-06 "Not sure which cab fits your trip?"** Founder liked this helper. Move it higher up.
- **FLEET-07 Car detail / card layout.** Remove the separate feature sections (three of them, including the useless "AC / guaranteed" pointers). Keep three items: **passengers** and **luggage/bags** at the top of the card, and **one section for what is special about this car / ideal for** (e.g. recliner seat, captain seat, VIP). This gives the customer a use-case-based reason to pick that car.
- **FLEET-08** Remove duplicated services content from this page.

### 4.4 Airport page

Founder said this page "is looking good" overall. Changes:
- **AIR-01** Reduce the six benefit points to three, placed on the right. Move sections up to tighten spacing.
- **AIR-02** Remove the "never miss a flight" section.
- **AIR-03** Replace "live fleet dispatch active" with "available 24x7 (night bookings too)".
- **AIR-04** Chat / WhatsApp CTA appears twice (above and below). Keep one.
- **AIR-05** Remove the outstation / intercity content that appears on this page. Replace with **"Popular airport journeys"** covering all airports.
- **AIR-06** Replace the short looping video with a generic USP-infographic-style video that sells and builds trust. The current one loops and feels stale after 10 seconds.
- **AIR-07** Add human imagery: happy people reaching the airport on time.
- **AIR-08** Book CTA: de-emphasise call, emphasise WhatsApp.
- **AIR-09** "4.9 driver rating" is misleading (which driver?). Use a real average rating with a clear label, or remove.
- **AIR-10** Stats: "100+ hubs / all airports in India" (see `HOME-05`), not the airport count used on ProRido.
- **AIR-11** Pricing on this page is out of date (some cars have no price shown). Fix.
- **AIR-12** Replace "Meet and greet service, pre-cooled sanitised cabs, luggage assistance, inclusive toll and parking" wording with plain-language equivalents (see Section 3.1).

### 4.5 Other pages
- Footer or nav link for Blog and services. FAQ stays; do not embed blog content in FAQ.
- Keep a separate services section for each service instead of repeating service content on the homepage.

---

## 5. Pricing rules (business logic)

These are the P0 items.

- **PRC-01 (P0) Remove one-way.** Remove the one-way option, label and all backend/pricing logic, including traces left over from ProRido. Merge "Intercity" and "Outstation" into one outstation service. If someone already booked one-way, the business must honour it, so remove it immediately.
- **PRC-02 (P0) Outstation is always two-way (round trip).** Distance is billed as double the one-way distance.
- **PRC-03 (P0) Garage-to-garage buffer.** For every outstation booking add **+30 km and +2 hours** (15 km and 1 hour on each side). Show it in Terms and Conditions, not prominently. Include it in the tentative price and in the breakup.
- **PRC-04 Display.** Per-km rate first, tentative total second, full breakup on the next screen (see `BOOK-05`, `BOOK-06`).
- **PRC-05 Duration-based pricing.** Total hours between pickup and return affect price (see `BOOK-03`).
- **PRC-06 Distance basis.** Use exact pickup and drop addresses for distance (Google Maps, see `BOOK-02`).
- **PRC-07 Promo codes.** Cap outstation discounts at **5%, 8% or 10%**. Change the existing 15% (and any 20%) code to 5%.
- **PRC-08 Pricing engine.** Keep both the Excel-based upload and the admin UI editing (they are connected). Categories seen: airport transfer, category rules, kilometre, driver night charge. Founder noted toll/parking and intercity permit charges appeared to be missing (`UNCLEAR`, verify). Remove "self-drive" and "one-way" from the engine.

**Founder's mental model of the customer:** "Just tell me the breakup. What is the per-km rate? What is the driver allowance? What is the permit? Then give me the total."

---

## 6. Admin panel

### 6.1 What exists (as demoed)
- Manage bookings: payment status (paid, failed, refunded), booking status (confirmed, completed, cancelled), driver assignment.
- Invoices: GST invoice generated with the company name (a "Mobility Solutions Private Limited" entity). Founder liked it. Terms and Conditions can be copied onto the invoice.
- Inquiries / leads: list with a "view" page and saved notes. Includes leads from all website forms, tagged with the source page (e.g. outstation service page).
- Pricing engine (Section 5), blog manager (publish only), coupons, payment gateway (Razorpay).
- Customer accounts with booking history.

### 6.2 Requested changes

- **ADM-01 Vendor field (P1).** After "driver", add "vendor assigned". A vendor can have many drivers (founder example: 100), so vendor details must be recorded per booking.
- **ADM-02 Whitelisted customers and vendors (P1).** Two new sections. Vendors and customers are chosen from a **dropdown** when assigning. Bulk import: downloadable Excel template, upload once, plus a manual "Add" button for single entries. Customers exist already; vendors do not yet.
- **ADM-03 Manual booking (P1).** Add a "+" button so staff can create an agent booking and add a customer manually (for people who call or message on WhatsApp instead of booking online).
- **ADM-04 WhatsApp and email intake (P1).** Integrate WhatsApp (needs the WhatsApp Business API key; founder will generate it once the dev sends the steps) and email so these arrive in Inquiries alongside website forms (service pages, business inquiry, contact us).
- **ADM-05 Lead workflow (P1).** Inquiries currently have notes but no actions. Add the workflow:
  1. New lead (source tagged).
  2. **Send estimate.** Requirements are captured from the lead, price is linked from the site's pricing engine, staff verify dates and distance and edit if needed.
  3. Customer receives the estimate, reviews and accepts, then gets a **Pay Now** link.
  4. On payment it becomes an **invoice**, and a managed booking is created.
  5. Marking a lead as **"converted"** automatically creates the managed booking.
  6. Also allow driver assignment from the lead.

  Founder's reference: Zoho Invoice's estimate flow (free account). He asked the dev to create a dummy account and study it. Founder: "Without this, leads are useless if we can't convert them."
- **ADM-06 Blog scheduling (P1, if simple).** Add schedule-publish. Scheduled and auto-generated blogs should be visible in admin. Auto-blogging is planned for month 2 (see `SEO-04`).
- **ADM-GST (P1). GST logic on invoices.**

  | Situation | Tax shown |
  |---|---|
  | Service within the company's home state | CGST + SGST |
  | Service outside the home state | IGST (founder stated 5%, combined) |
  | UTGST | **Remove.** It was copied from an online source and is not needed |

  Founder believes the home state is **Uttarakhand** ("I think") but did not confirm (`UNCLEAR`). Founder plans the same fix on ProRido later.
- **ADM-07 (P2) Multiple payment gateways.** Not possible currently (Razorpay only). Dev to research options. Founder to send bank/gateway details. See Section 9.

---

## 7. SEO

- **SEO-01 (P0) 301 redirects.** Redirect all old URLs (the old site used different URL patterns, e.g. `.html`) to the new ones immediately. Otherwise direct traffic drops to zero and Google will not map the new pages. The team already has a backed-up list of old URLs. Do this before anything else goes live.
- **SEO-02 Search Console.** Add the `gorido.in` property (it was missing from the founder's dropdown). Access was granted to the founder's Google account during the call. Verify it is set up.
- **SEO-03 Internal linking.** Heavy hub-and-spoke: city pages link to route pages, route pages link to related routes and back. Founder: "SEO will be so heavy from day one that Google will really pick it up."
- **SEO-04 Blogs.** Launch with a **minimum of about 32 blogs**: at least one for every service, every city and every car. Auto-blogging (as on ProRido) is planned for month 2. Blogs live in the footer/nav, not on the homepage.
- **SEO-05 Blacklisted keywords.** Keep terms like "hacks", pornography and arms/ammunition out of all content, images, alt text and metadata. They can derail the site.
- **SEO-06 Competitor research.** Search Google for "economy car rental / cheap car rental / cost-effective car rental in India", study the top results for flows, keywords and use cases, and reflect what works.

---

## 8. Infrastructure and integrations

| ID | Topic | Status / decision | Next step |
|---|---|---|---|
| INF-01 | Hosting (HostArmada), FTP | Two FTP accounts visible (normal and "special/administrative"). Node.js support unconfirmed | Dev asks HostArmada support chat; founder sent documentation |
| INF-02 | Backend on Render (free tier) | Slow, can shut down or sleep. Dev recommends a paid plan. Founder open to paying | Decide plan and cost. Alternatively move backend to Node-capable hosting if INF-01 allows |
| INF-03 | Cloudinary | Holds images and videos. Cannot be replaced with Google Drive | May need a paid tier as media grows |
| INF-04 | Google Maps | Free tier for now | Dev sends usage limits and approximate paid cost |
| INF-05 | WhatsApp Business API | Needed for `ADM-04` | Dev sends generation steps; founder generates key |
| INF-06 | Payments (Razorpay) | Only gateway | Founder sends payment gateway details |
| INF-07 | Logo | Founder is unhappy with the current logo | See `BRAND-01` |

---

## 9. Pending inputs

**From the founder:** WhatsApp API key (after dev sends steps), payment gateway and bank details for GoRido, the updated logo (sent over WhatsApp), decisions on Render paid plan.
**From the dev:** Google Maps limits and cost estimate, WhatsApp API setup steps, HostArmada Node.js answer, gateway research, Zoho Invoice estimate-flow study, Search Console setup check.
**From the dev to the agent:** earlier voice notes, the 15 to 20 USP list and the reference-site links (see Section 10).

### BRAND-01 Logo (P2)
Current logo looks "kiddish". Use a black-and-white palette with very few colours. Use the version the founder sent on WhatsApp. Further logo details in the audio were unclear (`UNCLEAR`).

---

## 10. Open questions and unclear items

1. **Missing context.** The founder said he had sent earlier long voice messages, a list of 15 to 20 USPs, and two reference websites (economy rental for flow and keywords, scroll-story site for design). None of these are in this transcript. Ask the dev to attach them before planning `HOME-01` and `HOME-04`.
2. **"Blackline" website** was named as a model for ordering cities by state/country. The name may be a transcription error. Confirm.
3. **"Any10"** (webhook and plugin discussion) is most likely **n8n**. Confirm. It only affects ProRido (Section 11).
4. **Word "hacks"** in the hero background. Transcribed once, confirm the exact word and image.
5. **GST home state**, and whether IGST is 5%. Founder stated these from memory. Verify with the accountant.
6. **"Guaranteed on time"** was criticised on the homepage as a generic claim, yet appeared on the airport page in a passage the founder called good. Clarify whether it stays.
7. **"4.9 driver rating"**: keep with a proper label, or remove?
8. **Fixed vs breakup pricing.** Early in the call the founder said "everything will be fixed" for GoRido, later he said use per-km plus a breakup. This brief follows the later instruction.
9. **Fragments the transcription garbled:** "Electric car will be 9000", "799 car pricing not updated", parts of the logo discussion ("convert the rest into 4K"), and whether toll, parking and permit charges are truly missing from the pricing engine.
10. **"Intercity vs Outstation" navigation.** Founder said they are the same. Confirm whether to keep an "Intercity" label for SEO or show only "Outstation".

---

## 11. Out of scope: ProRido items mentioned in the same call (do not plan)

- Whether to migrate ProRido from WordPress to coded. Founder is reluctant unless there is a very strong reason (rework, broken links, redesign risk). Dev wants it for easier admin/customer interlinking and to avoid plugins. Separate call agreed.
- Moving payment / admin to a separate domain such as `pay.prodido.com`. Founder is fine with redirects.
- n8n webhook plugin for WordPress.
- Multi-gateway payment integration on ProRido. If the provider's tiers or limits are acceptable (founder cited figures like 50 / 100 / 1000 / 2000), integrate immediately without asking again.
- Applying the GoRido GST fix to ProRido later.

---

## 12. What the plan should contain

1. A P0 task list that can ship within one evening (pricing, redirects, verification).
2. A test plan: 2 to 3 real end-to-end orders, plus pricing test cases for Delhi to Agra and other routes (round-trip, +30 km, +2 hr, promo cap).
3. P1 tasks grouped by area (copy cleanup, fleet, airport, admin, GST, SEO).
4. P2 tasks (hero story, images, logo, auto-blogging, multi-gateway).
5. Dependencies (e.g. `INF-01` before any backend move; WhatsApp key before `ADM-04`).
6. A list of open questions from Section 10 that must be answered before specific tasks.
