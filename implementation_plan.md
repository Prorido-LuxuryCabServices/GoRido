# GoRido Pricing Architecture Analysis & Unification Plan

## Executive Summary & Findings: Are Pricing Logics Same or Different?

After auditing all frontend components, client datasets, backend models, and pricing controllers:

> [!IMPORTANT]
> **Conclusion:** The pricing logic is **NOT the same** across all pages. The application currently utilizes **4 disparate pricing layers**:
> 1. **Hardcoded Static Marketing Constants:** (Services cards, personal service pages, Presence city directory, Popular routes, Route landing pages) use static numbers baked into client `.js` data arrays (e.g., `startingPrice: 2985`, `fare: 5400`, `₹18/km`).
> 2. **8-Segment Static Configuration Matrix:** (`fleetSegmentsData.js`) defines fixed tier starting rates (`startingPerKm`: standard ₹18, premium ₹26, electric-ev ₹30, luxury-van ₹35, luxury-coach ₹60, executive-luxury ₹130, mid-luxury ₹210, ultra-luxury ₹850).
> 3. **Database Vehicle Document Tariffs:** (`Car.js` in MongoDBAtlas) defines vehicle-level rates (`pricePerDay`, `outstation_base_price`, `extra_km_rate`, `driver_allowance_day`, `city_base_price_1/2/3`, `airport_base_price`) used by `CarCard.jsx`, `FeaturedSection.jsx`, and `Cars.jsx`.
> 4. **Dynamic Backend & Booking Calculation Engine:** (`pricingController.js`, `bookingController.js`, `Booking.jsx`) executes multi-variable algebraic formulas factoring in round-trip distance (`distance * 2`), operational garage buffers (`+30 km`, `+2 hours`), daily minimums (`300 km/day * days`), night allowance (`₹500-₹600` between 10 PM - 6 AM), festive peak surcharges, coupon discounts, airport tolls/entry fees, and 5% GST tax breakups.

---

## Detailed Audit of the 7 Requested Sections

