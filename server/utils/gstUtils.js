// GST home-state logic for GoRido Mobility Solutions Pvt. Ltd.
// Per founder confirmation: registered home state is Uttarakhand.
// Rule: service inside the home state -> CGST + SGST. Service outside it -> IGST.
// NOTE: COMPANY_GSTIN / COMPANY_ADDRESS should be set as real env vars for the
// Uttarakhand-registered entity. The fallbacks below are placeholders only.
export const HOME_STATE = "Uttarakhand";
export const GST_RATE_PERCENT = 5;

// Minimal city -> state lookup covering the cities/airports currently used across
// the booking form and pricing engine. Extend as new cities are added.
const CITY_STATE_MAP = {
    "delhi": "Delhi",
    "new delhi": "Delhi",
    "ncr": "Delhi",
    "gurgaon": "Haryana",
    "gurugram": "Haryana",
    "noida": "Uttar Pradesh",
    "mumbai": "Maharashtra",
    "pune": "Maharashtra",
    "bangalore": "Karnataka",
    "bengaluru": "Karnataka",
    "hyderabad": "Telangana",
    "chennai": "Tamil Nadu",
    "kolkata": "West Bengal",
    "jaipur": "Rajasthan",
    "dehradun": "Uttarakhand",
    "haridwar": "Uttarakhand",
    "rishikesh": "Uttarakhand",
    "nainital": "Uttarakhand",
    "mussoorie": "Uttarakhand",
    "chandigarh": "Chandigarh",
    "lucknow": "Uttar Pradesh",
    "goa": "Goa",
    "ahmedabad": "Gujarat",
    "surat": "Gujarat",
    "kochi": "Kerala",
    "coimbatore": "Tamil Nadu",
    "indore": "Madhya Pradesh",
    "bhopal": "Madhya Pradesh",
    "patna": "Bihar",
    "chandigarh international": "Chandigarh"
};

// Resolve an Indian state name from a free-text city/address string.
// Returns null when the state cannot be confidently resolved.
export const resolveStateFromLocation = (text = "") => {
    if (!text) return null;
    const clean = String(text).toLowerCase();
    for (const [city, state] of Object.entries(CITY_STATE_MAP)) {
        if (clean.includes(city)) return state;
    }
    return null;
};

/**
 * Compute the CGST+SGST vs IGST split for a total (tax-inclusive) amount.
 * @param {number} totalPrice - Final tax-inclusive price
 * @param {string|null} serviceState - Resolved state where the service was rendered
 * @returns {{ taxableAmount:number, cgst:number, sgst:number, igst:number, isInterState:boolean, resolvedState:string|null }}
 */
export const computeGstSplit = (totalPrice, serviceState) => {
    const total = Number(totalPrice) || 0;
    const taxableAmount = Math.round((total / (1 + GST_RATE_PERCENT / 100)) * 100) / 100;
    const totalTax = Math.round((total - taxableAmount) * 100) / 100;

    // Unknown state: default to intra-state (CGST+SGST) since that is the safer
    // (non-inflating) assumption and matches current invoice behaviour.
    const isInterState = !!serviceState && serviceState.trim().toLowerCase() !== HOME_STATE.toLowerCase();

    if (isInterState) {
        return { taxableAmount, cgst: 0, sgst: 0, igst: totalTax, isInterState: true, resolvedState: serviceState };
    }
    const cgst = Math.round((totalTax / 2) * 100) / 100;
    const sgst = Math.round((totalTax - cgst) * 100) / 100;
    return { taxableAmount, cgst, sgst, igst: 0, isInterState: false, resolvedState: serviceState };
};
