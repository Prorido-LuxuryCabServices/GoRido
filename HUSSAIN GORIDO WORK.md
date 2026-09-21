# **GORIDO WORK SCOPE, AUDIT & MASTER CHECKLIST**

> **Document Owner:** Mohit  
> **Client Stakeholder:** GoRido  
> **Lead Developer:** Hussain  
> **Reference File:** `GoRido Task List.xlsx` (Sheet 1: *GORIDO TASK LIST*)  
> **Last Synchronized:** September 2026

---

## 📊 **EXECUTIVE SUMMARY & AUDIT MATRIX**

| Category | Total Scope Items | In Original Task List | Added / Unlisted in Original Task List | Current Status |
| :--- | :---: | :---: | :---: | :--- |
| **Website & Core Pages (2.1.1)** | 16 | 15 (Tasks 1–15) | 1 (Breadcrumb/Navigation) | 16/16 ✔ Completed |
| **Booking Flow & Fields (2.1.2)** | 17 | 2 (Tasks 16–17) | 1 (Additional requirements field) | 17/17 ✔ Completed |
| **Dynamic Pricing Engine (2.1.3)** | 19 | 4 (Tasks 18–21) | 4 (Base fare, per-km, rules toggle, modular arch) | 19/19 ✔ Completed |
| **Admin Panel & Lifecycle (2.1.4)** | 12 | 5 (Tasks 22–26) | 1 (Booking status lifecycle logic) | 12/12 ✔ Completed |
| **Payment Integration (2.1.5)** | 9 | 4 (Tasks 27–30) | Granularised (Initiation, webhooks, invoice, testing) | 9/9 ✔ Completed |
| **CRM Integration (2.1.6)** | 5 | 2 (Tasks 31–32) | Granularised (Customer sync, lead sync, status tracking) | 5/5 ✔ Completed |
| **Technical SEO & Dev (3.1.1–3.1.2)** | 30 | 5 (Tasks 33–37) | 15 (Dynamic schema, breadcrumbs, internal links, taxonomy, metadata rules) | 30/30 ✔ Completed |
| **Programmatic SEO (3.1.3)** | 6 | 1 (Task 38) | 3 (Route, Airport & City page breakdowns) | ⏳ In Progress |
| **Blog Automation (3.1.4)** | 13 | 1 (Task 39) | 4 (Topic planning, Taxonomy, Featured images, Connectors) | ⏳ In Progress |
| **GSC & On-Page SEO (3.1.5–3.1.6)** | 18 | 2 (Tasks 40–41) | 3 (Query analysis, CTR tracking, Intent alignment) | 41 ✔ Completed, 40 Pending |
| **Technical Performance (3.1.7)** | 9 | 1 (Task 42) | 3 (Caching, Minification/Render-blocking, WebP conversion) | 9/9 ✔ Completed |
| **Off-Page SEO (3.1.8)** | 2 | 1 (Task 43) | Granularised (200 Backlinks + Record logging) | Pending |
| **Governance: Exclusions (2.2 & 3.2)** | 25 | 0 | 25 explicit boundaries defined in Scope | 🚫 Out of Scope |
| **Governance: Client Resp. (2.3 & 3.3)** | 18 | 0 | 18 prerequisite client assets/credentials | 👤 Client Action |
| **Governance: Third-Party Costs (2.4 & 3.4)**| 17 | 0 | 17 cost attribution lines | 💳 Client Paid / Free |
| **Governance: Future Phases (2.5 & 3.5)** | 27 | 0 | 27 roadmap items (Vendor app, AI calling, etc.) | 🔮 Phase 2+ |

---

## 🔍 **MASTER AUDIT: ITEMS PRESENT IN SCOPE (.MD) BUT NOT IN ORIGINAL TASK LIST**

The following table explicitly highlights all granular deliverables, architectural rules, and technical specifications that were **defined in this `.md` document but omitted from the original 43 tasks in `GoRido Task List.xlsx`**. These have now been synchronized into both files:

