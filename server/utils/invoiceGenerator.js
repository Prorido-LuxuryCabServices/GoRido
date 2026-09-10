import PDFDocument from "pdfkit";

/**
 * Generate a professional PDF invoice for a GoRido booking
 * @param {Object} booking - Fully populated booking document
 * @param {WritableStream} stream - Output stream (e.g. Express response)
 */
export const generateInvoicePDF = (booking, stream) => {
    const doc = new PDFDocument({ margin: 40, size: "A4" });
    doc.pipe(stream);

    const primaryColor = "#1D61F2";
    const darkColor = "#0F172A";
    const mutedColor = "#64748B";

    // Header Background Accent
    doc.rect(40, 40, 515, 65).fill("#F0F6FF");

    // Brand Logo & Title
    doc.fillColor(primaryColor).fontSize(22).font("Helvetica-Bold").text("GoRido", 55, 52);
    doc.fillColor(mutedColor).fontSize(9).font("Helvetica").text("PREMIUM CAB & CHAUFFEUR RENTAL", 55, 78);

    // Invoice Meta (Top Right)
    doc.fillColor(darkColor).fontSize(14).font("Helvetica-Bold").text("TAX INVOICE", 400, 52, { align: "right" });
    const invoiceNum = `INV-${booking._id.toString().slice(-8).toUpperCase()}`;
    const invoiceDate = new Date(booking.createdAt || Date.now()).toLocaleDateString("en-IN", {
        day: "numeric",
        month: "short",
        year: "numeric"
    });
    doc.fillColor(mutedColor).fontSize(9).font("Helvetica").text(`Invoice No: ${invoiceNum}`, 400, 72, { align: "right" });
    doc.text(`Date: ${invoiceDate}`, 400, 84, { align: "right" });

    // Customer & Booking Details Section
    let y = 125;
    doc.fillColor(darkColor).fontSize(11).font("Helvetica-Bold").text("BILLED TO:", 40, y);
    doc.text("TRIP INFORMATION:", 310, y);

    y += 16;
    doc.fillColor(darkColor).fontSize(10).font("Helvetica-Bold").text(booking.customerName || "Valued Customer", 40, y);
    const carName = booking.car ? `${booking.car.brand} ${booking.car.model}` : "Premium Vehicle";
    doc.text(`Vehicle: ${carName}`, 310, y);

    y += 14;
    doc.fillColor(mutedColor).fontSize(9).font("Helvetica").text(`Phone: ${booking.customerPhone || "N/A"}`, 40, y);
    const srvType = booking.serviceType ? booking.serviceType.replace(/_/g, " ").toUpperCase() : "CAB TRANSFER";
    doc.text(`Service: ${srvType}`, 310, y);

    y += 14;
    doc.text(`Email: ${booking.customerEmail || "N/A"}`, 40, y);
    const pickupDateStr = booking.pickupDate ? new Date(booking.pickupDate).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" }) : "N/A";
    doc.text(`Pickup Date: ${pickupDateStr} (${booking.pickupTime || "10:00 AM"})`, 310, y);

    y += 14;
    const pickupLoc = (booking.pickupLocation || "N/A").slice(0, 45);
    doc.text(`Pickup: ${pickupLoc}`, 40, y);
    const returnDateStr = booking.returnDate ? new Date(booking.returnDate).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" }) : "N/A";
    doc.text(`Return Date: ${returnDateStr}`, 310, y);

    if (booking.dropLocation) {
        y += 14;
        doc.text(`Drop: ${booking.dropLocation.slice(0, 45)}`, 40, y);
    }

    if (booking.driverName) {
        y += 14;
        doc.fillColor("#059669").text(`Chauffeur: ${booking.driverName} (${booking.vehicleNumber || "Assigned"})`, 310, y);
    }

    // Divider
    y += 24;
    doc.moveTo(40, y).lineTo(555, y).strokeColor("#E2E8F0").stroke();

    // Table Header
    y += 10;
    doc.rect(40, y, 515, 24).fill("#F8FAFC");
    doc.fillColor(darkColor).fontSize(9).font("Helvetica-Bold");
    doc.text("DESCRIPTION", 50, y + 7);
    doc.text("QTY / UNIT", 320, y + 7, { align: "center" });
    doc.text("AMOUNT (INR)", 450, y + 7, { align: "right" });

    // Table Rows
    y += 24;
    const addItemRow = (label, qty, amount) => {
        y += 12;
        doc.fillColor(darkColor).fontSize(9).font("Helvetica").text(label, 50, y);
        doc.fillColor(mutedColor).text(qty, 320, y, { align: "center" });
        doc.fillColor(darkColor).font("Helvetica-Bold").text(`Rs. ${amount.toLocaleString("en-IN")}`, 450, y, { align: "right" });
        doc.font("Helvetica");
    };

    const baseFare = booking.fareBreakdown?.baseFare || booking.basePrice || booking.price;
    addItemRow(`Base Fare (${carName} - ${srvType})`, "1 Package", Math.round(baseFare));

    if (booking.fareBreakdown?.extraKmAmount > 0) {
        addItemRow(`Extra Distance Charges (${booking.fareBreakdown.extraKm} km)`, `${booking.fareBreakdown.extraKm} km`, Math.round(booking.fareBreakdown.extraKmAmount));
    }

    if (booking.fareBreakdown?.airportEntryFee > 0 || booking.airportEntryFee > 0) {
        addItemRow("Airport Terminal Entry / Access Fee", "1 Entry", Math.round(booking.fareBreakdown?.airportEntryFee || booking.airportEntryFee || 150));
    }

    if (booking.fareBreakdown?.airportToll > 0 || booking.airportToll > 0) {
        addItemRow("Toll & Highway FastTag Charges", "Tolls", Math.round(booking.fareBreakdown?.airportToll || booking.airportToll || 170));
    }

    if (booking.fareBreakdown?.addonAmount > 0) {
        addItemRow("Special Add-ons (Pet / Flower Decoration)", "Add-on", Math.round(booking.fareBreakdown.addonAmount));
    }

    if (booking.fareBreakdown?.discount > 0 || booking.discountAmount > 0) {
        const disc = booking.fareBreakdown?.discount || booking.discountAmount;
        y += 12;
        doc.fillColor("#059669").fontSize(9).font("Helvetica").text(`Promo Discount (${booking.couponCode || "COUPON"})`, 50, y);
        doc.text("-", 320, y, { align: "center" });
        doc.font("Helvetica-Bold").text(`- Rs. ${Math.round(disc).toLocaleString("en-IN")}`, 450, y, { align: "right" });
        doc.font("Helvetica");
    }

    // Totals Section
    y += 24;
    doc.moveTo(40, y).lineTo(555, y).strokeColor("#E2E8F0").stroke();

    y += 12;
    doc.fillColor(darkColor).fontSize(12).font("Helvetica-Bold").text("TOTAL AMOUNT:", 300, y);
    doc.fillColor(primaryColor).fontSize(14).text(`Rs. ${Math.round(booking.price).toLocaleString("en-IN")}`, 450, y - 2, { align: "right" });

    y += 20;
    const isPaid = booking.paymentStatus === "paid";
    doc.fillColor(isPaid ? "#059669" : "#D97706").fontSize(9).font("Helvetica-Bold")
        .text(`Payment Status: ${isPaid ? "PAID (Razorpay Verified)" : "PENDING (Pay on Pickup)"}`, 300, y, { align: "right" });

    // Terms & Footer
    y = 670;
    doc.rect(40, y, 515, 1).fill("#E2E8F0");
    y += 15;
    doc.fillColor(darkColor).fontSize(9).font("Helvetica-Bold").text("Terms & Conditions:", 40, y);
    y += 12;
    doc.fillColor(mutedColor).fontSize(7.5).font("Helvetica").text("1. Fares include standard fuel, chauffeur allowance, and passenger vehicle insurance.", 40, y);
    y += 10;
    doc.text("2. State border permit taxes, parking fees, and state environmental levies are charged per actual receipts where applicable.", 40, y);
    y += 10;
    doc.text("3. Free cancellation is permitted up to 2 hours prior to scheduled airport / city pickup.", 40, y);

    y += 24;
    doc.fillColor(primaryColor).fontSize(8).font("Helvetica-Bold").text("GoRido Mobility Private Limited • 24/7 Support: +91 9873041678 • cs@gorido.in", 40, y, { align: "center" });

    doc.end();
};
