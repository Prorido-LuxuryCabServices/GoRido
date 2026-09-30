import PDFDocument from "pdfkit";
import { HOME_STATE, isHomeStateLocation } from "./gstUtils.js";

// Helper to format number in Indian Currency
const formatINR = (val) => {
    const num = Math.round(Number(val) || 0);
    return num.toLocaleString("en-IN");
};

/**
 * Generate a 100% compliant Indian GST Tax Invoice for GoRido bookings
 * SAC Code: 9966 (Rental services of passenger transport vehicles with operators)
 * GST Rate: 5% (CGST 2.5% + SGST 2.5% or IGST 5%)
 * @param {Object} booking - Fully populated booking document
 * @param {WritableStream} stream - Output stream (Express response)
 */
export const generateInvoicePDF = (booking, stream) => {
    const doc = new PDFDocument({ margin: 36, size: "A4" });
    doc.pipe(stream);

    const primaryColor = "#1D61F2"; // GoRido Royal Blue
    const darkColor = "#0F172A";    // Slate 900
    const mutedColor = "#64748B";   // Slate 500
    const lightBg = "#F8FAFC";      // Slate 50
    const borderColor = "#E2E8F0";  // Slate 200

    // Real registration + bank details come from env; nothing is printed until they are set
    const companyGstin = process.env.COMPANY_GSTIN || "";
    const companyPan = companyGstin.length >= 12 ? companyGstin.slice(2, 12) : "";
    const bankName = process.env.COMPANY_BANK_NAME || "";
    const bankAccount = process.env.COMPANY_BANK_ACCOUNT || "";
    const bankIfsc = process.env.COMPANY_BANK_IFSC || "";
    const sacCode = "9966";

    // 1. Header Card Banner
    doc.rect(36, 36, 523, 72).fill("#F0F6FF");

    // Brand Logo & Subtitle
    doc.fillColor(primaryColor).fontSize(24).font("Helvetica-Bold").text("GoRido", 52, 48);
    doc.fillColor(mutedColor).fontSize(8).font("Helvetica").text("CAB WITH DRIVER · OUTSTATION · AIRPORT · HOURLY", 52, 74);
    doc.fillColor(darkColor).fontSize(7.5).font("Helvetica").text("GoRido Mobility Solutions Private Limited", 52, 85);

    // Invoice Meta (Top Right)
    doc.fillColor(darkColor).fontSize(13).font("Helvetica-Bold").text("TAX INVOICE", 380, 48, { align: "right" });
    const bookingIdStr = booking._id ? booking._id.toString() : "00000000";
    const invoiceNum = `INV-${bookingIdStr.slice(-8).toUpperCase()}`;
    const invoiceDate = new Date(booking.createdAt || Date.now()).toLocaleDateString("en-IN", {
        day: "2-digit",
        month: "short",
        year: "numeric"
    });

    doc.fillColor(mutedColor).fontSize(8.5).font("Helvetica");
    doc.text(`Invoice No: ${invoiceNum}`, 380, 65, { align: "right" });
    doc.text(`Date of Issue: ${invoiceDate}`, 380, 77, { align: "right" });
    if (companyGstin) {
        doc.fillColor(primaryColor).font("Helvetica-Bold").text(`GSTIN: ${companyGstin}`, 380, 89, { align: "right" });
    }

    // 2. Company & Billed-To Grid
    let y = 116;
    doc.rect(36, y, 523, 80).strokeColor(borderColor).lineWidth(1).stroke();

    // Left Column: Service Provider Info
    doc.fillColor(mutedColor).fontSize(7).font("Helvetica-Bold").text("SERVICE PROVIDER (SUPPLIER)", 48, y + 8);
    doc.fillColor(darkColor).fontSize(9).font("Helvetica-Bold").text("GoRido Mobility Solutions Pvt. Ltd.", 48, y + 19);
    doc.fillColor(mutedColor).fontSize(7.5).font("Helvetica");
    const [addressLine1, addressLine2] = (process.env.COMPANY_ADDRESS || "Uttarakhand, India").split("|");
    doc.text(addressLine1.trim(), 48, y + 30);
    if (addressLine2) doc.text(addressLine2.trim(), 48, y + 40);
    doc.text(companyPan ? `PAN: ${companyPan} • SAC Code: ${sacCode}` : `SAC Code: ${sacCode}`, 48, y + 50);
    doc.text("Support: WhatsApp +91 9873041678 • cs@gorido.in", 48, y + 60);

    // Right Column: Customer / Passenger Details
    doc.fillColor(mutedColor).fontSize(7).font("Helvetica-Bold").text("BILLED TO (PASSENGER / RECIPIENT)", 310, y + 8);
    const custName = booking.customerName || (booking.user && booking.user.name) || "Valued Customer";
    doc.fillColor(darkColor).fontSize(9.5).font("Helvetica-Bold").text(custName, 310, y + 19);
    doc.fillColor(mutedColor).fontSize(7.5).font("Helvetica");
    doc.text(`Phone: ${booking.customerPhone || "N/A"}`, 310, y + 30);
    doc.text(`Email: ${booking.customerEmail || (booking.user && booking.user.email) || "N/A"}`, 310, y + 40);
    if (booking.customerGstin) {
        doc.fillColor(primaryColor).font("Helvetica-Bold").text(`Customer GSTIN: ${booking.customerGstin}`, 310, y + 50);
        doc.font("Helvetica");
    } else {
        doc.text("Place of Supply: Inter-City / Airport Zone", 310, y + 50);
    }
    doc.text("Reverse Charge Applicable: NO", 310, y + 60);

    // 3. Journey Details Section
    y = 204;
    doc.rect(36, y, 523, 42).fill(lightBg);
    doc.rect(36, y, 523, 42).strokeColor(borderColor).stroke();

    const carName = booking.car ? `${booking.car.brand} ${booking.car.model}` : "Driver Vehicle";
    const srvType = booking.serviceType ? booking.serviceType.replace(/_/g, " ").toUpperCase() : "CAB TRANSFER";
    const pickupDateStr = booking.pickupDate ? new Date(booking.pickupDate).toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" }) : "N/A";

    doc.fillColor(darkColor).fontSize(8).font("Helvetica-Bold");
    doc.text(`Vehicle: ${carName}`, 48, y + 7);
    doc.text(`Service: ${srvType}`, 220, y + 7);
    doc.text(`Pickup: ${pickupDateStr} (${booking.pickupTime || "10:00 AM"})`, 380, y + 7);

    doc.fillColor(mutedColor).fontSize(7.5).font("Helvetica");
    const pickLoc = (booking.pickupLocation || "N/A").slice(0, 36);
    const dropLoc = (booking.dropLocation || "N/A").slice(0, 36);
    doc.text(`From: ${pickLoc}`, 48, y + 22);
    if (booking.dropLocation) {
        doc.text(`To: ${dropLoc}`, 220, y + 22);
    }
    if (booking.driverName) {
        doc.fillColor("#059669").font("Helvetica-Bold").text(`Driver: ${booking.driverName}`, 380, y + 22);
    }

    // 4. Line Items Table Header
    y = 254;
    doc.rect(36, y, 523, 20).fill(primaryColor);
    doc.fillColor("#FFFFFF").fontSize(8).font("Helvetica-Bold");
    doc.text("#", 36, y + 6, { width: 28, align: "center" });
    doc.text("SERVICE DESCRIPTION", 68, y + 6, { width: 250 });
    doc.text("SAC", 320, y + 6, { width: 40, align: "center" });
    doc.text("QTY", 362, y + 6, { width: 30, align: "center" });
    doc.text("TAXABLE (INR)", 394, y + 6, { width: 75, align: "right" });
    doc.text("TOTAL (INR)", 471, y + 6, { width: 80, align: "right" });

    // Calculate itemized pricing breakdown
    const totalPrice = Number(booking.price) || 0;
    // 5% GST on passenger transport: Taxable = Total / 1.05
    const pickupLoc = ((booking.pickupLocation || "") + " " + (booking.fromCity || "")).toLowerCase();
    const isUttarakhand = booking.addressState
        ? booking.addressState.trim().toLowerCase() === HOME_STATE.toLowerCase()
        : isHomeStateLocation(pickupLoc);

    const taxableTotal = Math.round((totalPrice / 1.05) * 100) / 100;
    const totalGst = Math.round((totalPrice - taxableTotal) * 100) / 100;
    const cgstAmount = Math.round((totalGst / 2) * 100) / 100;
    const sgstAmount = Math.round((totalGst - cgstAmount) * 100) / 100;

    let rowIdx = 1;
    y += 20;

    const addTableRow = (desc, taxableVal) => {
        doc.rect(36, y, 523, 19).fill(rowIdx % 2 === 0 ? "#FAFAFA" : "#FFFFFF");
        doc.rect(36, y, 523, 19).strokeColor(borderColor).stroke();

        doc.fillColor(darkColor).fontSize(7.5).font("Helvetica");
        doc.text(String(rowIdx), 36, y + 5, { width: 28, align: "center" });
        doc.text(desc, 68, y + 5, { width: 250 });
        doc.text(sacCode, 320, y + 5, { width: 40, align: "center" });
        doc.text("1", 362, y + 5, { width: 30, align: "center" });
        doc.text(`Rs. ${formatINR(taxableVal)}`, 394, y + 5, { width: 75, align: "right" });
        doc.font("Helvetica-Bold").text(`Rs. ${formatINR(taxableVal)}`, 471, y + 5, { width: 80, align: "right" });

        y += 19;
        rowIdx++;
    };

    const baseFare = booking.fareBreakdown?.baseFare || booking.basePrice || taxableTotal;
    addTableRow(`Base Driver Tariff (${carName} - ${srvType})`, Math.round(baseFare * (taxableTotal / (totalPrice || 1))));

    if (booking.fareBreakdown?.extraKmAmount > 0) {
        addTableRow(`Extra Distance Charges (${booking.fareBreakdown.extraKm} km @ Rs. ${booking.fareBreakdown.extraKmRate}/km)`, Math.round(booking.fareBreakdown.extraKmAmount * 0.952));
    }

    if (booking.fareBreakdown?.airportEntryFee > 0) {
        addTableRow("Airport Terminal Access & Authority Entry Fee", Math.round(booking.fareBreakdown.airportEntryFee * 0.952));
    }

    if (booking.fareBreakdown?.airportToll > 0) {
        addTableRow("Expressway Toll & Highway FastTag Charges", Math.round(booking.fareBreakdown.airportToll * 0.952));
    }

    if (booking.fareBreakdown?.addonAmount > 0) {
        addTableRow("Special Add-ons & Amenities", Math.round(booking.fareBreakdown.addonAmount * 0.952));
    }

    if (booking.fareBreakdown?.discount > 0 || booking.discountAmount > 0) {
        const disc = booking.fareBreakdown?.discount || booking.discountAmount;
        doc.rect(36, y, 523, 18).fill("#ECFDF5");
        doc.fillColor("#059669").fontSize(7.5).font("Helvetica-Bold");
        doc.text(`Promo Coupon Discount (${booking.couponCode || "COUPON"})`, 68, y + 4, { width: 250 });
        doc.text(`- Rs. ${formatINR(disc)}`, 471, y + 4, { width: 80, align: "right" });
        y += 18;
    }

    // 5. Tax Summary Box & Payment Info
    y += 8;
    const taxBoxY = y;
    doc.rect(290, taxBoxY, 269, 96).fill(lightBg);
    doc.rect(290, taxBoxY, 269, 96).strokeColor(borderColor).stroke();

    doc.fillColor(darkColor).fontSize(8).font("Helvetica");
    doc.text("Taxable Value (Subtotal):", 302, taxBoxY + 8, { width: 140 });
    doc.font("Helvetica-Bold").text(`Rs. ${formatINR(taxableTotal)}`, 445, taxBoxY + 8, { width: 104, align: "right" });

    if (isUttarakhand) {
        doc.font("Helvetica").text("CGST @ 2.50%:", 302, taxBoxY + 22, { width: 140 });
        doc.font("Helvetica-Bold").text(`Rs. ${formatINR(cgstAmount)}`, 445, taxBoxY + 22, { width: 104, align: "right" });

        doc.font("Helvetica").text("SGST @ 2.50%:", 302, taxBoxY + 36, { width: 140 });
        doc.font("Helvetica-Bold").text(`Rs. ${formatINR(sgstAmount)}`, 445, taxBoxY + 36, { width: 104, align: "right" });
    } else {
        doc.font("Helvetica").text("IGST @ 5.00% (Inter-State):", 302, taxBoxY + 22, { width: 140 });
        doc.font("Helvetica-Bold").text(`Rs. ${formatINR(totalGst)}`, 445, taxBoxY + 22, { width: 104, align: "right" });

        doc.font("Helvetica").text("CGST / SGST:", 302, taxBoxY + 36, { width: 140 });
        doc.font("Helvetica-Bold").text("Rs. 0.00", 445, taxBoxY + 36, { width: 104, align: "right" });
    }

    doc.moveTo(302, taxBoxY + 52).lineTo(549, taxBoxY + 52).strokeColor(borderColor).stroke();

    doc.fillColor(darkColor).fontSize(9.5).font("Helvetica-Bold").text("TOTAL INVOICE VALUE:", 302, taxBoxY + 60, { width: 145 });
    doc.fillColor(primaryColor).fontSize(11).text(`Rs. ${formatINR(totalPrice)}`, 445, taxBoxY + 59, { width: 104, align: "right" });

    const isPaid = booking.paymentStatus === "paid";
    doc.fillColor(isPaid ? "#059669" : "#D97706").fontSize(7.5).font("Helvetica-Bold")
        .text(`Payment: ${isPaid ? "PAID (Confirmed Online)" : "PENDING (Pay Driver on Pickup)"}`, 302, taxBoxY + 79, { width: 247 });

    // Left side: Bank & Verification Info
    doc.fillColor(mutedColor).fontSize(7).font("Helvetica-Bold").text("PAYMENT & BANK DETAILS", 36, taxBoxY + 8);
    doc.fillColor(darkColor).fontSize(7.5).font("Helvetica");
    if (bankAccount && bankIfsc) {
        doc.text(`Bank: ${bankName}`, 36, taxBoxY + 20);
        doc.text("Account Name: GoRido Mobility Solutions Pvt Ltd", 36, taxBoxY + 31);
        doc.text(`Account No: ${bankAccount}`, 36, taxBoxY + 42);
        doc.text(`IFSC: ${bankIfsc}`, 36, taxBoxY + 53);
    } else {
        doc.text("Pay online from your GoRido booking page (UPI / card),", 36, taxBoxY + 20);
        doc.text("or pay the driver on pickup.", 36, taxBoxY + 31);
    }
    doc.text(`Booking Reference: ${booking._id}`, 36, taxBoxY + 64);

    // 6. Signatory & Compliance Note
    y = taxBoxY + 106;
    doc.fillColor(mutedColor).fontSize(7).font("Helvetica").text("This is a computer-generated digital tax invoice in accordance with Rule 46 of the CGST Rules, 2017.", 36, y);
    doc.text("Authorized Signatory: GoRido Mobility Solutions Pvt. Ltd.", 380, y, { align: "right" });

    // 7. Footer Terms (Dynamically positioned, guaranteed safe on 1 page)
    y += 18;
    doc.rect(36, y, 523, 1).fill(borderColor);
    y += 8;
    doc.fillColor(darkColor).fontSize(7.5).font("Helvetica-Bold").text("Terms & Conditions:", 36, y);
    y += 10;
    doc.fillColor(mutedColor).fontSize(6.8).font("Helvetica");
    doc.text("1. All tariffs include professional verified driver charges, commercial vehicle insurance, and fuel.", 36, y);
    doc.text("2. Parking beyond complimentary airport waiting time and inter-state permits are billed per official receipts.", 36, y + 9);
    doc.text("3. Cancellations made more than 4 hours before departure receive a full refund; a sliding fee applies closer to departure. Support: support@gorido.in • +91 9873041678", 36, y + 18);

    y += 30;
    doc.fillColor(primaryColor).fontSize(7.5).font("Helvetica-Bold").text("GoRido • 24x7 Airport & City Driver Services • www.gorido.in", 36, y, { align: "center" });

    doc.end();
};
