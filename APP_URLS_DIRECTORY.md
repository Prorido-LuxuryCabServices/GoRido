# GoRido Application URL Directory & Route Map

A comprehensive reference directory of all **Frontend Client URLs**, **Backend REST API Endpoints**, and **External Third-Party Service URLs** used in the GoRido fullstack application, complete with HTTP methods, parameters, access levels, and descriptions.

---

## 1. Frontend Client Routes (React App)

* **Local Development Base URL**: `http://localhost:5173`
* **Production Deployment**: Vercel (`https://gorido.vercel.app` or custom domain)

### A. Core Public Pages

|  Route Path                         |  Page Component            |  Access Level         |  Description & Query Parameters                                                                        |
| :---------------------------------- | :------------------------- | :-------------------- | :----------------------------------------------------------------------------------------------------- |
|  `/`                                |  `Home.jsx`                |  Public               |  Homepage featuring Hero, Multi-service booking search, Trust badges, and Fleet segments.             |
|  `/services`                        |  `Services.jsx`            |  Public               |  Overview of all transportation services (Outstation, Airport, Hourly, Corporate).                     |
|  `/services/:serviceSlug`           |  `ServiceDetailPage.jsx`   |  Public               |  Deep-dive page for a specific service (e.g. `/services/outstation-cabs`, `/services/airport-transfers`). |
|  `/airports`                        |  `AirportTransferPage.jsx` |  Public               |  Airport transfers landing page with airport picker and flat-rate booking.                             |
|  `/airport-cabs`                    |  `AirportTransferPage.jsx` |  Public               |  Alias route for airport transfers.                                                                    |
|  `/our-presence`                    |  `OurPresence.jsx`         |  Public               |  Hub network map and operational city coverage across India.                                           |
|  `/presence`                        |  `OurPresence.jsx`         |  Public               |  Alias route for operational hubs and presence.                                                        |
|  `/cities`                          |  `OurPresence.jsx`         |  Public               |  Alias route for Indian cities and routes.                                                             |
|  `/cars`                            |  `Cars.jsx`                |  Public               |  Complete vehicle fleet catalog with filter by segment, seats, fuel type, and price.                   |
|  `/fleet`                           |  `Cars.jsx`                |  Public               |  Alias route for fleet catalog.                                                                        |
|  `/booking`                         |  `Booking.jsx`             |  Public / User        |  Main booking & fare calculation page (`?serviceType=...&pickupLocation=...&dropLocation=...`).        |
|  `/car-details/:id`                 |  `CarDetails.jsx`          |  Public               |  Individual car showcase page with multi-angle 360 viewer, interior gallery, and specs.                |
|  `/contact`                         |  `Contact.jsx`             |  Public               |  Contact details, office address, customer support form, and helpline.                                 |
|  `/business-enquiry`                |  `BusinessEnquiry.jsx`     |  Public               |  Corporate employee transport and B2B bulk inquiry submission form.                                    |
|  `/corporate-enquiry`               |  `BusinessEnquiry.jsx`     |  Public               |  Alias route for B2B corporate enquiries.                                                              |
|  `/attach-cab`                      |  `PartnerWithUs.jsx`       |  Public               |  Vendor and car owner onboarding form to attach commercial vehicles.                                   |
|  `/partner-with-us`                 |  `PartnerWithUs.jsx`       |  Public               |  Partner landing page for drivers, operators, and fleet owners.                                        |
|  `/partner`                         |  `PartnerWithUs.jsx`       |  Public               |  Short alias route for partnership page.                                                               |
|  `/influencer-program`              |  `Influencers.jsx`         |  Public               |  Creator & travel influencer collaboration and affiliate page.                                         |
|  `/about`                           |  `About.jsx`               |  Public               |  About GoRido, company story, values, executive chauffeur standards.                                   |
|  `/faq`                             |  `Faq.jsx`                 |  Public               |  Frequently asked questions regarding pricing, driver verification, luggage.                           |
|  `/blog`                            |  `Blog.jsx`                |  Public               |  Travel articles, highway guides, and road trip blogs.                                                 |
|  `/route/:slug`                     |  `RouteLandingPage.jsx`    |  Public               |  Dynamic programmatic SEO route page (e.g. `/route/delhi-to-jaipur`, `/route/mumbai-to-pune`).          |
|  `/thank-you`                       |  `ThankYou.jsx`            |  Public               |  Post-enquiry / post-contact confirmation page.                                                        |
|  `/owner-access-request`            |  `OwnerAccessRequest.jsx`  |  Authenticated        |  Form for verified users to request fleet partner / owner privileges.                                  |