### 1. Featured Fleet Section (`FeaturedSection.jsx` & `CarCard.jsx`)
* **Files:** [`FeaturedSection.jsx`](file:///c:/Users/SKY/Desktop/CarRental-fullstack-main/client/src/components/FeaturedSection.jsx), [`CarCard.jsx`](file:///c:/Users/SKY/Desktop/CarRental-fullstack-main/client/src/components/CarCard.jsx)
* **Data Source:** MongoDB `Car` collection fetched into `AppContext.jsx` (`cars` array).
* **Sorting Logic:** 
  ```javascript
  cars.sort((a, b) => (a.starting_from || a.pricePerDay || a.airport_base_price || 0) - (b.starting_from || b.pricePerDay || b.airport_base_price || 0)).slice(0, 6)
  ```
* **Displayed Pricing Formula:**
  - **Daily Base Badge:** `car.outstation_base_price || car.pricePerDay || (tierInfo.perKm * 300)` labeled as `"2-Way Base (300 km + 2hr) /day"`.
  - **Per-Km Rate Badge:** `car.pricePerKm || car.extra_km_rate || segment.startingPerKm || 18` (`₹/km`).
  - **Driver Allowance Display:** `car.driver_allowance_day || (segment.id === 'standard' ? 500 : segment.id === 'premium' ? 750 : 600)`.

---

### 2. Fleet Section & Catalog (`FleetSegmentsShowcase.jsx`, `Cars.jsx`, `CarDetails.jsx`)
* **Files:** [`FleetSegmentsShowcase.jsx`](file:///c:/Users/SKY/Desktop/CarRental-fullstack-main/client/src/components/FleetSegmentsShowcase.jsx), [`Cars.jsx`](file:///c:/Users/SKY/Desktop/CarRental-fullstack-main/client/src/pages/Cars.jsx), [`CarDetails.jsx`](file:///c:/Users/SKY/Desktop/CarRental-fullstack-main/client/src/pages/CarDetails.jsx)
* **A. Fleet Segments Showcase (Homepage):**
  - Renders 8 curated tiers from [`fleetSegmentsData.js`](file:///c:/Users/SKY/Desktop/CarRental-fullstack-main/client/src/data/fleetSegmentsData.js).
  - Displays `"Fares from ₹{segment.startingPerKm} / km"`.
* **B. All Cars Catalog Page (`Cars.jsx`):**
  - **Sorting:** Sorted by `(a.airport_base_price || a.starting_from || a.pricePerDay || 0)`.
  - **Budget Filter:** Filters against `(c.starting_from || c.pricePerDay || c.airport_base_price || 0) <= maxPrice`.
  - **Card Tariff:** Displays `₹{car.pricePerDay || 5400} / day`, `₹{car.extra_km_rate || car.pricePerKm || 18}/km`, and `Day DA: +₹{car.driver_allowance_day}`.
* **C. Car Details Page (`CarDetails.jsx`):**
  - **Airport Starting Fare:** `car.airport_base_price || (Sedan: 2985, SUV: 3485, Luxury: 4285)`.
  - **Outstation Km Rate:** `car.extra_km_rate || car.pricePerKm || (Sedan: 18, SUV: 24, Luxury: 30) / km`.
  - **Outstation Daily Base:** `car.outstation_base_price || car.pricePerDay || 5400 / day`.
  - **Driver Allowance:** `car.driver_allowance_day` and `car.driver_allowance_night`.

---

### 3. Services Section & Service Detail Pages
* **Files:** [`ServiceCards.jsx`](file:///c:/Users/SKY/Desktop/CarRental-fullstack-main/client/src/components/ServiceCards.jsx), [`Services.jsx`](file:///c:/Users/SKY/Desktop/CarRental-fullstack-main/client/src/pages/Services.jsx), [`ServiceDetailPage.jsx`](file:///c:/Users/SKY/Desktop/CarRental-fullstack-main/client/src/pages/ServiceDetailPage.jsx), [`servicePageData.js`](file:///c:/Users/SKY/Desktop/CarRental-fullstack-main/client/src/data/servicePageData.js)
* **Logic:** Entirely static catalog objects:
  - **Airport Transfer:** From ₹2,985 (flat package incl. 50 km / 2 hrs).
  - **Intercity Outstation:** From ₹18/km (or ₹5,400/day base for 300 km).
  - **Hourly City Cabs:** From ₹2,800 (or ₹1,820 for 4 hrs / 40 km).
  - **Corporate Cab Service:** From ₹2,499/day.
  - **Private Group Van Rental:** From ₹3,499/day.
  - **Wedding Car Rental:** From ₹7,999/event.
  - **Chauffeur-Driven Luxury:** From ₹9,999/pkg.
  - **Group Charter Coach:** From ₹18,500/day.
* **Service Detail Fleet Matrix:** Embedded cards display hardcoded strings, e.g.:
  - Prime Airport Sedan: `"₹2,985 flat (incl 50 km / 2 hrs)"`, `"₹18/extra km • ₹240/extra hr (Day DA ₹500, Night DA ₹500)"`.

---

### 4. Booking Section (`Booking.jsx`, `pricingController.js`, `bookingController.js`)
* **Files:** [`Booking.jsx`](file:///c:/Users/SKY/Desktop/CarRental-fullstack-main/client/src/pages/Booking.jsx), [`pricingController.js`](file:///c:/Users/SKY/Desktop/CarRental-fullstack-main/server/controllers/pricingController.js), [`bookingController.js`](file:///c:/Users/SKY/Desktop/CarRental-fullstack-main/server/controllers/bookingController.js)
* **Calculation Workflow:**
  1. **Distance Resolution:** Google Maps Distance Matrix API returns exact road km, with instant fallback to [`cityDistances.js`](file:///c:/Users/SKY/Desktop/CarRental-fullstack-main/client/src/data/cityDistances.js).
  2. **Service Type Calculations:**
     - **Outstation (Round-Trip):**
       $$\text{RoadKm} = \text{DistanceKm} \times 2$$
       $$\text{TotalTravelKm} = \text{RoadKm} + 30\text{ km (garage buffer)}$$
       $$\text{TotalDays} = \max\left(1, \left\lceil \frac{\text{ReturnDate} - \text{PickupDate}}{24\text{ hours}} \right\rceil\right)$$
       $$\text{MinIncludedKm} = \text{TotalDays} \times 300\text{ km}$$
       $$\text{BillableKm} = \max(\text{TotalTravelKm}, \text{MinIncludedKm})$$
       $$\text{ExtraKmCharges} = (\text{BillableKm} - \text{MinIncludedKm}) \times \text{car.extra\_km\_rate}$$
       $$\text{DutyHoursAllowed} = (\text{TotalDays} \times 12) + 2\text{ hours (garage buffer)}$$
       $$\text{DurationCharges} = \max(0, \text{ActualHours} - \text{DutyHoursAllowed}) \times \text{car.extra\_hour\_rate}$$
       $$\text{DriverAllowance} = \text{car.driver\_allowance\_day} \times \text{TotalDays}$$
       $$\text{BaseFare} = \text{car.outstation\_base\_price} \times \text{TotalDays}$$
     - **Hourly City Rentals:**
       - $\le 4$ hrs: $\text{car.city\_base\_price\_1} \times 0.65$ (incl. 40 km / 4 hrs)
       - $\le 8$ hrs: $\text{car.city\_base\_price\_1}$ (incl. 80 km / 8 hrs)
       - $\le 10$ hrs: $\text{car.city\_base\_price\_2}$ (incl. 100 km / 10 hrs)
       - $\le 12$ hrs: $\text{car.city\_base\_price\_3}$ (incl. 120 km / 12 hrs)
       - Full Day: $\text{car.city\_full\_day\_price}$ (incl. 300 km / 24 hrs)
     - **Airport Transfers:**
       $$\text{Subtotal} = \text{car.airport\_base\_price} + \text{AirportEntryFee} + \text{AirportToll} + (\text{ExtraKm} \times \text{car.extra\_km\_rate}) + \text{Addons}$$
  3. **Night Charge:** If pickup time is between 10:00 PM and 06:00 AM, adds `car.driver_allowance_night` (typically ₹500 or ₹600).
  4. **Peak Festive Surcharge:** If date falls in active `peakDateRanges`, multiplies base by surge factor (e.g. $1.15\times$) + surcharge.
  5. **Discounts:** Validates promotional coupon against `minBookingAmount`, subtracts $\min\left(\frac{\text{Subtotal} \times \%}{100}, \text{MaxDiscount}\right)$.
  6. **Taxes & GST:**
     - Applies 5% GST on taxable amount.
     - Uttarakhand intra-state split: 2.5% CGST + 2.5% SGST.
     - Inter-state: 5% IGST.
  7. **Total Payable:** $\text{TaxableAmount} + \text{GSTTax}$.
  8. **Server-Side Re-validation:** Upon booking creation, [`bookingController.js`](file:///c:/Users/SKY/Desktop/CarRental-fullstack-main/server/controllers/bookingController.js) recalculates all variables server-side before persisting the document in MongoDB.

---

### 5. Airports Page (`AirportTransferPage.jsx`)
* **Files:** [`AirportTransferPage.jsx`](file:///c:/Users/SKY/Desktop/CarRental-fullstack-main/client/src/pages/AirportTransferPage.jsx), [`airportsData.js`](file:///c:/Users/SKY/Desktop/CarRental-fullstack-main/client/src/data/airportsData.js), [`Airport.js`](file:///c:/Users/SKY/Desktop/CarRental-fullstack-main/server/models/Airport.js)
* **Pricing Logic:**
  - Merges 33 static airport records with live database charges via `mergeAirportsWithDb(allAirportsData, airports)`.
  - Computes all-inclusive tier fares by adding dynamic tolls & parking to base vehicle fares:
    $$\text{TierFare} = \text{car.airport\_base\_price} + \text{airport.toll\_car} + \text{airport.entry\_fee}$$
  - Directory cards display `apt.startingFare` (fallback ₹2,985) or database-computed total.

---

### 6. Presence Page (`OurPresence.jsx`)
* **Files:** [`OurPresence.jsx`](file:///c:/Users/SKY/Desktop/CarRental-fullstack-main/client/src/pages/OurPresence.jsx), [`citiesData.js`](file:///c:/Users/SKY/Desktop/CarRental-fullstack-main/client/src/data/citiesData.js)
* **Pricing Logic:**
  - Reads from static data array `allCitiesData` in `citiesData.js`.
  - Priority Hubs show `"Transfers From ₹{hub.startingFare}"` (e.g., Delhi: ₹2,985, Mumbai: ₹3,185, Bengaluru: ₹3,285).
  - 100-city cards display `"From ₹{city.startingFare}"`.
  - When clicking "Book Now", forwards the user to `/booking?pickupLocation={cityName}` where dynamic calculation kicks in.

---

### 7. Other Pages Displaying Pricing
* **A. Route Landing Pages (`RouteLandingPage.jsx` & `cityRoutesData.js`):**
  - Displays static route tariff tables: Sedan ₹5,400 (₹18/km), SUV ₹7,200 (₹24/km), Innova ₹7,800 (₹26/km), Luxury ₹39,000 (₹130/km).
  - Day DA ₹500–₹1,000, Night DA ₹500–₹1,000.
* **B. Popular Routes & Airports Carousel (`PopularRoutesAirports.jsx`):**
  - Hardcoded route fare chips: Delhi to Agra ₹8,600, Mumbai to Pune ₹6,440, Bengaluru to Mysore ₹6,260, Delhi to Jaipur ₹11,120.
* **C. Customer Bookings History (`MyBookings.jsx` & `BookingConfirmation.jsx`):**
  - Reads persistent `booking.totalPrice` and `booking.fareBreakdown` recorded at checkout time.
* **D. Admin Manage Pricing (`ManagePricing.jsx`):**
  - Manages database rules in `PricingRule`, coupons in `Coupon`, airport tariffs in `Airport`, and bulk CSV syncs for fleet rates.

---

## Comparative Matrix

| Page / Component | Price Source | Is Live from DB? | Factors In Tolls/GST? | Factors In Distance/Time? |
| :--- | :--- | :---: | :---: | :---: |
| **Featured Fleet** | `cars` array in MongoDB | Yes | No (Base only) | No (Static day/km base) |
| **Fleet / Cars Page** | `cars` array in MongoDB | Yes | No (Base only) | No (Static day/km base) |
| **Fleet Segments (8 Tiers)** | `fleetSegmentsData.js` | No (Static) | No | No (Starting rate only) |
| **Services & Detail Pages** | `servicePageData.js` | No (Static) | No | No (Indicative starting from) |
| **Airports Page** | Hybrid (`cars` DB + `airports` DB) | Yes | Yes (Tolls + Entry included) | No (Flat 50km/2hr base) |
| **Our Presence (100 Cities)**| `citiesData.js` | No (Static) | No | No (Starting from transfer) |
| **Route Landing Pages** | `cityRoutesData.js` | No (Static) | Estimated Toll shown | Fixed package tariffs |
| **Booking Page** | Live Engine (`pricingController.js`) | Yes | Yes (All-inclusive + 5% GST) | Yes (Exact Google Road KM + Hours) |

---

## Action Plan: Unified Dynamic Pricing Engine (Single Source of Truth)

To eliminate price discrepancies between marketing pages, catalog pages, and the checkout step:

### Phase 1: Shared Pricing Utility (`sharedPricingEngine.js`)
1. Create a client-side isomorphic calculation utility that mirrors the backend `pricingController.js`.
2. Both marketing pages, car cards, and checkout will use the exact same calculation function.

### Phase 2: Dynamic Baseline Resolver for Static Pages
1. Replace hardcoded prices in `servicePageData.js`, `citiesData.js`, and `cityRoutesData.js` with dynamic computed getters:
   - Example: Instead of hardcoded `startingFare: 2985`, compute `getLowestFareForCity(city, cars)`.
   - Instead of static route tariffs, dynamically calculate `(route.distanceKm * 2 + 30) * car.extra_km_rate + (days * DA)`.

### Phase 3: Synchronized Admin Pricing Dashboard
1. Ensure updates in Admin (`/owner/manage-pricing`) or CSV upload immediately invalidate cached rates across the entire application.
2. Provide a unified API endpoint `/api/pricing/summary` that serves lowest rates per service, per tier, and per airport to all frontend pages.