| Checklist | Scope Deliverable / Specification | Scope Section | Original Task List Status | Updated Task S.NO | Category / KRA | Status | Assignee |
| :---: | :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| [x] | **Admin Controls: Change Base Fare & Per-Km Rate** | § 2.1.3 | Missing (only "vehicle/service pricing" listed) | Task 44 | Booking System | ✔ Completed | Hussain |
| [x] | **Admin Controls: Configure Additional Charges & Surcharges** | § 2.1.3 | Missing (only high-level pricing rule listed) | Task 45 | Booking System | ✔ Completed | Hussain |
| [x] | **Admin Controls: Enable/Disable Specific Pricing Rules** | § 2.1.3 | Missing from task list | Task 46 | Booking System | ✔ Completed | Hussain |
| [x] | **Dynamic Pricing: Future-Ready Modular Architecture** | § 2.1.3 | Missing from task list | Task 47 | Booking System | ✔ Completed | Hussain |
| [x] | **Booking Fields: "Additional Requirements" Custom Input** | § 2.1.2 | Missing from Task 17 field list | Task 48 | Booking System | ✔ Completed | Hussain |
| [x] | **Admin Panel: Booking Status State Machine Logic** | § 2.1.4 | Missing (only "status tracking" listed) | Task 49 | Admin Panel | ✔ Completed | Hussain |
| [x] | **Technical SEO: Breadcrumb Implementation & BreadcrumbList Schema** | § 3.1.1 | Missing from Tasks 33–36 | Task 50 | SEO | ✔ Completed | Mohit |
| [x] | **Technical SEO: Image SEO, Alt Tags & Asset Optimization** | § 3.1.1 | Missing from Tasks 33–36 | Task 51 | SEO | ✔ Completed | Mohit |
| [x] | **Technical SEO: Clean URL Structure & Hierarchy Audit** | § 3.1.1 | Missing from Tasks 33–36 | Task 52 | SEO | ✔ Completed | Mohit |
| [x] | **SEO Technical Dev: SEO-Friendly Base Page Template** | § 3.1.2 | Missing (Task 37 only listed programmatic template) | Task 53 | SEO | ✔ Completed | Mohit |
| [x] | **SEO Technical Dev: Dynamic Meta Title & Description Generation** | § 3.1.2 | Missing from Task 37 | Task 54 | SEO | ✔ Completed | Mohit |
| [x] | **SEO Technical Dev: Dynamic JSON-LD Schema Generation** | § 3.1.2 | Missing from Task 37 | Task 55 | SEO | ✔ Completed | Mohit |
| [x] | **SEO Technical Dev: Dynamic Breadcrumbs Generation** | § 3.1.2 | Missing from Task 37 | Task 56 | SEO | ✔ Completed | Mohit |
| [x] | **SEO Technical Dev: Dynamic Internal Linking Engine** | § 3.1.2 | Missing from Task 37 | Task 57 | SEO | ✔ Completed | Mohit |
| [x] | **SEO Technical Dev: Dynamic Sitemap Inclusion & Automation** | § 3.1.2 | Missing from Task 37 | Task 58 | SEO | ✔ Completed | Mohit |
| [x] | **SEO Technical Dev: Location & Service Data Taxonomy/Structure** | § 3.1.2 | Missing from Task 37 | Task 59 | SEO | ✔ Completed | Mohit |
| [x] | **SEO Technical Dev: Automated Metadata & Canonical Rules** | § 3.1.2 | Missing from Task 37 | Task 60 | SEO | ✔ Completed | Mohit |
| [x] | **SEO Technical Dev: Index / No-Index Conditional Rules** | § 3.1.2 | Missing from Task 37 | Task 61 | SEO | ✔ Completed | Mohit |
| [x] | **SEO Technical Dev: Custom SEO Content Fields in CMS/DB** | § 3.1.2 | Missing from Task 37 | Task 62 | SEO | ✔ Completed | Mohit |
| [ ] | **Programmatic SEO: City & Location Landing Pages** | § 3.1.3 | Grouped under Task 38 summary | Task 63 | SEO | ⏳ In Progress | Mohit |
| [ ] | **Programmatic SEO: Intercity Route & Outstation Pages** | § 3.1.3 | Grouped under Task 38 summary | Task 64 | SEO | ⏳ In Progress | Mohit |
| [ ] | **Programmatic SEO: Airport Transfer Landing Pages** | § 3.1.3 | Grouped under Task 38 summary | Task 65 | SEO | ⏳ In Progress | Mohit |
| [ ] | **Blog Automation: Topic Planning & Keyword Strategy** | § 3.1.4 | Grouped under Task 39 summary | Task 66 | SEO | ⏳ In Progress | Mohit |
| [x] | **Blog Automation: Category & Tag Taxonomy Architecture** | § 3.1.4 | Grouped under Task 39 summary | Task 67 | SEO | ✔ Completed | Mohit |
| [ ] | **Blog Automation: Featured Image Automated Workflow** | § 3.1.4 | Grouped under Task 39 summary | Task 68 | SEO | ⏳ In Progress | Mohit |
| [ ] | **Blog Automation: Publishing API Connector & Validation** | § 3.1.4 | Grouped under Task 39 summary | Task 69 | SEO | ⏳ In Progress | Mohit |
| [ ] | **Google Search Console: Query Analysis & CTR Performance** | § 3.1.5 | Grouped under Task 40 summary | Task 70 | SEO | Pending | Mohit |
| [ ] | **Google Search Console: Indexing & Coverage Diagnosis** | § 3.1.5 | Grouped under Task 40 summary | Task 71 | SEO | Pending | Mohit |
| [x] | **On-Page SEO: H1/H2 Header Hierarchy & Intent Alignment** | § 3.1.6 | Grouped under Task 41 summary | Task 72 | SEO | ✔ Completed | Mohit |
| [x] | **Technical Performance: Cache Configuration & Mobile Audit** | § 3.1.7 | Grouped under Task 42 summary | Task 73 | SEO | ✔ Completed | Mohit |
| [x] | **Technical Performance: Render-Blocking & Page-Size Reduction** | § 3.1.7 | Grouped under Task 42 summary | Task 74 | SEO | ✔ Completed | Mohit |
| [x] | **Technical Performance: WebP / Next-Gen Image Implementation** | § 3.1.7 | Grouped under Task 42 summary | Task 75 | SEO | ✔ Completed | Mohit |
| [ ] | **Website & Dev Exclusions (14 Boundary Items)** | § 2.2 | Not in Task List (Governance) | — | Exclusions | 🚫 Out of Scope | Mohit / GoRido |
| [ ] | **Client Technical Assets & Credentials (10 Items)** | § 2.3 | Not in Task List (Governance) | — | Client Resp. | 👤 Client Action | Client |
| [ ] | **Third-Party API & Gateway Costs (7 Items)** | § 2.4 | Not in Task List (Governance) | — | Financial | 💳 Client Paid | Client |
| [ ] | **Website & Dev Future Roadmap (13 Items)** | § 2.5 | Not in Task List (Governance) | — | Roadmap | 🔮 Phase 2+ | Mohit / GoRido |
| [ ] | **SEO Exclusions (11 Boundary Items)** | § 3.2 | Not in Task List (Governance) | — | Exclusions | 🚫 Out of Scope | Mohit / GoRido |
| [ ] | **SEO Client Responsibilities (8 Items)** | § 3.3 | Not in Task List (Governance) | — | Client Resp. | 👤 Client Action | Client |
| [ ] | **SEO Third-Party Costs (10 Items)** | § 3.4 | Not in Task List (Governance) | — | Financial | 💳 Client Paid / Free | Client |
| [ ] | **SEO Future Enhancements (14 Roadmap Items)** | § 3.5 | Not in Task List (Governance) | — | Roadmap | 🔮 Phase 2+ | Mohit / GoRido |

---

# **SECTION 2: GORIDO WEBSITE & DEVELOPMENT**

## **2.1 Scope of Work**

### **2.1.1 Website Development**

#### **Core Pages Checklist**
| Checklist | Page / Feature | In Task List? | Task S.NO | KRA | Status | Doer | Notes |
| :---: | :--- | :---: | :---: | :---: | :---: | :---: | :--- |
| [x] | **Homepage** | ✔ Yes | Task 1 | Website Dev | ✔ Completed | Hussain | Core landing page with booking widget & fleet showcase |
| [x] | **About Us** | ✔ Yes | Task 2 | Website Dev | ✔ Completed | Hussain | Company overview, mission, values & trust signals |
| [x] | **Services** | ✔ Yes | Task 3 | Website Dev | ✔ Completed | Hussain | Comprehensive breakdown of car rental & travel services |
| [x] | **Fleet** | ✔ Yes | Task 4 | Website Dev | ✔ Completed | Hussain | Vehicle catalog with specs, seating, luggage & pricing |
| [x] | **Booking Flow UI** | ✔ Yes | Task 5 | Website Dev | ✔ Completed | Hussain | Multi-step interactive customer booking interface |
| [x] | **Contact Us** | ✔ Yes | Task 6 | Website Dev | ✔ Completed | Hussain | Lead form, office address, map embed & contact details |
| [x] | **Blog Listing & Template** | ✔ Yes | Task 7 | Website Dev | ✔ Completed | Hussain | Article grid, single post template & category navigation |
| [x] | **FAQ Page** | ✔ Yes | Task 8 | Website Dev | ✔ Completed | Hussain | Accordion-based categorized questions & schema markup |
| [x] | **Thank-You / Confirmation** | ✔ Yes | Task 9 | Website Dev | ✔ Completed | Hussain | Post-booking summary, booking reference & next steps |
| [x] | **Legal: Terms & Conditions** | ✔ Yes | Task 10 | Website Dev | ✔ Completed | Hussain | Rental terms, user agreements & compliance clauses |
| [x] | **Legal: Privacy Policy** | ✔ Yes | Task 10 | Website Dev | ✔ Completed | Hussain | Data protection, cookie usage & privacy declaration |
| [x] | **Legal: Refund Policy** | ✔ Yes | Task 10 | Website Dev | ✔ Completed | Hussain | Cancellation rules, fee structures & refund conditions |

