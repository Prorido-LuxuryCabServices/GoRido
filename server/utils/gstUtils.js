// GST home-state logic for GoRido Mobility Solutions Pvt. Ltd.
// Per founder confirmation: registered home state is Uttarakhand.
// Rule: service inside the home state -> CGST + SGST. Service outside it -> IGST.
// NOTE: COMPANY_GSTIN / COMPANY_ADDRESS should be set as real env vars for the
// Uttarakhand-registered entity. The fallbacks below are placeholders only.
export const HOME_STATE = "Uttarakhand";
export const GST_RATE_PERCENT = 5;

// City / state name -> GST state, covering all 100 GoRido cities (client/src/data/citiesData.js),
// common alternate spellings, and the state names themselves.
const PLACE_STATE_MAP = {
    "agra": "Uttar Pradesh",
    "ahmedabad": "Gujarat",
    "allahabad": "Uttar Pradesh",
    "almora": "Uttarakhand",
    "amritsar": "Punjab",
    "andhra pradesh": "Andhra Pradesh",
    "arunachal pradesh": "Arunachal Pradesh",
    "asansol": "West Bengal",
    "assam": "Assam",
    "aurangabad": "Maharashtra",
    "ayodhya": "Uttar Pradesh",
    "bagdogra": "West Bengal",
    "banaras": "Uttar Pradesh",
    "bangalore": "Karnataka",
    "belagavi": "Karnataka",
    "benares": "Uttar Pradesh",
    "bengaluru": "Karnataka",
    "bhagalpur": "Bihar",
    "bhavnagar": "Gujarat",
    "bhopal": "Madhya Pradesh",
    "bhubaneswar": "Odisha",
    "bihar": "Bihar",
    "bilaspur": "Chhattisgarh",
    "calcutta": "West Bengal",
    "calicut": "Kerala",
    "chandigarh": "Chandigarh",
    "chennai": "Tamil Nadu",
    "chhatrapati sambhaji nagar": "Maharashtra",
    "chhattisgarh": "Chhattisgarh",
    "cochin": "Kerala",
    "coimbatore": "Tamil Nadu",
    "cuttack": "Odisha",
    "darjeeling": "West Bengal",
    "dehradun": "Uttarakhand",
    "delhi": "Delhi",
    "delhi ncr": "Delhi",
    "dhanbad": "Jharkhand",
    "dharamshala": "Himachal Pradesh",
    "durgapur": "West Bengal",
    "faridabad": "Haryana",
    "gandhinagar": "Gujarat",
    "gangtok": "Sikkim",
    "gaya": "Bihar",
    "ghaziabad": "Uttar Pradesh",
    "goa": "Goa",
    "greater noida": "Uttar Pradesh",
    "gujarat": "Gujarat",
    "guntur": "Andhra Pradesh",
    "gurgaon": "Haryana",
    "gurugram": "Haryana",
    "guwahati": "Assam",
    "gwalior": "Madhya Pradesh",
    "haldwani": "Uttarakhand",
    "haridwar": "Uttarakhand",
    "haryana": "Haryana",
    "himachal pradesh": "Himachal Pradesh",
    "hubli": "Karnataka",
    "hyderabad": "Telangana",
    "indore": "Madhya Pradesh",
    "jabalpur": "Madhya Pradesh",
    "jaipur": "Rajasthan",
    "jalandhar": "Punjab",
    "jammu": "Jammu & Kashmir",
    "jammu & kashmir": "Jammu & Kashmir",
    "jamnagar": "Gujarat",
    "jamshedpur": "Jharkhand",
    "jharkhand": "Jharkhand",
    "jodhpur": "Rajasthan",
    "jolly grant": "Uttarakhand",
    "kanpur": "Uttar Pradesh",
    "karnataka": "Karnataka",
    "kashipur": "Uttarakhand",
    "kathgodam": "Uttarakhand",
    "kerala": "Kerala",
    "kochi": "Kerala",
    "kodaikanal": "Tamil Nadu",
    "kolhapur": "Maharashtra",
    "kolkata": "West Bengal",
    "kollam": "Kerala",
    "kozhikode": "Kerala",
    "kullu": "Himachal Pradesh",
    "ladakh": "Ladakh",
    "lonavala": "Maharashtra",
    "lucknow": "Uttar Pradesh",
    "ludhiana": "Punjab",
    "madhya pradesh": "Madhya Pradesh",
    "madras": "Tamil Nadu",
    "madurai": "Tamil Nadu",
    "mahabaleshwar": "Maharashtra",
    "maharashtra": "Maharashtra",
    "manali": "Himachal Pradesh",
    "mangalore": "Karnataka",
    "mangaluru": "Karnataka",
    "manipur": "Manipur",
    "mathura": "Uttar Pradesh",
    "meghalaya": "Meghalaya",
    "mizoram": "Mizoram",
    "mohali": "Punjab",
    "mumbai": "Maharashtra",
    "mussoorie": "Uttarakhand",
    "muzaffarpur": "Bihar",
    "mysore": "Karnataka",
    "mysuru": "Karnataka",
    "nagaland": "Nagaland",
    "nagpur": "Maharashtra",
    "nainital": "Uttarakhand",
    "nashik": "Maharashtra",
    "navi mumbai": "Maharashtra",
    "ncr": "Delhi",
    "new delhi": "Delhi",
    "noida": "Uttar Pradesh",
    "odisha": "Odisha",
    "ooty": "Tamil Nadu",
    "panchkula": "Haryana",
    "pantnagar": "Uttarakhand",
    "patna": "Bihar",
    "pondicherry": "Puducherry",
    "prayagraj": "Uttar Pradesh",
    "puducherry": "Puducherry",
    "pune": "Maharashtra",
    "punjab": "Punjab",
    "puri": "Odisha",
    "raipur": "Chhattisgarh",
    "rajasthan": "Rajasthan",
    "rajkot": "Gujarat",
    "ranchi": "Jharkhand",
    "ranikhet": "Uttarakhand",
    "rewa": "Madhya Pradesh",
    "rishikesh": "Uttarakhand",
    "rohtak": "Haryana",
    "roorkee": "Uttarakhand",
    "rudrapur": "Uttarakhand",
    "salem": "Tamil Nadu",
    "secunderabad": "Telangana",
    "shillong": "Meghalaya",
    "shimla": "Himachal Pradesh",
    "shirdi": "Maharashtra",
    "sikkim": "Sikkim",
    "siliguri": "West Bengal",
    "solapur": "Maharashtra",
    "srinagar": "Jammu & Kashmir",
    "surat": "Gujarat",
    "tamil nadu": "Tamil Nadu",
    "telangana": "Telangana",
    "thane": "Maharashtra",
    "thiruvananthapuram": "Kerala",
    "thrissur": "Kerala",
    "tiruchirappalli": "Tamil Nadu",
    "tirupati": "Andhra Pradesh",
    "tripura": "Tripura",
    "trivandrum": "Kerala",
    "udaipur": "Rajasthan",
    "ujjain": "Madhya Pradesh",
    "uttar pradesh": "Uttar Pradesh",
    "uttarakhand": "Uttarakhand",
    "vadodara": "Gujarat",
    "vapi": "Gujarat",
    "varanasi": "Uttar Pradesh",
    "vijayawada": "Andhra Pradesh",
    "visakhapatnam": "Andhra Pradesh",
    "vizag": "Andhra Pradesh",
    "warangal": "Telangana",
    "west bengal": "West Bengal"
};

