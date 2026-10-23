# GoRido — Infrastructure Status, Free Tier Limits & Monthly Costs

Prepared for GoRido team & stakeholders  
Platform: gorido.in  
Updated: October 2026  

---

### TL;DR (Short Summary)

- **Does the site work right now?** Yes, 100% of the core features (booking flow, pricing calculation, Razorpay payment, search, chatbot) are working.
- **What is the only thing we actually need to pay for right now?** The backend server on Render. On the free tier, it goes to sleep after 15 minutes of no visitors, making the next user wait 30–50 seconds for the first page to respond. Upgrading to the **Render Starter plan costs $7/month (~₹600/month)** and keeps it running 24/7.
- **What is the single biggest operational risk?** Emails (booking receipts, OTPs) are currently sending through a personal Gmail account (`rshekhar418@gmail.com`). If that password changes or Google flags the account, emails will silently fail. We should move this to a company email (`cs@gorido.in` or Resend).
- **Total monthly cost to run smoothly today:** **₹600 to ₹850/month**. Everything else (MongoDB, Google Maps, ImageKit CDN, Gemini chatbot) is well within safe free tiers for now.

---

### 1. Service-by-Service Breakdown

Here is a clear look at every external service powering the platform, whether it is free or paid, what the limits are, and what happens when we grow:

#### 1. Backend Server (Render)
- **Current Setup:** Free Web Service on Render (`gorido.onrender.com`).
- **How it works:** Handles all API requests — car search, airport pricing calculations, Razorpay order creation, and database saves.
- **The problem with Free:** 
  - If nobody visits the website for 15 minutes, Render puts the server to "sleep". When the next customer opens the site, it takes 30 to 50 seconds to wake up (called a cold start).
  - Free tier gives 750 hours/month total. A month has 744 hours, so running non-stop leaves zero buffer.
  - Background tasks (like the 24-hour auto-capture for payment holds) will not run reliably if the server is asleep.
- **Recommendation:** Upgrade to **Render Starter Plan**.
- **Cost:** **$7 / month (~₹600 / month)**. Server stays online 24/7 with zero lag.

#### 2. Email & OTP System (Nodemailer / Gmail)
- **Current Setup:** Using a personal Gmail address (`rshekhar418@gmail.com`) with an App Password.
- **How it works:** Sends booking confirmation emails, attaches the generated PDF invoice, and sends password reset OTPs.
- **The problem with Free:**
  - It depends on one person's personal Google account. If they change their Google password, enable/disable 2FA, or leave, all emails stop working immediately.
  - Personal Gmail has a hard ceiling of 500 emails/day.
  - Gmail SMTP lacks official domain records (DKIM/SPF) for `gorido.in`, meaning confirmation emails can easily land in the customer's Spam or Promotions folder.
- **Recommendation:** 
  - **Option A (Best for transactional emails):** Setup **Resend.com** using the `gorido.in` domain (e.g. `bookings@gorido.in`). Free for first 3,000 emails/month, then ~$20/mo if volume spikes.
  - **Option B (Business mailbox):** Buy a **Google Workspace** email (`cs@gorido.in` or `info@gorido.in`).
- **Cost:** **₹0 to ₹250 / month**.

#### 3. Database (MongoDB Atlas)
- **Current Setup:** Free M0 Sandbox cluster.
- **How it works:** Stores all 78 cars, 37 airport hubs, user accounts, and booking records.
- **Limit & Status:** 512 MB storage and 500 concurrent connections.
- **Will it break soon?** No. 512 MB can easily store 10,000 to 15,000 completed bookings and user profiles. It is completely safe for launch.
- **Future Upgrade:** Once we cross a few thousand bookings, we should move to MongoDB M2 Shared Tier ($9/month = ~₹750/month) so we get automated daily backup snapshots.
- **Cost today:** **₹0 / month**.

#### 4. Google Maps & Distance API
- **Current Setup:** Google Cloud Platform API key.
- **How it works:** Powers pickup/drop address autocomplete and calculates exact highway distance between cities/airports.
- **Limit & Status:** Google provides a **$200 monthly free credit** to every active billing account. That covers roughly 28,000 autocomplete requests or 40,000 distance calculations every month for free.
- **Risk:** Make sure a valid payment card stays linked in Google Cloud Console so the credit refreshes each month. If the card expires, Google will watermark the maps.
- **Cost today:** **₹0 / month** (within free credit).

#### 5. Image & Car Photo Hosting (ImageKit CDN)
- **Current Setup:** ImageKit free tier.
- **How it works:** Serves optimized, compressed WebP photos for cars and airport terminals.
- **Limit & Status:** 20 GB bandwidth per month. This covers roughly 40,000 to 50,000 page views per month.
- **Future Upgrade:** If traffic exceeds 20 GB, upgrade to ImageKit Starter at $9/month (~₹750/month).
- **Cost today:** **₹0 / month**.

#### 6. AI Booking Chatbot (Google Gemini Flash)
- **Current Setup:** Gemini 1.5 Flash via Google AI Studio API key.
- **How it works:** 24/7 chat assistant at the bottom right of the website helping users pick cars and get instant rate quotes.
- **Limit & Status:** Free tier allows 15 requests/minute. For normal usage, this is plenty.
- **Cost if upgraded to paid API:** Billed by token usage. Even at 10,000 full chat conversations a month, the total bill is under **₹50 to ₹80 / month**.
- **Cost today:** **₹0 / month**.

#### 7. Payment Gateway (Razorpay)
- **Current Setup:** Live Razorpay Merchant account connected.
- **Fixed Monthly Cost:** **₹0**. Razorpay does not charge any monthly maintenance fee.
- **Per Transaction Cost:** Standard 2% + 18% GST on each successful transaction.
- **Maintenance:** Just keep KYC and business documents up to date on Razorpay dashboard.

---

### 2. Dependency & Ownership Checklist (Avoiding Single-Person Reliance)

To make sure the website never depends on any single developer or personal email, here are the 4 things to organize:

1. **Email credentials:** Replace `rshekhar418@gmail.com` with an official business email (`cs@gorido.in` or a team Resend API key).
2. **Database master account:** Currently the database user is `hussainasghar017_db_user`. Make sure the master MongoDB Atlas account is owned by the business email (`admin@gorido.in`), with shared access for developers.
3. **Cloud service accounts:** Ensure Render, ImageKit, and Google Cloud consoles are registered under the primary business email, with cards linked to company accounts.
4. **Domain renewal:** Keep `gorido.in` set to **Auto-Renew** in Hostinger / GoDaddy (~₹800/year) so it never accidentally expires.

---

### 3. Realistic Monthly Budget Summary

| Stage | What Needs to be Paid | Monthly Cost (INR) |
|---|---|---|
| **Now (Launch)** | Render Starter Server (prevents 40s cold sleep) | ~₹600 / month ($7) |
| | Business Email / Resend (official domain email) | ₹0 to ₹250 / month |
| | **Total Now** | **~₹600 – ₹850 / month** |
| **Later (500+ Bookings/mo)** | Add MongoDB M2 (automated daily backups) | +₹750 / month ($9) |
| | Add ImageKit CDN (if bandwidth crosses 20GB) | +₹750 / month ($9) |
| | **Total at Scale** | **~₹2,100 – ₹2,500 / month** |

---

### Bottom Line

The architecture is already optimized to run on low cost without sacrificing performance. The only real step needed right now is upgrading the **Render server ($7 / ~₹600/mo)** so customers don't face slow loading times on their first visit, and moving emails off the personal Gmail account. Everything else is covered under free tiers.
