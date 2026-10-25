# GoRido & ProRido — Technical SEO Delivery & Migration Handover Sheet

**Target Domain:** https://gorido.in  
**Legacy Domain:** ProRido (301 Mapped)  
**Date:** October 2026  
**Audit Performance:** Google SEO: 100/100 | Best Practices: 100/100 | Accessibility: 98/100  
**Indexed URL Count:** 568 Live Dynamic URLs  

---

## 1. Executive Summary

This handover document confirms the completion and delivery of all **Technical and On-Page SEO infrastructure** for GoRido (`gorido.in`) along with the legacy domain migration architecture (ProRido).

All dynamic route pages, airport transfer hubs, Schema.org rich search snippets, and automated XML sitemaps are verified and live in production. The website is fully configured to maximize organic search visibility and search engine indexing across 100+ Indian cities.

**Handover Scope:**
* **Completed & Delivered:** Technical architecture, server-level 301 redirects, on-page tags, Schema.org entities, and automated XML sitemaps.
* **Ongoing Marketing Scope (SEO Team):** Local SEO (Google Business Profiles), directory citations, backlink outreach, and editorial travel content.

---

## 2. Dynamic XML Sitemaps Overview

All sitemaps are generated during the production build and submitted directly to Google Search Console via the master index:

| Sitemap File | Live Endpoint | Indexed URLs | Target Coverage |
|---|---|:---:|---|
| **Root Sitemap Index** | `https://gorido.in/sitemap.xml` | Index | Primary index file submitted to Google Search Console |
| **Outstation Highway Routes** | `https://gorido.in/sitemap-routes.xml` | **209 URLs** | High-intent intercity routes (e.g. Delhi to Agra, Mumbai to Pune) |
| **Airport Transfers** | `https://gorido.in/sitemap-airports.xml` | **100 URLs** | Major domestic and international airport transit terminals across India |
| **City Rental Hubs** | `https://gorido.in/sitemap-cities.xml` | **80 URLs** | City-specific taxi rental hubs |
| **City & Service Matrix** | `https://gorido.in/sitemap-city-services.xml` | **158 URLs** | Deep combinations (e.g. `/cabs-in/mumbai/airport-taxi`) |
| **Core Brand Pages** | `https://gorido.in/sitemap-pages.xml` | **14 URLs** | Homepage, Fleet Catalog, Pricing, About, Terms, Privacy |
| **Primary Service Categories** | `https://gorido.in/sitemap-services.xml` | **5 URLs** | Outstation round trip, airport taxi, hourly city rentals |
| **Editorial Travel Guides** | `https://gorido.in/sitemap-blogs.xml` | **7 URLs** | Regional highway travel guides and road trip itineraries |

---

## 3. Structured Data & Schema.org Implementation

Machine-readable JSON-LD structured data is embedded across all landing pages to trigger Google Rich Snippets:

1. **`AutoRental` Schema**:
   * Brand Name, Verified Logo (`favicon.svg`), Official Customer Care (`+91 98730 41678`), Price Range (`₹`), Area Served (`Country: India`).
2. **`ReserveAction` Schema**:
   * Direct target hook into the booking system (`https://gorido.in/cars`) for Google "Book Online" action triggers.
3. **`BreadcrumbList` Schema**:
   * Navigation hierarchy for highway routes and city hubs to display structured URL paths on Google search results.
4. **`FAQPage` Schema**:
   * Standardized Question & Answer pairs across core landing pages to appear in Google's "People Also Ask" search modules.

---

## 4. Legacy Domain 301 Permanent Redirect Architecture

To protect and carry forward all historical domain authority, backlinks, and rankings from the previous ProRido setup, permanent 301 redirects are configured in the web server:

| Legacy ProRido Path | Permanent 301 Destination (GoRido) | SEO Equity Preserved |
|---|---|---|
| `/about-us.html` | `https://gorido.in/about` | Brand trust and corporate profile authority |
| `/our-fleet.html` | `https://gorido.in/cars` | Fleet search rankings and backlink authority |
| `/ourpresence.html` | `https://gorido.in/our-presence` | Regional footprint signals |
| `/in/airport-cab-india.html` | `https://gorido.in/airports` | Airport transfer search rankings |
| `/in/outstation-cabs-india.html` | `https://gorido.in/services` | Outstation keyword authority |
| `/in/cities/bengaluru/outstation/*` | `https://gorido.in/route/*-cab` | Route-specific organic search rankings |
| Legacy WordPress blog URLs (15+ paths) | `https://gorido.in/blog` | Resolves 404 crawl errors in Search Console |

---

## 5. Recommended Next Steps for Marketing & SEO Team

With the technical framework performing at 100/100, the marketing operations team can execute the following off-page priorities:

### Priority 1: Google Business Profile (Local SEO)
* Claim and verify GoRido on **Google Business Profile (GMB)** across primary hubs (Delhi NCR, Bengaluru, Mumbai, Jaipur).
* Set primary business category as **"Car Rental Agency"** or **"Taxi Service"**.

### Priority 2: Backlink Acquisition & Digital Citations
* **Commercial Directories:** Submit GoRido business listings to trusted Indian commercial directories (Justdial, Sulekha, IndiaMART).
* **Travel Citations:** Partner with regional tourism portals and hotel sites to cite GoRido airport transfer and outstation hub URLs.

### Priority 3: Content Expansion (Editorial Guides)
* Publish long-tail road trip guides via the blog management console (e.g., *"Best outstation cab from Bangalore to Coorg weekend guide"*).
* New routes and blog posts automatically generate dynamic slugs and update the XML sitemaps on build.

---

**Document Control:** GoRido Technical Operations &bull; Official Website: https://gorido.in &bull; October 2026