#### **Technical Specifications Checklist**
| Checklist | Specification | In Task List? | Task S.NO | KRA | Status | Doer | Details |
| :---: | :--- | :---: | :---: | :---: | :---: | :---: | :--- |
| [x] | **Responsive Design** | ✔ Yes | Tasks 11–12 | Website Dev | ✔ Completed | Hussain | Seamless fluid layouts across 320px to 4K displays |
| [x] | **Mobile Optimisation** | ✔ Yes | Task 11 | Website Dev | ✔ Completed | Hussain | Touch-friendly controls, speed & compact viewports |
| [x] | **Desktop Optimisation** | ✔ Yes | Task 12 | Website Dev | ✔ Completed | Hussain | High-res UI assets, spacious grids & hover micro-interactions |
| [x] | **Clean URL Structure** | ✔ Yes | Task 13 | Website Dev | ✔ Completed | Hussain | Semantic, human-readable slugs without query clutter |
| [x] | **SEO-Friendly HTML** | ✔ Yes | Task 14 | Website Dev | ✔ Completed | Hussain | Semantic tags (`<main>`, `<article>`, `<header>`, `nav`) |
| [x] | **Basic Performance Tuning** | ✔ Yes | Task 15 | Website Dev | ✔ Completed | Hussain | Asset minification, fast TTFB & client bundling |

---

### **2.1.2 Booking Flow**

#### **Customer Flow Stages**
```mermaid
graph LR
    A["1. Service"] --> B["2. Route"]
    B --> C["3. Vehicle"]
    C --> D["4. Price"]
    D --> E["5. Details"]
    E --> F["6. Payment"]
    F --> G["7. Confirmation"]
```

| Checklist | Stage | In Task List? | Task S.NO | Status | Doer | Implementation Logic |
| :---: | :--- | :---: | :---: | :---: | :---: | :--- |
| [x] | **1. Service Selection** | ✔ Yes | Task 16 | ✔ Completed | Hussain | One-way, round-trip, local package, airport transfer |
| [x] | **2. Route Selection** | ✔ Yes | Task 16 | ✔ Completed | Hussain | Origin & destination with distance calculation |
| [x] | **3. Vehicle Selection** | ✔ Yes | Task 16 | ✔ Completed | Hussain | Hatchback, Sedan, SUV, Luxury with capacity details |
| [x] | **4. Price Calculation** | ✔ Yes | Task 16 | ✔ Completed | Hussain | Instant fare preview with base fare, km rate & taxes |
| [x] | **5. Customer Details** | ✔ Yes | Task 16 | ✔ Completed | Hussain | Contact info, pickup address & requirements |
| [x] | **6. Payment Gateway** | ✔ Yes | Task 16 | ✔ Completed | Hussain | Razorpay checkout integration with status handling |
| [x] | **7. Booking Confirmation** | ✔ Yes | Task 16 | ✔ Completed | Hussain | Booking ID generation, DB write, email & CRM sync |

#### **Booking Form Fields Checklist**
| Checklist | Field Name | Type | In Task List? | Task S.NO | Status | Doer | Details |
| :---: | :--- | :---: | :---: | :---: | :---: | :---: | :--- |
| [x] | **Pickup Location** | Text / Autocomplete | ✔ Yes | Task 17 | ✔ Completed | Hussain | Origin address / landmark / airport terminal |
| [x] | **Drop Location** | Text / Autocomplete | ✔ Yes | Task 17 | ✔ Completed | Hussain | Destination address / city / airport |
| [x] | **Pickup Date** | Date Picker | ✔ Yes | Task 17 | ✔ Completed | Hussain | Validated future date constraint |
| [x] | **Pickup Time** | Time Picker | ✔ Yes | Task 17 | ✔ Completed | Hussain | 24-hour time selector with lead time buffer |
| [x] | **Vehicle Category** | Selector | ✔ Yes | Task 17 | ✔ Completed | Hussain | Dynamic list based on service availability |
| [x] | **Passenger Count** | Number | ✔ Yes | Task 17 | ✔ Completed | Hussain | Seat occupancy check against vehicle limits |
| [x] | **Customer Name** | Text | ✔ Yes | Task 17 | ✔ Completed | Hussain | Lead contact full name |
| [x] | **Mobile Number** | Tel | ✔ Yes | Task 17 | ✔ Completed | Hussain | 10-digit Indian phone verification format |
| [x] | **Email Address** | Email | ✔ Yes | Task 17 | ✔ Completed | Hussain | Booking voucher & invoice recipient |
| [x] | **Additional Requirements** | Textarea | ⚡ Added | Task 48 | ✔ Completed | Hussain | Special luggage requests, baby seat, stop notes |

---

### **2.1.3 Dynamic Pricing Engine**

The GoRido booking system contains configurable pricing logic.

#### **Pricing Engine Parameters Checklist**
| Checklist | Pricing Parameter | In Task List? | Task S.NO | KRA | Status | Doer | Pricing Logic Applied |
| :---: | :--- | :---: | :---: | :---: | :---: | :---: | :--- |
| [x] | **Service Type** | ✔ Yes | Task 18 | Booking System | ✔ Completed | Hussain | Outstation, local package (8hr/80km), airport |
| [x] | **Vehicle Type** | ✔ Yes | Task 18 | Booking System | ✔ Completed | Hussain | Vehicle tier rates (Sedan, SUV, Innova Crysta, etc.) |
| [x] | **Route** | ✔ Yes | Task 18 | Booking System | ✔ Completed | Hussain | Fixed-price corridors vs per-km calculations |
| [x] | **Distance** | ✔ Yes | Task 18 | Booking System | ✔ Completed | Hussain | Distance in km based on route calculation |
| [x] | **Base Fare** | ✔ Yes | Task 19 | Booking System | ✔ Completed | Hussain | Minimum starting charge per service tier |
| [x] | **Per-KM Rate** | ✔ Yes | Task 19 | Booking System | ✔ Completed | Hussain | Variable rate applied to distance covered |
| [x] | **Included Kilometres** | ✔ Yes | Task 19 | Booking System | ✔ Completed | Hussain | Package allowance before extra charges apply |
| [x] | **Extra Kilometres** | ✔ Yes | Task 19 | Booking System | ✔ Completed | Hussain | Rate per excess kilometer beyond included limit |
| [x] | **Package Duration** | ✔ Yes | Task 19 | Booking System | ✔ Completed | Hussain | Hourly and daily tier duration limits |
| [x] | **Additional Charges** | ✔ Yes | Task 20 | Booking System | ✔ Completed | Hussain | Driver night allowance, state permits, toll rules |
| [x] | **Tax (GST)** | ✔ Yes | Task 20 | Booking System | ✔ Completed | Hussain | Configurable 5% / 12% GST tax rate calculation |
| [x] | **Discount / Coupon Rules** | ✔ Yes | Task 20 | Booking System | ✔ Completed | Hussain | Promo code validation & flat / percentage discounts |

#### **Admin Pricing Controls Checklist**
| Checklist | Admin Control | In Task List? | Task S.NO | Status | Doer | Control Capabilities |
| :---: | :--- | :---: | :---: | :---: | :---: | :--- |
| [x] | **Add / Edit Vehicle Pricing** | ✔ Yes | Task 21 | ✔ Completed | Hussain | Set pricing cards per vehicle category |
| [x] | **Add / Edit Service Pricing** | ✔ Yes | Task 21 | ✔ Completed | Hussain | Configure base tariffs per service line |
| [x] | **Change Base Fare** | ⚡ Added | Task 44 | ✔ Completed | Hussain | Real-time update of starting fares without code edit |
| [x] | **Change Per-KM Rate** | ⚡ Added | Task 44 | ✔ Completed | Hussain | Modify per-km rates across vehicle classes |
| [x] | **Configure Additional Charges**| ⚡ Added | Task 45 | ✔ Completed | Hussain | Manage toll, parking, night driver charge rules |
| [x] | **Enable / Disable Pricing Rules**| ⚡ Added | Task 46 | ✔ Completed | Hussain | On/off toggle switches for seasonal & holiday rules |

