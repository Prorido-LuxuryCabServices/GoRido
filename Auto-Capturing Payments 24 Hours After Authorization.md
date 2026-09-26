# **Capturing Payments 24 Hours After Authorization** 

## **Option # 1 Overview: Manual Capture** 

This guide explains how to set up an hourly cron job that automatically captures Razorpay payments once they've been in the authorized state for 24 hours. This is useful if your business needs a delay between order confirmation and payment capture — for example, to confirm inventory or fraud checks before committing the charge. 

### **How it works, at a high level:** 

1. Every hour, your cron job asks Razorpay for the list of payments that are currently authorized . 

2. It filters that list down to payments that were authorized roughly 24 hours ago (i.e., due for capture in this run). 

3. For each matching payment, it calls the Capture API with the correct amount and currency. 

4. It logs the outcome and handles any errors (already captured, expired, mismatched amount, etc.). 

## **Before You Start** 

**1. Switch your account to Manual Capture** Auto-capture only applies to payments you're intentionally holding. In your <u>Razorpay Dashboard → Payment Capture Settings , set capture</u> mode to **Manual** . If capture is set to Automatic, Razorpay captures the payment immediately on authorization and there's nothing left for your cron job to do. 

**2. Know the authorization validity window** Banks and payment methods don't hold an authorization indefinitely — validity windows vary by payment method (cards typically allow several days; UPI and some other methods can be much shorter). Confirm with Razorpay support what the authorization validity is for the payment methods you accept, and make sure 24 hours comfortably fits within that window. If a payment's authorization expires before your cron job gets to it, the capture call will fail. 

**3. Have your API credentials ready** You'll need your live (or test, while building) key_id and key_secret from **Dashboard → Settings → API Keys** . Store these as environment variables/secrets — never hard-code them in your script. 

**4. Decide where the cron job runs** This should run on a server you control (not the browser) — e.g., a scheduled Lambda/Cloud Function, a Kubernetes CronJob, or a traditional crontab entry on a backend server. 

## **Step 1: Set Up the Hourly Trigger** 

Schedule a job to run once every hour. Example using standard crontab syntax: 

 0 * * * * /usr/bin/python3 /path/to/capture_job.py >> /var/log/capture_job.log 2>&1 

If you're on a serverless platform, use its native scheduler (e.g., EventBridge for Lambda, Cloud Scheduler for Cloud Functions) set to a 1-hour interval instead. 

## **Step 2: Fetch Payments That Are Currently Authorized** 

Use the Fetch Multiple Payments API to pull payments created in the relevant time window: 

 curl -u [YOUR_KEY_ID]:[YOUR_KEY_SECRET] \ 

-X GET "https://api.razorpay.com/v1/payments? from=<FROM_TS>&to=<TO_TS>&count=100" 

-  from / to are Unix timestamps. 

- Set the window to cover roughly the last 25–26 hours, so you don't miss payments authorized right at the edge of your last run (accounts for cron drift or a missed run). 

- Paginate using skip if you have more than 100 payments authorized in that window. 

From the response, keep only payments where "status": "authorized" . 

## **Step 3: Filter to Payments Due for Capture Now** 

For each authorized payment from Step 2, check its created_at timestamp (Unix format). A payment is "due" in this run if: 

 current_time - created_at >= 24 hours 

This ensures each payment is captured once it crosses the 24-hour mark, and only once — even though the job runs every hour, a payment only becomes eligible in the specific run where it first crosses that threshold. 

**Recommended safeguard:** maintain a small internal record (a database table or log) of payment IDs your job has already attempted to capture, so a payment is never doubleprocessed if your filtering logic has an edge case or the job overlaps a run. 

## **Step 4: Call the Capture API** 

For each eligible payment, call: 

 curl -u [YOUR_KEY_ID]:[YOUR_KEY_SECRET] \ 

-H 'content-type: application/json' \ 

-X POST https://api.razorpay.com/v1/payments/<PAYMENT_ID>/capture \ 

- -d '{ 

"amount": <AMOUNT>, 

"currency": "<CURRENCY>" }' 

Important details: 

- amount **must exactly match** the authorized amount (in the smallest currency unit — e.g., paise for INR). Pull this directly from the payment object fetched in Step 2; don't recalculate it independently. 