---

### B. Authenticated User Pages

|  Route Path                         |  Page Component            |  Access Level         |  Description                                                                                           |
| :---------------------------------- | :------------------------- | :-------------------- | :----------------------------------------------------------------------------------------------------- |
|  `/booking-confirmation/:bookingId` |  `BookingConfirmation.jsx` |  User / Guest         |  Booking confirmation screen showing driver details, live status, and invoice link.                    |
|  `/my-bookings`                     |  `MyBookings.jsx`          |  Authenticated User   |  History of active, completed, and canceled customer bookings.                                         |
|  `/profile`                         |  `Profile.jsx`             |  Authenticated User   |  User account settings, phone number, email, and password management.                                  |

---

### C. Legal & Policy Pages

|  Route Path                         |  Page Component            |  Access Level         |  Description                                                                                           |
| :---------------------------------- | :------------------------- | :-------------------- | :----------------------------------------------------------------------------------------------------- |
|  `/privacy-policy`                  |  `PrivacyPolicy.jsx`       |  Public               |  Privacy policy, data retention, and cookie disclosure.                                                |
|  `/terms-of-service`                |  `TermsOfService.jsx`      |  Public               |  Terms and conditions for car rental and cab transit.                                                  |
|  `/cancellation-refund`             |  `CancellationRefund.jsx`  |  Public               |  Cancellation deadlines, penalty matrix, and refund processing terms.                                  |

---

### D. Owner & Admin Dashboard (Nested under `/owner`)

|  Route Path                         |  Component                 |  Access Level         |  Description                                                                                           |
| :---------------------------------- | :------------------------- | :-------------------- | :----------------------------------------------------------------------------------------------------- |
|  `/owner`                           |  `Dashboard.jsx`           |  Owner / Admin        |  Primary analytics dashboard (Total Revenue, Active Bookings, Fleet Status).                           |
|  `/owner/analytics`                 |  `Analytics.jsx`           |  Owner / Admin        |  Advanced business charts, monthly revenue trends, and route demand.                                   |
|  `/owner/manage-bookings`           |  `ManageBookings.jsx`      |  Owner / Admin        |  View, assign drivers, accept, reject, or modify all customer rides.                                   |
|  `/owner/manage-cars`               |  `ManageCars.jsx`          |  Owner / Admin        |  Fleet inventory list with live availability toggle and delete actions.                                |
|  `/owner/add-car`                   |  `AddCar.jsx`              |  Owner / Admin        |  Upload new car with multi-view perspective images (`f3qv`, `front`, `inside`, `side`, `rear`).        |
|  `/owner/manage-services`           |  `ManageServices.jsx`      |  Admin                |  Create, edit, and toggle core services and packages.                                                  |
|  `/owner/manage-pricing`            |  `ManagePricing.jsx`       |  Admin                |  Base rate configuration, per-km rates, night allowances, and CSV sync.                                |
|  `/owner/manage-coupons`            |  `ManageCoupons.jsx`       |  Admin                |  Promotional discount codes, flat/percent off, and expiration dates.                                   |
|  `/owner/manage-blog`               |  `ManageBlog.jsx`          |  Admin                |  CMS editor to write, publish, and delete blog articles.                                               |
|  `/owner/manage-customers`          |  `ManageCustomers.jsx`     |  Admin                |  Registered customer directory with booking stats and contact info.                                    |
|  `/owner/manage-enquiries`          |  `ManageEnquiries.jsx`     |  Admin                |  CRM lead tracker for corporate, partner, and contact inquiries.                                       |
|  `/owner/manage-payments`           |  `ManagePayments.jsx`      |  Admin                |  Razorpay payment audit log, transaction IDs, and payout statuses.                                     |
|  `/owner/profile`                   |  `ManageProfile.jsx`       |  Owner / Admin        |  Administrator profile, password, and avatar settings.                                                 |