#### **Architecture Future-Readiness**
| Checklist | Architectural Feature | In Task List? | Task S.NO | Status | Doer | Design Decision |
| :---: | :--- | :---: | :---: | :---: | :---: | :--- |
| [x] | **Modular Engine Architecture** | ⚡ Added | Task 47 | ✔ Completed | Hussain | Initial system designed so advanced surge/AI pricing can plug in later without rebuilding core booking. |

---

### **2.1.4 Admin Panel**

#### **Admin Management Modules Checklist**
| Checklist | Module / Feature | In Task List? | Task S.NO | KRA | Status | Doer | Functional Scope |
| :---: | :--- | :---: | :---: | :---: | :---: | :---: | :--- |
| [x] | **Booking Management** | ✔ Yes | Task 22 | Admin Panel | ✔ Completed | Hussain | View, filter, search, confirm & update trip bookings |
| [x] | **Customer Management** | ✔ Yes | Task 23 | Admin Panel | ✔ Completed | Hussain | Customer directory, trip history & contact info |
| [x] | **Vehicle Management** | ✔ Yes | Task 24 | Admin Panel | ✔ Completed | Hussain | Fleet inventory, vehicle classes, seat specs & photos |
| [x] | **Service Management** | ✔ Yes | Task 24 | Admin Panel | ✔ Completed | Hussain | Manage services (Outstation, Local, Airport, Oneway) |
| [x] | **Pricing Management** | ✔ Yes | Task 21 | Admin Panel | ✔ Completed | Hussain | Full pricing rule editor & vehicle rate table UI |
| [x] | **Payment Status Tracking** | ✔ Yes | Task 25 | Admin Panel | ✔ Completed | Hussain | Razorpay order ID, payment state & verification |
| [x] | **Booking Status Tracking** | ✔ Yes | Task 25 | Admin Panel | ✔ Completed | Hussain | Order lifecycle tracking from creation to completion |
| [x] | **Enquiry Management** | ✔ Yes | Task 26 | Admin Panel | ✔ Completed | Hussain | Manage contact form inquiries and quote requests |

#### **Booking Lifecycle Workflow Checklist**
```mermaid
stateDiagram-v2
    [*] --> Pending: Booking Created
    Pending --> Confirmed: Payment Verified
    Confirmed --> Completed: Trip Executed
    Pending --> Cancelled: Payment Failed / User Cancelled
    Confirmed --> Cancelled: Admin / User Cancellation
    Completed --> [*]
    Cancelled --> [*]
```

| Checklist | Lifecycle State | In Task List? | Task S.NO | Status | Doer | State Transition Rule |
| :---: | :--- | :---: | :---: | :---: | :---: | :--- |
| [x] | **Pending** | ⚡ Added | Task 49 | ✔ Completed | Hussain | Initial state upon checkout start; awaits payment confirmation |
| [x] | **Confirmed** | ⚡ Added | Task 49 | ✔ Completed | Hussain | Razorpay signature verified; inventory locked, CRM updated |
| [x] | **Completed** | ⚡ Added | Task 49 | ✔ Completed | Hussain | Trip successfully executed; final receipt logged |
| [x] | **Cancelled** | ⚡ Added | Task 49 | ✔ Completed | Hussain | Aborted booking, payment failure, or refund initiated |

---

### **2.1.5 Payment Integration (Razorpay)**

| Checklist | Integration Step | In Task List? | Task S.NO | KRA | Status | Doer | Technical Implementation |
| :---: | :--- | :---: | :---: | :---: | :---: | :---: | :--- |
| [x] | **Razorpay SDK Integration** | ✔ Yes | Task 27 | Payments | ✔ Completed | Hussain | Standard Razorpay checkout script & API connector |
| [x] | **Payment Initiation** | ✔ Yes | Task 27 | Payments | ✔ Completed | Hussain | Create order API call, generate `order_id`, pass amount |
| [x] | **Success / Failure Handling** | ✔ Yes | Task 27 | Payments | ✔ Completed | Hussain | Frontend handlers for success callback & dismissal/errors |
| [x] | **Webhook Verification** | ✔ Yes | Task 28 | Payments | ✔ Completed | Hussain | Server-side HMAC SHA256 webhook signature verification |
| [x] | **Booking Confirmation Sync** | ✔ Yes | Task 28 | Payments | ✔ Completed | Hussain | Update DB status to `Confirmed` on `payment.captured` |
| [x] | **Payment Status Dashboard** | ✔ Yes | Task 25 | Payments | ✔ Completed | Hussain | Admin visibility of transactions, payment IDs & amounts |
| [x] | **Invoice / Receipt Workflow** | ✔ Yes | Task 29 | Payments | ✔ Completed | Hussain | Automated PDF/HTML invoice generation for client |
| [x] | **Sandbox Testing** | ✔ Yes | Task 30 | Payments | ✔ Completed | Hussain | Test cards, UPI mock transactions & failure scenarios |
| [x] | **Production Deployment** | ✔ Yes | Task 30 | Payments | ✔ Completed | Hussain | Live Razorpay API keys configured with live webhooks |

> 📌 **Commercial Note:** Razorpay standard pricing is 2% + GST for standard transactions, subject to the merchant's applicable terms ([Razorpay Pricing](https://razorpay.com/pricing/)).

---

### **2.1.6 CRM Integration**

*GoRido does not receive a completely separate enterprise CRM; instead, customer/booking data syncs directly with the agreed CRM platform.*

| Checklist | Integration Feature | In Task List? | Task S.NO | KRA | Status | Doer | Technical Details |
| :---: | :--- | :---: | :---: | :---: | :---: | :---: | :--- |
| [x] | **Customer & Booking Data Transfer** | ✔ Yes | Task 31 | CRM | ✔ Completed | Hussain | Send customer contact info and booking details to CRM |
| [x] | **Lead Creation** | ✔ Yes | Task 31 | CRM | ✔ Completed | Hussain | Inquiries and abandoned checkouts logged as leads |
| [x] | **Booking Deal Creation** | ✔ Yes | Task 31 | CRM | ✔ Completed | Hussain | Confirmed bookings created as deals/orders with values |
| [x] | **Basic Status Synchronisation** | ✔ Yes | Task 32 | CRM | ✔ Completed | Hussain | Booking state synced between Website DB and CRM |
| [x] | **Source Tracking** | ✔ Yes | Task 32 | CRM | ✔ Completed | Hussain | UTM source, medium & campaign parameters pushed to CRM |

---

## **2.2 Exclusions (Explicit Out-of-Scope Boundaries)**

*The following items are explicitly **excluded** from this phase of Website & Development:*