- currency must match the payment's original currency exactly. 

- On success, the response returns "status": "captured" . 

## **Step 5: Handle Errors Gracefully** 

Your job should catch and log failures without stopping the batch. Common failure cases: 

**Error Meaning What to do** Payment is not in Payment was already Skip it, mark as resolved authorized state captured, voided, or failed in your internal record since you fetched it The payment has already Same as above — beat you to Skip and log it been either captured or voided Capture amount must be Amount mismatch in your Re-fetch the payment to equal to the amount request confirm the correct amount before retrying authorized 

Request failed because A concurrent capture/refund is Retry after a short delay running another payment operation is in progress 

Log every attempt (payment ID, outcome, timestamp) so you have an audit trail and can spot failed captures needing manual review. 

## **Step 6: Confirm and Reconcile** 

- Use webhooks for payment.captured and payment.failed events as a real-time cross-check against your cron job's own logs — this catches any payment your polling window might have missed. 

- Periodically reconcile your internal "captured" records against the Razorpay Dashboard or the Payments API to confirm nothing was missed or double-captured. 

## **Step 7: Test Before Going Live** 

1. Run the entire flow in **Test Mode** using test API keys and test card/UPI credentials. 2. Simulate payments authorized at varying times to confirm your 24-hour filtering logic triggers correctly. 

3. Intentionally test failure cases (e.g., try capturing a payment twice) to confirm your error handling behaves as expected. 

4. Only switch to live API keys once you've verified correct behavior end-to-end. 

## **Summary Checklist** 

- [ ] Manual capture mode enabled in Dashboard 

- [ ] Authorization validity window confirmed with Razorpay support 

- [ ] API keys stored securely as environment variables 

- [ ] Hourly cron/scheduler configured 

- [ ] Fetch + filter logic pulls authorized payments crossing the 24-hour mark 

- [ ] Capture calls use exact amount / currency from the fetched payment 

- [ ] Error handling and internal dedupe record in place 

- [ ] Webhook cross-check configured 

- [ ] Tested fully in Test Mode before going live 

Whats is required from merchant to setup option # 1 detailed above: 

1. Merchants Developer with their server access 

2. Server with hourly cronjob capability 

3. Razorpay SPOC can explain above steps on call - further setup has to be done only by Merchant’s developer ( as Razorpay should not access merchant's server ) 

4. On an Avg a developer might take approx 8-12hrs  for this setup which also would involve testing and go live 

## **Option # 2 Overview: Auto Capture** 

Here's a summary of the delayed auto-capture thread: 

**Core capability:** Razorpay can capture card payments exactly at authorized_at + 24 hours via config: 

json  { "capture": "automatic", "capture_options": { "automatic_expiry_period": 2880, "automatic_delay_period": 1440 } } 

(values in minutes; automatic_expiry_period must also be raised since default expiry is only 20 min) 

**How it works:** On authorization, a scheduler reminder fires at the exact per-payment timestamp, triggering capture via pg-router callback. It's per-payment, not a fixed wall-clock time. 

### **Eligibility gates (all must pass, else capture happens immediately at auth):** 

- Card payments only — Visa/Mastercard 

- Gateway must be Cybersource or Fulcrum 

- Merchant enrolled in DelayedAutomaticCapture Splitz experiment 

- Payment not late-authorized 

**Available only on:** Cards (Visa/Mastercard) via Cybersource/Fulcrum, with the experiment enabled. 

**Not available on (captures immediately instead):** RuPay/Amex/Diners/JCB/Maestro cards, other gateways, UPI, Netbanking, Wallets, Paylater, Cardless EMI. 

**No auto-capture at all (manual only):** ACH, linked/split payment legs, POS/in-person. 

**Caveats:** Timing can drift slightly due to scheduler latency/retries; uncaptured payments autorefund at auth+3 days. For non-card methods without an auth-hold concept, the fallback is manual capture + calling the Capture API at T+24h. 

### **What is required from merchant to setup option # 2:** 

1. Agreement on above that they want option # 2 - Auto capture post 24hrs are to be setup 

2. Post merchant confirmation we would set this up in the backend - time required up to 5 working days 