// Longest names first, matched on whole words, so "Navi Mumbai" wins over "Mumbai" and "Rewari" is not read as "Rewa"
const PLACE_PATTERNS = Object.keys(PLACE_STATE_MAP)
    .sort((a, b) => b.length - a.length)
    .map((place) => [new RegExp(`(^|[^a-z])${place.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}([^a-z]|$)`), PLACE_STATE_MAP[place]]);

// Resolve an Indian state name from a free-text city/address string.
// Returns null when the state cannot be confidently resolved.
export const resolveStateFromLocation = (text = "") => {
    if (!text) return null;
    const clean = String(text).toLowerCase();
    for (const [pattern, state] of PLACE_PATTERNS) {
        if (pattern.test(clean)) return state;
    }
    return null;
};

// True when the service is rendered in GoRido's home state (CGST + SGST); otherwise IGST applies
export const isHomeStateLocation = (...texts) =>
    texts.some((t) => resolveStateFromLocation(t) === HOME_STATE);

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

    // Anything not resolved to Uttarakhand is billed as inter-state (IGST): almost every GoRido
    // city is outside the home state, so that is the correct default.
    const isInterState = !serviceState || serviceState.trim().toLowerCase() !== HOME_STATE.toLowerCase();

    if (isInterState) {
        return { taxableAmount, cgst: 0, sgst: 0, igst: totalTax, isInterState: true, resolvedState: serviceState };
    }
    const cgst = Math.round((totalTax / 2) * 100) / 100;
    const sgst = Math.round((totalTax - cgst) * 100) / 100;
    return { taxableAmount, cgst, sgst, igst: 0, isInterState: false, resolvedState: serviceState };
};