---

## 2. Backend REST API Endpoints (Node.js & Express)

* **Local Development Base URL**: `http://localhost:3000`
* **Production Deployment**: Render / VPS (`https://gorido.onrender.com`)

### A. System & Health

|  Method  |  Endpoint                             |  Access Level         |  Description                                                                                           |
| :------: | :------------------------------------ | :-------------------- | :----------------------------------------------------------------------------------------------------- |
|  `GET`   |  `/`                                  |  Public               |  Server health status check (`{ success: true, message: "GoRido API Server is operational" }`).        |

---

### B. Authentication & User Profile (`/api/user`)

|  Method  |  Endpoint                             |  Access Level         |  Description                                                                                           |
| :------: | :------------------------------------ | :-------------------- | :----------------------------------------------------------------------------------------------------- |
|  `POST`  |  `/api/user/register`                 |  Public               |  Register new customer account (name, email, phone, password).                                         |
|  `POST`  |  `/api/user/login`                    |  Public               |  Authenticate user via email and password; returns JWT token.                                          |
|  `POST`  |  `/api/user/google-auth`              |  Public               |  One-click Google OAuth login / registration.                                                          |
|  `POST`  |  `/api/user/forgot-password`          |  Public               |  Request password reset OTP sent via email (SMTP).                                                     |
|  `POST`  |  `/api/user/reset-password`           |  Public               |  Verify OTP and set new account password.                                                              |
|  `GET`   |  `/api/user/data`                     |  Authenticated        |  Retrieve authenticated user session payload and basic profile.                                        |
|  `GET`   |  `/api/user/profile`                  |  Authenticated        |  Get full profile details of current user.                                                             |
|  `PUT`   |  `/api/user/profile`                  |  Authenticated        |  Update user name, phone, address, and city.                                                           |
|  `POST`  |  `/api/user/change-password`          |  Authenticated        |  Change user account password with old password verification.                                          |
|  `POST`  |  `/api/user/upload-avatar`            |  Authenticated        |  Upload user profile picture to Cloudinary / storage.                                                  |
|  `GET`   |  `/api/user/cars`                     |  Public               |  Get all active, available cars in the public catalog.                                                 |

---

### C. Booking Engine (`/api/bookings`)

|  Method  |  Endpoint                             |  Access Level         |  Description                                                                                           |
| :------: | :------------------------------------ | :-------------------- | :----------------------------------------------------------------------------------------------------- |
|  `POST`  |  `/api/bookings/check-availability`   |  Public               |  Check if a specific car model is free on given pickup dates.                                          |
|  `POST`  |  `/api/bookings/create`               |  Public / User        |  Create a new cab booking draft (supports guest and authenticated users).                              |
|  `GET`   |  `/api/bookings/user`                 |  Authenticated        |  Fetch booking history for the logged-in customer.                                                     |
|  `GET`   |  `/api/bookings/owner`                |  Owner / Admin        |  Retrieve all bookings across the fleet for dispatch management.                                       |
|  `POST`  |  `/api/bookings/change-status`        |  Owner / Admin        |  Update booking status (`confirmed`, `ongoing`, `completed`, `cancelled`).                             |
|  `POST`  |  `/api/bookings/assign-driver`        |  Owner / Admin        |  Assign driver name, phone number, vehicle number plate, and OTP.                                      |
|  `POST`  |  `/api/bookings/cancel`               |  Authenticated        |  Customer booking cancellation with refund calculation.                                                |
|  `POST`  |  `/api/bookings/review`               |  Authenticated        |  Submit star rating and feedback for completed ride.                                                   |
|  `POST`  |  `/api/bookings/modify`               |  Authenticated        |  Request reschedule / modify date and time for an existing booking.                                    |
|  `GET`   |  `/api/bookings/booked-dates/:carId`  |  Public               |  Get dates when a specific vehicle is already booked.                                                  |
|  `GET`   |  `/api/bookings/invoice/:bookingId`   |  Public / User        |  Generate and download PDF tax invoice for a booking.                                                  |
|  `GET`   |  `/api/bookings/:bookingId`           |  Public / User        |  Fetch detailed booking receipt by ID.                                                                 |