| Checklist | Excluded Item | Scope Status | Reason / Phase |
| :---: | :--- | :---: | :--- |
| [ ] | **Mobile Application (iOS / Android)** | 🚫 Excluded | Not in current project scope (Web-only phase) |
| [ ] | **Vendor Application** | 🚫 Excluded | Future phase; handled via Admin/CRM currently |
| [ ] | **Driver Application** | 🚫 Excluded | Future phase; dispatch handled via manual/CRM workflows |
| [ ] | **Customer Portal / User Dashboard** | 🚫 Excluded | Direct guest checkout model without mandatory logins |
| [ ] | **Vendor Portal** | 🚫 Excluded | Post-launch vendor management module |
| [ ] | **AI Chatbot** | 🚫 Excluded | Separate automation stack required |
| [ ] | **AI Calling (Telephony Bots)** | 🚫 Excluded | Third-party telephony voice agent required |
| [ ] | **Advanced Vendor Automation** | 🚫 Excluded | Algorithmic first-accept bidding system in Phase 2 |
| [ ] | **Advanced Enterprise CRM Build** | 🚫 Excluded | Lightweight API webhook sync implemented instead |
| [ ] | **AI Dynamic Pricing** | 🚫 Excluded | Machine learning dynamic surge pricing in Phase 2 |
| [ ] | **Machine-Learning Pricing Models** | 🚫 Excluded | Rule-based engine deployed instead |
| [ ] | **Fleet Telematics / Hardware Tracking**| 🚫 Excluded | Vehicle hardware integration out of scope |
| [ ] | **Live GPS Tracking on Map** | 🚫 Excluded | Real-time driver GPS tracking in Phase 2 |
| [ ] | **Advanced Financial Accounting / ERP**| 🚫 Excluded | Complete GST/bookkeeping in separate accounting stack |

---

## **2.3 Client Responsibilities**

*The client is responsible for providing all prerequisite assets and API credentials:*

| Checklist | Prerequisite Item | Scope Status | Responsibility | Notes / Action Item |
| :---: | :--- | :---: | :---: | :--- |
| [ ] | **Company Logo & Brand Identity** | 👤 Client Action | Client | High-res SVG/PNG transparent logo files |
| [ ] | **High-Resolution Vehicle & Hero Images**| 👤 Client Action | Client | Clean vehicle photos without watermarks |
| [ ] | **Website Content & Page Copy** | 👤 Client Action | Client | Final text for About, Services & Legal policies |
| [ ] | **Master Pricing Structure & Rules** | 👤 Client Action | Client | Rate charts per km, base fare & package tariffs |
| [ ] | **Vehicle / Fleet Information** | 👤 Client Action | Client | Seating capacity, luggage specs, model names |
| [ ] | **Razorpay Payment Gateway Account** | 👤 Client Action | Client | KYC-approved Razorpay account with Live Keys |
| [ ] | **CRM Account & Access Credentials** | 👤 Client Action | Client | API key / webhook endpoint for target CRM |
| [ ] | **Required API Credentials** | 👤 Client Action | Client | Google Maps API key with billing enabled |
| [ ] | **Business Rules & Service Cities** | 👤 Client Action | Client | Operating zones, pickup hubs & service limits |
| [ ] | **Required Legal Information** | 👤 Client Action | Client | Registered entity name, address, GSTIN, policies |

---

## **2.4 Third-Party Costs (Payment Attribution)**

