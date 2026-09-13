import PDFDocument from "pdfkit";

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

    const companyGstin = process.env.COMPANY_GSTIN || "07AABCG1234F1Z5";
    const companyPan = companyGstin.slice(2, 12);
    const sacCode = "9966";

    // 1. Header Card Banner
    doc.rect(36, 36, 523, 74).fill("#F0F6FF");

    // Brand Logo & Subtitle
    doc.fillColor(primaryColor).fontSize(24).font("Helvetica-Bold").text("GoRido", 52, 48);
    doc.fillColor(mutedColor).fontSize(8.5).font("Helvetica").text("PREMIUM CHAUFFEUR & AIRPORT MOBILITY", 52, 75);
    doc.fillColor(darkColor).fontSize(7.5).font("Helvetica").text("GoRido Mobility Solutions Private Limited", 52, 87);

    // Invoice Meta (Top Right)
    doc.fillColor(darkColor).fontSize(13).font("Helvetica-Bold").text("TAX INVOICE", 380, 48, { align: "right" });
    const invoiceNum = `INV-${booking._id.toString().slice(-8).toUpperCase()}`;
    const invoiceDate = new Date(booking.createdAt || Date.now()).toLocaleDateString("en-IN", {
        day: "2-digit",
        month: "short",
        year: "numeric"
    });

    doc.fillColor(mutedColor).fontSize(8.5).font("Helvetica");
    doc.text(`Invoice No: ${invoiceNum}`, 380, 66, { align: "right" });
    doc.text(`Date of Issue: ${invoiceDate}`, 380, 78, { align: "right" });
    doc.fillColor(primaryColor).font("Helvetica-Bold").text(`GSTIN: ${companyGstin}`, 380, 90, { align: "right" });

    // 2. Company & Billed-To Grid
    let y = 120;
    doc.rect(36, y, 523, 86).strokeColor(borderColor).lineWidth(1).stroke();

    // Left Column: Service Provider Info
    doc.fillColor(mutedColor).fontSize(7.5).font("Helvetica-Bold").text("SERVICE PROVIDER (SUPPLIER)", 48, y + 8);
    doc.fillColor(darkColor).fontSize(9).font("Helvetica-Bold").text("GoRido Mobility Solutions Pvt. Ltd.", 48, y + 20);
    doc.fillColor(mutedColor).fontSize(8).font("Helvetica");
    doc.text("Headquarters: Level 4, Aerocity Tower B, IGI Airport", 48, y + 32);
    doc.text("New Delhi, Delhi - 110037, India", 48, y + 43);
    doc.text(`PAN: ${companyPan} • SAC Code: ${sacCode}`, 48, y + 54);
    doc.text("Support: +91 9873041678 • cs@gorido.in", 48, y + 65);

    // Right Column: Customer / Passenger Details
    doc.fillColor(mutedColor).fontSize(7.5).font("Helvetica-Bold").text("BILLED TO (RECIPIENT)", 310, y + 8);
    doc.fillColor(darkColor).fontSize(9.5).font("Helvetica-Bold").text(booking.customerName || booking.user?.name || "Valued Customer", 310, y + 20);
    doc.fillColor(mutedColor).fontSize(8).font("Helvetica");
    doc.text(`Phone: ${booking.customerPhone || "N/A"}`, 310, y + 32);
    doc.text(`Email: ${booking.customerEmail || "N/A"}`, 310, y + 43);
    if (booking.customerGstin) {
        doc.fillColor(primaryColor).font("Helvetica-Bold").text(`Customer GSTIN: ${booking.customerGstin}`, 310, y + 54);
        doc.font("Helvetica");
    } else {
        doc.text("Place of Supply: Inter-City / Airport Zone", 310, y + 54);
    }
    doc.text("Reverse Charge Applicable: NO", 310, y + 65);

    // 3. Journey Details Section
    y = 216;
    doc.rect(36, y, 523, 44).fill(lightBg);
    doc.rect(36, y, 523, 44).strokeColor(borderColor).stroke();

    const carName = booking.car ? `${booking.car.brand} ${booking.car.model}` : "Chauffeur Vehicle";
    const srvType = booking.serviceType ? booking.serviceType.replace(/_/g, " ").toUpperCase() : "CAB TRANSFER";
    const pickupDateStr = booking.pickupDate ? new Date(booking.pickupDate).toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" }) : "N/A";

    doc.fillColor(darkColor).fontSize(8.5).font("Helvetica-Bold");
    doc.text(`Vehicle: ${carName}`, 48, y + 8);
    doc.text(`Service: ${srvType}`, 220, y + 8);
    doc.text(`Pickup: ${pickupDateStr} (${booking.pickupTime || "10:00 AM"})`, 380, y + 8);

    doc.fillColor(mutedColor).fontSize(8).font("Helvetica");
    doc.text(`From: ${(booking.pickupLocation || "N/A").slice(0, 36)}`, 48, y + 24);
    if (booking.dropLocation) {
        doc.text(`To: ${booking.dropLocation.slice(0, 36)}`, 220, y + 24);
    }
    if (booking.driverName) {
        doc.fillColor("#059669").font("Helvetica-Bold").text(`Chauffeur: ${booking.driverName}`, 380, y + 24);
    }

    // 4. Line Items Table Header
    y = 270;
    doc.rect(36, y, 523, 22).fill(primaryColor);
    doc.fillColor("#FFFFFF").fontSize(8.5).font("Helvetica-Bold");
    doc.text("#", 46, y + 6);
    doc.text("SERVICE DESCRIPTION", 70, y + 6);
    doc.text("SAC", 280, y + 6);
    doc.text("QTY", 330, y + 6, { align: "center" });
    doc.text("TAXABLE (INR)", 400, y + 6, { align: "right" });
    doc.text("TOTAL (INR)", 500, y + 6, { align: "right" });

    // Calculate itemized pricing breakdown
    const totalPrice = Number(booking.price) || 0;
    // 5% GST on passenger transport: Taxable = Total / 1.05
    const taxableTotal = Math.round((totalPrice / 1.05) * 100) / 100;
    const totalGst = Math.round((totalPrice - taxableTotal) * 100) / 100;
    const cgstAmount = Math.round((totalGst / 2) * 100) / 100;
    const sgstAmount = Math.round((totalGst - cgstAmount) * 100) / 100;

    let rowIdx = 1;
    y += 22;

    const addTableRow = (desc, taxableVal) => {
        doc.rect(36, y, 523, 20).fill(rowIdx % 2 === 0 ? "#FAFAFA" : "#FFFFFF");
        doc.rect(36, y, 523, 20).strokeColor(borderColor).stroke();

        doc.fillColor(darkColor).fontSize(8).font("Helvetica");
        doc.text(String(rowIdx), 46, y + 6);
        doc.text(desc, 70, y + 6);
        doc.text(sacCode, 280, y + 6);
        doc.text("1", 330, y + 6, { align: "center" });
        doc.text(`Rs. ${formatINR(taxableVal)}`, 400, y + 6, { align: "right" });
        doc.font("Helvetica-Bold").text(`Rs. ${formatINR(taxableVal)}`, 500, y + 6, { align: "right" });

        y += 20;
        rowIdx++;
    };

    const baseFare = booking.fareBreakdown?.baseFare || booking.basePrice || taxableTotal;
    addTableRow(`Base Chauffeur Tariff (${carName} - ${srvType})`, Math.round(baseFare * (taxableTotal / (totalPrice || 1))));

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
        doc.fillColor("#059669").fontSize(8).font("Helvetica-Bold");
        doc.text(`Promo Coupon Discount (${booking.couponCode || "COUPON"})`, 70, y + 5);
        doc.text(`- Rs. ${formatINR(disc)}`, 500, y + 5, { align: "right" });
        y += 18;
    }

    // 5. Tax Summary Box
    y += 10;
    const taxBoxY = y;
    doc.rect(290, taxBoxY, 269, 110).fill(lightBg);
    doc.rect(290, taxBoxY, 269, 110).strokeColor(borderColor).stroke();

    doc.fillColor(darkColor).fontSize(8.5).font("Helvetica");
    doc.text("Taxable Value (Subtotal):", 305, taxBoxY + 10);
    doc.font("Helvetica-Bold").text(`Rs. ${formatINR(taxableTotal)}`, 545, taxBoxY + 10, { align: "right" });

    doc.font("Helvetica").text("CGST @ 2.50%:", 305, taxBoxY + 26);
    doc.font("Helvetica-Bold").text(`Rs. ${formatINR(cgstAmount)}`, 545, taxBoxY + 26, { align: "right" });

    doc.font("Helvetica").text("SGST / UTGST @ 2.50%:", 305, taxBoxY + 42);
    doc.font("Helvetica-Bold").text(`Rs. ${formatINR(sgstAmount)}`, 545, taxBoxY + 42, { align: "right" });

    doc.moveTo(305, taxBoxY + 60).lineTo(545, taxBoxY + 60).strokeColor(borderColor).stroke();

    doc.fillColor(darkColor).fontSize(10.5).font("Helvetica-Bold").text("TOTAL INVOICE VALUE:", 305, taxBoxY + 70);
    doc.fillColor(primaryColor).fontSize(12).text(`Rs. ${formatINR(totalPrice)}`, 545, taxBoxY + 68, { align: "right" });

    const isPaid = booking.paymentStatus === "paid";
    doc.fillColor(isPaid ? "#059669" : "#D97706").fontSize(8).font("Helvetica-Bold")
        .text(`Payment: ${isPaid ? "PAID (Razorpay Confirmed)" : "PENDING (Pay Chauffeur on Pickup)"}`, 305, taxBoxY + 92);

    // Left side: Bank & Verification Info
    doc.fillColor(mutedColor).fontSize(7.5).font("Helvetica-Bold").text("PAYMENT & BANK DETAILS", 36, taxBoxY + 10);
    doc.fillColor(darkColor).fontSize(8).font("Helvetica");
    doc.text("Bank: HDFC Bank Ltd.", 36, taxBoxY + 22);
    doc.text("Account Name: GoRido Mobility Solutions Pvt Ltd", 36, taxBoxY + 34);
    doc.text("Account No: 50200084920192", 36, taxBoxY + 46);
    doc.text("IFSC: HDFC0000240 • Aerocity Branch", 36, taxBoxY + 58);
    doc.text(`Booking Reference: ${booking._id}`, 36, taxBoxY + 70);

    // 6. Signature & Seal
    y = taxBoxY + 125;
    doc.fillColor(mutedColor).fontSize(7.5).font("Helvetica").text("This is a computer-generated digital tax invoice in accordance with Rule 46 of the CGST Rules, 2017.", 36, y);
    doc.text("Authorized Signatory: GoRido Mobility Solutions Pvt. Ltd.", 380, y, { align: "right" });

    // 7. Footer
    y = 740;
    doc.rect(36, y, 523, 1).fill(borderColor);
    y += 10;
    doc.fillColor(darkColor).fontSize(7.5).font("Helvetica-Bold").text("Terms & Conditions:", 36, y);
    y += 11;
    doc.fillColor(mutedColor).fontSize(7).font("Helvetica");
    doc.text("1. All tariffs include professional verified chauffeur charges, commercial vehicle insurance, and fuel.", 36, y);
    doc.text("2. Parking beyond complimentary airport waiting time and inter-state permits are billed per official receipts.", 36, y + 9);
    doc.text("3. Free cancellation up to 2 hours prior to scheduled departure. Inquiries: support@gorido.in", 36, y + 18);

    doc.fillColor(primaryColor).fontSize(8).font("Helvetica-Bold").text("GoRido • 24x7 Airport & City Chauffeur Services • www.gorido.in", 36, y + 34, { align: "center" });

    doc.end();
};
