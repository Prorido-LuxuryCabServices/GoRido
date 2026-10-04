// A CRM estimate link is valid for a fixed window after it is sent. The countdown on the
// customer's estimate page counts down to this same moment, so the deadline is real.
export const ESTIMATE_VALID_HOURS = 24;

export const estimateExpiry = (sentAt) => {
    if (!sentAt) return null;
    return new Date(new Date(sentAt).getTime() + ESTIMATE_VALID_HOURS * 60 * 60 * 1000);
};

export const isEstimateExpired = (enquiry, now = new Date()) => {
    const status = enquiry?.estimateStatus || enquiry?.estimate?.status;
    if (status === "paid") return false;
    const expiry = estimateExpiry(enquiry?.estimateSentAt || enquiry?.estimate?.sentAt);
    return Boolean(expiry && expiry.getTime() < now.getTime());
};