| Checklist | Service / Provider | Payment By | Responsibility & Billing Terms |
| :---: | :--- | :---: | :--- |
| [ ] | **Razorpay Payment Gateway** | 💳 Client | 2% + GST per standard domestic transaction ([Razorpay Pricing](https://razorpay.com/pricing/)) |
| [ ] | **Google Maps API** | 💳 Client | Billed directly to client GCP account ([India Google Maps Pricing](https://developers.google.com/maps/billing-and-pricing/india)) |
| [ ] | **CRM Platform (Zoho / Espo / etc.)** | 💳 Client | Subscription fee based on chosen user tier |
| [ ] | **Premium Plugins / CMS Add-ons** | 💳 Client | Commercial software licenses if requested |
| [ ] | **Transactional Email Service** | 💳 Client | SendGrid / AWS SES / Mailgun subscription |
| [ ] | **SMS / WhatsApp Business API** | 💳 Client | Meta conversation rates and SMS gateway credits |
| [ ] | **Other Third-Party APIs** | 💳 Client | Any future specialized API subscriptions |

---

## **2.5 Future Enhancements (Phase 2+ Roadmap)**

| Checklist | Feature / Enhancement | Scope Status | Phase | Functional Description |
| :---: | :--- | :---: | :---: | :--- |
| [ ] | **Vendor Management** | 🔮 Roadmap | Phase 2 | Vendor database, fleet association & compliance records |
| [ ] | **Vendor Assignment Engine** | 🔮 Roadmap | Phase 2 | Automated broadcast & first-to-accept booking assignment |
| [ ] | **Driver Management** | 🔮 Roadmap | Phase 2 | Driver directory, document storage & vehicle assignment |
| [ ] | **Dedicated Vendor Portal** | 🔮 Roadmap | Phase 2 | Web portal for vendors to manage assigned rides & payouts |
| [ ] | **Driver Mobile Application** | 🔮 Roadmap | Phase 2 | Android/iOS app for trip execution, OTP & status updates |
| [ ] | **Customer Web Portal** | 🔮 Roadmap | Phase 2 | Self-service account with booking history & invoices |
| [ ] | **WhatsApp Automation** | 🔮 Roadmap | Phase 2 | Automated ride confirmations, driver details & trip sheets |
| [ ] | **AI Booking Chatbot** | 🔮 Roadmap | Phase 2 | Conversational AI on WhatsApp & web for instant booking |
| [ ] | **AI Voice Calling Agent** | 🔮 Roadmap | Phase 2 | Autonomous voice agent for vendor dispatch & confirmation |
| [ ] | **Advanced Demand Pricing** | 🔮 Roadmap | Phase 2 | Surge pricing algorithms based on demand, date & weather |
| [ ] | **Live Driver GPS Tracking** | 🔮 Roadmap | Phase 2 | Real-time map tracking of driver location for customer |
| [ ] | **Advanced CRM Automation** | 🔮 Roadmap | Phase 2 | Multi-stage lifecycle triggers & retention workflows |
| [ ] | **Automated Financial Accounting** | 🔮 Roadmap | Phase 2 | Auto-sync to ERPNext/Zoho Books for reconciliation & GST |

---

# **SECTION 3: GORIDO SEO & ORGANIC GROWTH**

## **3.1 Scope of Work**

### **3.1.1 Technical SEO**

| Checklist | Technical SEO Component | In Task List? | Task S.NO | KRA | Status | Doer | Technical Scope |
| :---: | :--- | :---: | :---: | :---: | :---: | :---: | :--- |
| [x] | **Google Search Console Setup** | ✔ Yes | Task 33 | SEO | ✔ Completed | Mohit | Property verification, ownership & domain config |
| [x] | **XML Sitemap Generation** | ✔ Yes | Task 34 | SEO | ✔ Completed | Mohit | Auto-updating sitemap including core & landing pages |
| [x] | **Robots.txt Configuration** | ✔ Yes | Task 34 | SEO | ✔ Completed | Mohit | Proper crawler directives, disallow admin, link sitemap |
| [x] | **Canonical Tag Implementation** | ✔ Yes | Task 34 | SEO | ✔ Completed | Mohit | Self-referencing canonicals to prevent duplicate content |
| [x] | **Indexing Directive Rules** | ✔ Yes | Task 34 | SEO | ✔ Completed | Mohit | Meta robots tags (index/noindex, follow/nofollow) |
| [x] | **404 Error Monitoring** | ✔ Yes | Task 35 | SEO | ✔ Completed | Mohit | Broken link detection and custom 404 page routing |
| [x] | **Redirect Checks (301/302)** | ✔ Yes | Task 35 | SEO | ✔ Completed | Mohit | Permanent redirects for legacy or changed URLs |
| [x] | **Basic Schema Markup** | ✔ Yes | Task 35 | SEO | ✔ Completed | Mohit | Organization, LocalBusiness & Website JSON-LD |
| [x] | **Breadcrumb Implementation** | ⚡ Added | Task 50 | SEO | ✔ Completed | Mohit | Visual breadcrumb navigation + BreadcrumbList schema |
| [x] | **Meta Title Optimisation** | ✔ Yes | Task 36 | SEO | ✔ Completed | Mohit | Unique, CTR-driven titles within 60 chars |
| [x] | **Meta Description Optimisation** | ✔ Yes | Task 36 | SEO | ✔ Completed | Mohit | Compelling descriptions within 155 chars with CTAs |
| [x] | **Heading Structure (H1–H6)** | ✔ Yes | Task 36 | SEO | ✔ Completed | Mohit | Strict single H1 per page + logical semantic hierarchy |
| [x] | **Internal Linking Architecture**| ✔ Yes | Task 36 | SEO | ✔ Completed | Mohit | Contextual links connecting services, fleet & locations |
| [x] | **Image SEO** | ⚡ Added | Task 51 | SEO | ✔ Completed | Mohit | Descriptive alt attributes, filenames & width/height tags |
| [x] | **Clean URL Hierarchy** | ⚡ Added | Task 52 | SEO | ✔ Completed | Mohit | Hyphen-separated lowercase URL slugs |

---

### **3.1.2 SEO Technical Development**

*Technical development tasks specifically supporting programmatic and on-site SEO:*

| Checklist | Technical Deliverable | In Task List? | Task S.NO | KRA | Status | Doer | Implementation Details |
| :---: | :--- | :---: | :---: | :---: | :---: | :---: | :--- |
| [x] | **SEO-Friendly Page Template** | ⚡ Added | Task 53 | SEO | ✔ Completed | Mohit | Reusable responsive template built for high conversion |
| [x] | **Programmatic Page Template** | ✔ Yes | Task 37 | SEO | ✔ Completed | Mohit | Dynamic engine template feeding location & route data |
| [x] | **Dynamic Title & Meta Generation** | ⚡ Added | Task 54 | SEO | ✔ Completed | Mohit | Rule-based title/description generator for scale |
| [x] | **Dynamic Schema Generation** | ⚡ Added | Task 55 | SEO | ✔ Completed | Mohit | JSON-LD schema for LocalBusiness, Service & Routes |
| [x] | **Dynamic Breadcrumbs Engine** | ⚡ Added | Task 56 | SEO | ✔ Completed | Mohit | Auto-constructed breadcrumb trail per location/route |
| [x] | **Dynamic Internal Linking** | ⚡ Added | Task 57 | SEO | ✔ Completed | Mohit | Algorithmic cross-links to nearby cities & routes |
| [x] | **Dynamic Sitemap Inclusion** | ⚡ Added | Task 58 | SEO | ✔ Completed | Mohit | Programmatic URLs automatically added to XML sitemap |
| [x] | **SEO-Friendly URL Generator** | ⚡ Added | Task 52 | SEO | ✔ Completed | Mohit | Clean slug generator (e.g. `/car-rental-delhi-to-agra`) |
| [x] | **Location / Service Data Schema** | ⚡ Added | Task 59 | SEO | ✔ Completed | Mohit | Database taxonomy storing cities, routes & airports |
| [x] | **Automated Metadata Rules** | ⚡ Added | Task 60 | SEO | ✔ Completed | Mohit | Fallback rules ensuring zero empty meta tags |
| [x] | **Index / No-Index Engine** | ⚡ Added | Task 61 | SEO | ✔ Completed | Mohit | Auto-noindex thin content or unpublished locations |
| [x] | **Canonical Automation** | ⚡ Added | Task 60 | SEO | ✔ Completed | Mohit | Automated canonical URLs matching master patterns |
| [x] | **Custom SEO CMS Fields** | ⚡ Added | Task 62 | SEO | ✔ Completed | Mohit | Admin fields for custom meta titles, H1s & copy |
| [x] | **Structured Data Validation** | ⚡ Added | Task 62 | SEO | ✔ Completed | Mohit | Schema validation against Google Rich Results standards |

---

### **3.1.3 Programmatic SEO**

> **Target:** Up to 500 programmatically generated and SEO-configured pages produced using the approved template and available location/service data.

#### **Programmatic Page Types Checklist**
| Checklist | Page Type Category | In Task List? | Task S.NO | KRA | Status | Doer | Target Page Volume & Scope |
| :---: | :--- | :---: | :---: | :---: | :---: | :---: | :--- |
| [ ] | **City Pages** | ⚡ Added | Task 63 | SEO | ⏳ In Progress | Mohit | Dedicated landing pages for primary operating cities |
| [ ] | **Service Pages** | ✔ Yes | Task 38 | SEO | ⏳ In Progress | Mohit | Chauffeur, outstation, local, wedding car rental |
| [ ] | **Intercity Route Pages** | ⚡ Added | Task 64 | SEO | ⏳ In Progress | Mohit | High-intent corridors (e.g., Delhi to Jaipur, Mumbai to Pune) |
| [ ] | **City + Service Pages** | ✔ Yes | Task 38 | SEO | ⏳ In Progress | Mohit | Combined keywords (e.g. Luxury Car Rental in Delhi) |
| [ ] | **Airport Transfer Pages** | ⚡ Added | Task 65 | SEO | ⏳ In Progress | Mohit | Dedicated pages for terminal pickups & airport transfers |
| [ ] | **Location Landing Pages** | ✔ Yes | Task 38 | SEO | ⏳ In Progress | Mohit | Hub, train station & district landing pages |

#### **Quality & Technical Guardrails**
| Checklist | Technical Guardrail | Scope Status | Standard Applied |
| :---: | :--- | :---: | :--- |
| [x] | **Approved Template** | ✔ Completed | Uniform UI layout with high-converting CTA & booking widget |
| [x] | **Data Availability** | ✔ Completed | Validated location coordinates, distance & vehicle rates |
| [ ] | **Quality Checks** | ⏳ In Progress | Prevention of duplicate content through dynamic text spins |
| [x] | **Technical Feasibility** | ✔ Completed | Server response time under 1s for all programmatic pages |
| [ ] | **Indexing Considerations** | ⏳ In Progress | Gradual batch submission to Google Search Console |

---

### **3.1.4 Blog Automation**

| Checklist | Blog Automation Workflow | In Task List? | Task S.NO | KRA | Status | Doer | Pipeline Details |
| :---: | :--- | :---: | :---: | :---: | :---: | :---: | :--- |
| [ ] | **Keyword Research** | ✔ Yes | Task 39 | SEO | ⏳ In Progress | Mohit | Informational & transactional search terms |
| [ ] | **Topic Planning & Clusters** | ⚡ Added | Task 66 | SEO | ⏳ In Progress | Mohit | Content silos matching service & travel destinations |
| [ ] | **Content Calendar** | ✔ Yes | Task 39 | SEO | ⏳ In Progress | Mohit | Scheduled frequency of planned blog articles |
| [ ] | **Automation Workflow Engine**| ✔ Yes | Task 39 | SEO | ⏳ In Progress | Mohit | Automated drafting, formatting & review pipeline |
| [ ] | **AI-Assisted Generation** | ✔ Yes | Task 39 | SEO | ⏳ In Progress | Mohit | Structured prompt engineering for car rental domain |
| [ ] | **SEO On-Page Optimization** | ✔ Yes | Task 39 | SEO | ⏳ In Progress | Mohit | Natural keyword density, headers & FAQs |
| [ ] | **Meta Title & Description** | ✔ Yes | Task 39 | SEO | ⏳ In Progress | Mohit | Auto-generated meta tags for published posts |
| [ ] | **Automated Internal Linking** | ✔ Yes | Task 39 | SEO | ⏳ In Progress | Mohit | Auto-linking blog posts to relevant booking & fleet pages |
| [x] | **Category & Tag Taxonomy** | ⚡ Added | Task 67 | SEO | ✔ Completed | Mohit | Organized blog hierarchy (Guides, Routes, Fleet, Tips) |
| [ ] | **Featured Image Workflow** | ⚡ Added | Task 68 | SEO | ⏳ In Progress | Mohit | Auto-selection, alt text & WebP image formatting |
| [ ] | **Publishing Automation** | ⚡ Added | Task 69 | SEO | ⏳ In Progress | Mohit | Direct API/webhook integration to CMS |
| [ ] | **Content Monitoring** | ⚡ Added | Task 69 | SEO | ⏳ In Progress | Mohit | Index status and search query tracking for new posts |

---

### **3.1.5 Google Search Console Monitoring**

| Checklist | GSC Activity | In Task List? | Task S.NO | KRA | Status | Doer | Execution Frequency & Action |
| :---: | :--- | :---: | :---: | :---: | :---: | :---: | :--- |
| [x] | **GSC Configuration** | ✔ Yes | Task 33 | SEO | ✔ Completed | Mohit | Domain property verified with DNS TXT record |
| [x] | **Sitemap Submission** | ✔ Yes | Task 34 | SEO | ✔ Completed | Mohit | Primary and programmatic XML sitemaps submitted |
| [ ] | **Indexing Monitoring** | ✔ Yes | Task 40 | SEO | Pending | Mohit | Weekly review of indexed vs non-indexed URLs |
| [ ] | **Coverage Error Monitoring** | ⚡ Added | Task 71 | SEO | Pending | Mohit | Immediate detection of 5xx server errors or 4xx dead links |
| [ ] | **Search Performance Tracking**| ✔ Yes | Task 40 | SEO | Pending | Mohit | Clicks, impressions, average CTR & SERP position |
| [ ] | **Query Analysis** | ⚡ Added | Task 70 | SEO | Pending | Mohit | Identifying high-impression keywords to optimize |
| [ ] | **Page Performance Analysis** | ⚡ Added | Task 70 | SEO | Pending | Mohit | Top-performing page evaluation for conversion |
| [ ] | **Indexing Issue Resolution** | ⚡ Added | Task 71 | SEO | Pending | Mohit | Debugging 'Crawled - currently not indexed' pages |

---

### **3.1.6 On-Page SEO (Priority Pages)**

| Checklist | On-Page Factor | In Task List? | Task S.NO | KRA | Status | Doer | Scope Applied |
| :---: | :--- | :---: | :---: | :---: | :---: | :---: | :--- |
| [x] | **Keyword Mapping** | ✔ Yes | Task 41 | SEO | ✔ Completed | Mohit | Assigning primary & secondary target keywords per page |
| [x] | **Title Optimisation** | ✔ Yes | Task 41 | SEO | ✔ Completed | Mohit | High-CTR title formulas with brand & city anchors |
| [x] | **Meta Description** | ✔ Yes | Task 41 | SEO | ✔ Completed | Mohit | Action-oriented snippets highlighting guarantees & prices |
| [x] | **H1 / H2 Optimisation** | ⚡ Added | Task 72 | SEO | ✔ Completed | Mohit | Target keyword placement in primary headings |
| [x] | **Content Optimisation** | ✔ Yes | Task 41 | SEO | ✔ Completed | Mohit | Clear, helpful value propositions & FAQ sections |
| [x] | **Contextual Internal Links** | ✔ Yes | Task 41 | SEO | ✔ Completed | Mohit | In-body contextual anchors distributing PageRank |
| [x] | **Image Optimisation** | ✔ Yes | Task 41 | SEO | ✔ Completed | Mohit | Compressed hero images with keyword-relevant alt text |
| [x] | **Schema Markup** | ✔ Yes | Task 41 | SEO | ✔ Completed | Mohit | Product/Service schema markup with review ratings |
| [x] | **CTA Optimisation** | ✔ Yes | Task 41 | SEO | ✔ Completed | Mohit | Sticky and above-the-fold booking button placement |
| [x] | **Search Intent Alignment** | ⚡ Added | Task 72 | SEO | ✔ Completed | Mohit | Matching informational vs commercial booking intent |

---

### **3.1.7 Technical Performance (Speed & Core Web Vitals)**

| Checklist | Performance Optimization | In Task List? | Task S.NO | KRA | Status | Doer | Technical Implementation |
| :---: | :--- | :---: | :---: | :---: | :---: | :---: | :--- |
| [x] | **Image Optimisation** | ✔ Yes | Task 42 | SEO | ✔ Completed | Mohit | Compression without perceptual visual quality loss |
| [x] | **Lazy Loading** | ✔ Yes | Task 42 | SEO | ✔ Completed | Mohit | Native `loading="lazy"` on all below-fold assets |
| [x] | **Core Web Vitals Checks** | ✔ Yes | Task 42 | SEO | ✔ Completed | Mohit | LCP < 2.5s, FID/INP < 200ms, CLS < 0.1 benchmarks |
| [x] | **CSS / JS Optimization** | ⚡ Added | Task 74 | SEO | ✔ Completed | Mohit | Minification, tree-shaking & code splitting |
| [x] | **Cache Configuration** | ⚡ Added | Task 73 | SEO | ✔ Completed | Mohit | Cache-Control headers with long max-age for static assets |
| [x] | **Mobile Performance Checks** | ⚡ Added | Task 73 | SEO | ✔ Completed | Mohit | Lighthouse mobile audits & throttling tests |
| [x] | **Render-Blocking Reduction** | ⚡ Added | Task 74 | SEO | ✔ Completed | Mohit | Async/defer attributes on non-critical JavaScript |
| [x] | **Page-Size Reduction** | ⚡ Added | Task 74 | SEO | ✔ Completed | Mohit | Total payload kept lean under modern benchmarks |
| [x] | **WebP / Next-Gen Formats** | ⚡ Added | Task 75 | SEO | ✔ Completed | Mohit | WebP/AVIF images with automatic PNG/JPG fallback |

---

### **3.1.8 Off-Page SEO**

| Checklist | Deliverable | In Task List? | Task S.NO | KRA | Status | Doer | Execution Details |
| :---: | :--- | :---: | :---: | :---: | :---: | :---: | :--- |
| [ ] | **200 Quality Backlinks** | ✔ Yes | Task 43 | SEO | Pending | Mohit | 200 contextual backlinks from relevant directory & auto domains |
| [ ] | **Backlink Tracking Record** | ✔ Yes | Task 43 | SEO | Pending | Mohit | Verified spreadsheet with live URL, DA, anchor text & date |

---

## **3.2 SEO Exclusions (Explicit Boundaries)**

*The following items are explicitly **excluded** from this SEO scope:*

| Checklist | Excluded Service | Scope Status | Reason / Boundary |
| :---: | :--- | :---: | :--- |
| [ ] | **PR Publications & National Press** | 🚫 Excluded | Media outreach requires separate PR retainer |
| [ ] | **Guaranteed Media Placements** | 🚫 Excluded | Editorial placements are subject to third-party editors |
| [ ] | **Guaranteed #1 Google Rankings** | 🚫 Excluded | Unethical & impossible under Google Webmaster Guidelines |
| [ ] | **Guaranteed Specific Traffic Numbers** | 🚫 Excluded | Traffic depends on search volumes, seasonality & competition |
| [ ] | **Paid Backlink Acquisition** | 🚫 Excluded | Violates Google guidelines; client pays direct if requested |
| [ ] | **Sponsored Articles / Advertorials** | 🚫 Excluded | Publishing fees to third-party publications paid by client |
| [ ] | **Premium SEO Tool Subscriptions** | 🚫 Excluded | Ahrefs/Semrush enterprise licenses not included |
| [ ] | **Third-Party AI / Scraping API Fees**| 🚫 Excluded | Billed directly to client accounts |
| [ ] | **Major Website Redesign** | 🚫 Excluded | Covered under Development scope, not SEO retainer |
| [ ] | **Major Custom Application Dev** | 🚫 Excluded | Covered under Development scope, not SEO retainer |
| [ ] | **AI Voice / Calling Systems** | 🚫 Excluded | Separate telephony project scope |

---

## **3.3 SEO Client Responsibilities**

| Checklist | SEO Prerequisite | Scope Status | Responsibility | Details |
| :---: | :--- | :---: | :---: | :--- |
| [ ] | **Google Search Console Access** | 👤 Client Action | Client | Owner or Full user permissions provided to team |
| [ ] | **Google Analytics (GA4) Access** | 👤 Client Action | Client | Administrator/Editor access to GA4 property |
| [ ] | **Existing Keyword / Business Data** | 👤 Client Action | Client | Historical search data, top routes & competitor notes |
| [ ] | **Service Catalog Information** | 👤 Client Action | Client | Detailed descriptions of all service lines offered |
| [ ] | **City & Location Target List** | 👤 Client Action | Client | Authorized list of cities, airports & routes served |
| [ ] | **Pricing Information for SEO Pages** | 👤 Client Action | Client | Accurate fare benchmarks for programmatic templates |
| [ ] | **Brand Assets & Imagery** | 👤 Client Action | Client | High-resolution images for content generation |
| [ ] | **Required Third-Party Accounts** | 👤 Client Action | Client | Access to hosting, DNS and domain registrar |

---

## **3.4 SEO Third-Party Costs**

| Checklist | Tool / Service | Cost Model | Payment By | Notes |
| :---: | :--- | :---: | :---: | :--- |
| [ ] | **Google Search Console** | Free | Google | Official webmaster reporting tool |
| [ ] | **Google Analytics (GA4)** | Free | Google | Website traffic and conversion tracking |
| [ ] | **Google Maps API** | Usage-Based | 💳 Client | 70,000 free monthly requests before billing ([Google Maps Pricing](https://developers.google.com/maps/billing-and-pricing/india)) |
| [ ] | **Premium SEO Tools** | Optional | 💳 Client | Client covers if specialized external tool accounts needed |
| [ ] | **AI API Usage (OpenAI / Claude)** | Usage-Based | 💳 Client | API consumption for content automation scripts |
| [ ] | **Cloud Hosting & CDN** | Subscription | 💳 Client | Server hosting, Cloudflare & bandwidth costs |
| [ ] | **Premium SEO / Schema Plugins** | One-time/Sub | 💳 Client | If commercial plugins are selected |
| [ ] | **PR Publication Fees** | Per-Placement | 💳 Client | Directly paid if press release distribution ordered |
| [ ] | **Paid Guest Posts** | Per-Post | 💳 Client | Publisher fees paid directly by client |
| [ ] | **Email / SMS / WhatsApp Services** | Usage-Based | 💳 Client | Transactional notification charges |

---

## **3.5 Future Enhancements (SEO Phase 2+ Roadmap)**

### **Advanced SEO Roadmap**
| Checklist | Advanced SEO Feature | Scope Status | Phase | Description |
| :---: | :--- | :---: | :---: | :--- |
| [ ] | **Large-Scale Programmatic SEO (5000+ Pages)** | 🔮 Roadmap | Phase 2 | Expansion into micro-districts, pin codes & intercity stops |
| [ ] | **International SEO** | 🔮 Roadmap | Phase 2 | Hreflang targeting for NRI and international inbound tourists |
| [ ] | **Multi-Language Regional SEO** | 🔮 Roadmap | Phase 2 | Hindi and regional language landing pages |
| [ ] | **Advanced Local Google Maps / GMB SEO**| 🔮 Roadmap | Phase 2 | Multi-location Google Business Profile management & citations |
| [ ] | **Entity SEO & Knowledge Graph** | 🔮 Roadmap | Phase 2 | SameAs schema linking to authoritative entity databases |
| [ ] | **Digital PR & Editorial Campaigns** | 🔮 Roadmap | Phase 2 | Structured press releases for tier-1 media backlink acquisition |
| [ ] | **Large-Scale Link Acquisition** | 🔮 Roadmap | Phase 2 | Broken link building & resource page outreach at scale |
| [ ] | **Automated Competitor Intelligence** | 🔮 Roadmap | Phase 2 | Daily tracking of competitor rankings, content & backlinks |

### **Advanced AI Roadmap**
| Checklist | Advanced AI Capability | Scope Status | Phase | Description |
| :---: | :--- | :---: | :---: | :--- |
| [ ] | **Autonomous AI SEO Agent** | 🔮 Roadmap | Phase 2 | Autonomous agent auditing pages and writing fixes |
| [ ] | **Autonomous Keyword Research** | 🔮 Roadmap | Phase 2 | Continuous clustering of trending travel queries |
| [ ] | **AI Content Optimisation Engine** | 🔮 Roadmap | Phase 2 | Auto-updating underperforming posts with fresh statistics |
| [ ] | **AI Internal-Linking Engine** | 🔮 Roadmap | Phase 2 | Vector similarity matching to dynamically insert in-content links |
| [ ] | **AI Content Refresh Engine** | 🔮 Roadmap | Phase 2 | Detecting decaying search rankings and auto-updating copy |
| [ ] | **Automated SERP Analysis** | 🔮 Roadmap | Phase 2 | Real-time analysis of competitor changes on Google page 1 |

---