---

### D. Dynamic Pricing & Coupons (`/api/pricing`)

|  Method  |  Endpoint                             |  Access Level         |  Description                                                                                           |
| :------: | :------------------------------------ | :-------------------- | :----------------------------------------------------------------------------------------------------- |
|  `POST`  |  `/api/pricing/calculate`             |  Public               |  Calculate intercity & hourly fare based on route distance and vehicle category.                       |
|  `POST`  |  `/api/pricing/calculate-airport`     |  Public               |  Calculate fixed airport pickup/drop flat rate.                                                        |
|  `POST`  |  `/api/pricing/validate-coupon`       |  Public               |  Validate promotional coupon code, minimum spend, and calculate discount.                              |
|  `GET`   |  `/api/pricing/rules`                 |  Public               |  Get active base fare configuration rules.                                                             |
|  `GET`   |  `/api/pricing/monthly-promos`        |  Public               |  Fetch automated seasonal promotions and discounted routes.                                            |
|  `GET`   |  `/api/pricing/export-fleet-csv`      |  Public / Admin       |  Export current vehicle pricing catalog as CSV spreadsheet.                                            |
|  `GET`   |  `/api/pricing/export-airports-csv`   |  Public / Admin       |  Export airport rate matrix as CSV.                                                                    |
|  `POST`  |  `/api/pricing/rules/save`            |  Admin                |  Create or update fare rules (rate per km, driver allowance, night charge).                            |
|  `DELETE`|  `/api/pricing/rules/:id`             |  Admin                |  Delete a custom pricing rule.                                                                         |
|  `GET`   |  `/api/pricing/coupons`               |  Admin                |  List all active and expired promo codes.                                                              |
|  `POST`  |  `/api/pricing/coupons/save`          |  Admin                |  Create or update coupon code.                                                                         |
|  `DELETE`|  `/api/pricing/coupons/:id`           |  Admin                |  Delete promotional coupon.                                                                            |
|  `POST`  |  `/api/pricing/upload-fleet-csv`      |  Admin                |  Bulk update fleet tariffs by uploading CSV file.                                                      |
|  `POST`  |  `/api/pricing/upload-airports-csv`   |  Admin                |  Bulk update airport tariffs by uploading CSV file.                                                    |

---

### E. Payments & Webhooks (`/api/payment`)

|  Method  |  Endpoint                             |  Access Level         |  Description                                                                                           |
| :------: | :------------------------------------ | :-------------------- | :----------------------------------------------------------------------------------------------------- |
|  `POST`  |  `/api/payment/create-order`          |  Public / User        |  Create a Razorpay payment order for booking deposit or full fare.                                     |
|  `POST`  |  `/api/payment/verify`                |  Public / User        |  Verify Razorpay HMAC signature (`razorpay_signature`) post-payment.                                   |
|  `POST`  |  `/api/payment/webhook`               |  Public               |  Automated server-to-server Razorpay webhook listener for payment capture.                             |
|  `GET`   |  `/api/payment/transactions`          |  Admin                |  Fetch transaction history, refunds, and payment gateway logs.                                         |

---

### F. Owner & Fleet Operations (`/api/owner`)

|  Method  |  Endpoint                             |  Access Level         |  Description                                                                                           |
| :------: | :------------------------------------ | :-------------------- | :----------------------------------------------------------------------------------------------------- |
|  `POST`  |  `/api/owner/request-access`          |  Authenticated        |  Submit request for vendor / vehicle owner access.                                                     |
|  `GET`   |  `/api/owner/access-requests`         |  Admin                |  List pending owner privileges requests.                                                               |
|  `POST`  |  `/api/owner/approve-access`          |  Admin                |  Approve pending owner request.                                                                        |
|  `POST`  |  `/api/owner/reject-access`           |  Admin                |  Reject pending owner request.                                                                         |
|  `POST`  |  `/api/owner/change-role`             |  Admin                |  Modify user role (`user`, `owner`, `admin`).                                                          |
|  `POST`  |  `/api/owner/add-car`                 |  Owner / Admin        |  Upload new car with images (`image`, `f3qv`, `front`, `inside`, `side`, `rear`).                      |
|  `GET`   |  `/api/owner/cars`                    |  Owner / Admin        |  Retrieve cars owned by the logged-in partner.                                                         |
|  `POST`  |  `/api/owner/toggle-car`              |  Owner / Admin        |  Toggle vehicle between Available and Maintenance/Offline.                                             |
|  `POST`  |  `/api/owner/delete-car`              |  Owner / Admin        |  Permanently delete car from fleet inventory.                                                          |
|  `GET`   |  `/api/owner/dashboard`               |  Owner / Admin        |  Summary metrics (cars active, total rides, gross earnings).                                           |
|  `GET`   |  `/api/owner/customers`               |  Owner / Admin        |  Directory of all customers with booking history.                                                      |
|  `POST`  |  `/api/owner/update-image`            |  Owner / Admin        |  Update car photo / avatar asset.                                                                      |
|  `GET`   |  `/api/owner/sync-sheet`              |  Owner / Admin        |  Read fleet data synced from Google Sheets.                                                            |
|  `POST`  |  `/api/owner/sync-sheet`              |  Owner / Admin        |  Trigger manual sync with Google Sheets inventory.                                                     |

---

### G. Services & Categories (`/api/services`)

|  Method  |  Endpoint                             |  Access Level         |  Description                                                                                           |
| :------: | :------------------------------------ | :-------------------- | :----------------------------------------------------------------------------------------------------- |
|  `GET`   |  `/api/services`                      |  Public               |  List all active transport services (Outstation, Airport, Hourly, Corporate).                          |
|  `GET`   |  `/api/services/admin/all`            |  Admin                |  List all services including unpublished/draft items.                                                  |
|  `POST`  |  `/api/services/admin/save`           |  Admin                |  Create or update service description, inclusions, and icons.                                          |
|  `DELETE`|  `/api/services/admin/:id`            |  Admin                |  Delete a transportation service.                                                                      |

---

### H. Airports Directory (`/api/airports`)

|  Method  |  Endpoint                             |  Access Level         |  Description                                                                                           |
| :------: | :------------------------------------ | :-------------------- | :----------------------------------------------------------------------------------------------------- |
|  `GET`   |  `/api/airports`                      |  Public               |  List all Indian international & domestic airports with terminal info.                                 |
|  `GET`   |  `/api/airports/:identifier`          |  Public               |  Fetch airport by IATA code (e.g. `DEL`, `BOM`, `BLR`) or MongoDB ID.                                  |
|  `POST`  |  `/api/airports/save`                 |  Admin                |  Create or update airport entry.                                                                       |
|  `DELETE`|  `/api/airports/:id`                  |  Admin                |  Remove airport from directory.                                                                        |

---

### I. Inquiries & Leads CRM (`/api/enquiry`)

|  Method  |  Endpoint                             |  Access Level         |  Description                                                                                           |
| :------: | :------------------------------------ | :-------------------- | :----------------------------------------------------------------------------------------------------- |
|  `POST`  |  `/api/enquiry/create`                |  Public               |  Submit contact form, corporate enquiry, or driver partnership request.                                 |
|  `GET`   |  `/api/enquiry/list`                  |  Admin                |  Retrieve all customer inquiries with filtering.                                                       |
|  `POST`  |  `/api/enquiry/update-status`         |  Admin                |  Update lead status (`new`, `contacted`, `resolved`, `closed`).                                        |
|  `DELETE`|  `/api/enquiry/:id`                   |  Admin                |  Delete inquiry lead record.                                                                           |

---

### J. AI Booking & Chat Assistant (`/api/ai`)

|  Method  |  Endpoint                             |  Access Level         |  Description                                                                                           |
| :------: | :------------------------------------ | :-------------------- | :----------------------------------------------------------------------------------------------------- |
|  `POST`  |  `/api/ai/chat`                       |  Public               |  Interactive Google Gemini AI chat assistant to recommend cars and draft bookings.                     |

---

### K. Content Management & Blog (`/api/blogs`)

|  Method  |  Endpoint                             |  Access Level         |  Description                                                                                           |
| :------: | :------------------------------------ | :-------------------- | :----------------------------------------------------------------------------------------------------- |
|  `GET`   |  `/api/blogs`                         |  Public               |  Get published road trip articles and travel guides.                                                   |
|  `GET`   |  `/api/blogs/post/:slug`              |  Public               |  Get single blog article by URL slug with rich markdown content.                                       |
|  `GET`   |  `/api/blogs/admin/all`               |  Admin                |  List all articles (drafts and published).                                                             |
|  `POST`  |  `/api/blogs/admin/save`              |  Admin                |  Create or edit blog post with cover image and SEO meta.                                               |
|  `DELETE`|  `/api/blogs/admin/:id`               |  Admin                |  Delete blog post.                                                                                     |

---

## 3. External Services & Third-Party URLs

|  Service                 |  Protocol / Base URL                                |  Purpose in GoRido                                                  |  Configured In                                         |
| :----------------------- | :-------------------------------------------------- | :------------------------------------------------------------------ | :----------------------------------------------------- |
|  **MongoDB Atlas**       |  `mongodb+srv://cluster0.vmabof0.mongodb.net`       |  Primary cloud database for cars, users, bookings, pricing.         |  `server/.env` (`MONGODB_URI`)                         |
|  **Cloudinary CDN**      |  `https://res.cloudinary.com/cke76pe7/`             |  High-speed CDN hosting vehicle 360 images, webps, videos.          |  `server/.env` & `client/src/data/cloudinaryAssets.json` |
|  **ImageKit CDN**        |  `https://ik.imagekit.io/8ey1bwidl/`                |  Secondary image delivery & optimization network.                   |  `server/.env` (`IMAGEKIT_URL_ENDPOINT`)               |
|  **Google Maps API**     |  `https://maps.googleapis.com/maps/api/place/`      |  Real-time autocomplete suggestions for pickup and drop addresses.  |  `client/.env` (`VITE_GOOGLE_MAPS_API_KEY`)             |
|  **Razorpay Gateway**    |  `https://api.razorpay.com/v1/`                     |  Payment gateway for UPI, Debit/Credit Card, Netbanking.            |  `server/.env` (`RAZORPAY_KEY_ID`, `RAZORPAY_KEY_SECRET`) |
|  **Google Gemini AI**    |  `https://generativelanguage.googleapis.com`        |  LLM powering `AIChatBooking` real-time conversation.               |  `server/.env` (`GEMINI_API_KEY`)                      |
|  **Gmail SMTP**          |  `smtp.gmail.com:587`                               |  Email dispatch service for OTPs, booking confirmations, invoices.  |  `server/.env` (`SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`)   |
