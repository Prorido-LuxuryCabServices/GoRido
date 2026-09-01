import nodemailer from "nodemailer";

const getAdminEmail = () => process.env.ADMIN_EMAIL || process.env.SMTP_USER || "rshekhar418@gmail.com";

const getTransporter = () => {
    const smtpHost = process.env.SMTP_HOST || "smtp.gmail.com";
    const smtpPort = Number(process.env.SMTP_PORT) || 587;
    const smtpUser = process.env.SMTP_USER || process.env.EMAIL_USER;
    const smtpPass = process.env.SMTP_PASS || process.env.EMAIL_PASS;

    if (smtpUser && smtpPass) {
        return {
            transporter: nodemailer.createTransport({
                host: smtpHost,
                port: smtpPort,
                secure: smtpPort === 465,
                auth: {
                    user: smtpUser,
                    pass: smtpPass
                }
            }),
            fromEmail: smtpUser
        };
    }
    return null;
};

// 1. Owner / Partner Access Request Notification
export const sendOwnerAccessRequestEmail = async ({ name, email, phone, city, fleetSize, message }) => {
    try {
        const mailer = getTransporter();
        const adminEmail = getAdminEmail();
        const emailContent = `
            <!DOCTYPE html>
            <html>
            <head>
                <style>
                    body { font-family: 'Helvetica Neue', Arial, sans-serif; background-color: #f8fafc; color: #1e293b; margin: 0; padding: 20px; }
                    .card { background-color: #ffffff; max-width: 600px; margin: 0 auto; border-radius: 16px; border: 1px solid #e2e8f0; overflow: hidden; box-shadow: 0 4px 6px -1px rgba(0,0,0,0.05); }
                    .header { background-color: #2563eb; color: #ffffff; padding: 28px 24px; text-align: center; }
                    .header h1 { margin: 0; font-size: 22px; font-weight: 700; }
                    .content { padding: 28px 24px; }
                    .info-row { display: flex; justify-content: space-between; padding: 12px 0; border-bottom: 1px solid #f1f5f9; font-size: 14px; }
                    .info-label { color: #64748b; font-weight: 600; }
                    .info-val { color: #0f172a; font-weight: 700; text-align: right; }
                    .reason-box { background-color: #f8fafc; border: 1px solid #e2e8f0; border-radius: 12px; padding: 16px; margin-top: 18px; font-size: 14px; color: #334155; line-height: 1.6; }
                    .footer { padding: 18px 24px; background-color: #f1f5f9; text-align: center; font-size: 12px; color: #64748b; }
                </style>
            </head>
            <body>
                <div class="card">
                    <div class="header">
                        <h1>GoRido • New Partner Access Request</h1>
                    </div>
                    <div class="content">
                        <p style="font-size: 15px; margin-top: 0; color: #334155;">
                            Hello, a user has requested partner/owner access to the GoRido Admin Panel.
                        </p>
                        <div class="info-row"><span class="info-label">Requester Name:</span><span class="info-val">${name}</span></div>
                        <div class="info-row"><span class="info-label">Email Address:</span><span class="info-val">${email}</span></div>
                        <div class="info-row"><span class="info-label">Phone Number:</span><span class="info-val">${phone || 'Not provided'}</span></div>
                        <div class="info-row"><span class="info-label">Location / City:</span><span class="info-val">${city || 'Not provided'}</span></div>
                        <div class="info-row"><span class="info-label">Fleet Size:</span><span class="info-val">${fleetSize || '1-5 Vehicles'}</span></div>
                        ${message ? `<div style="margin-top: 16px;"><strong style="font-size: 13px; color: #475569; text-transform: uppercase;">Message:</strong><div class="reason-box">${message}</div></div>` : ''}
                    </div>
                    <div class="footer">Sent securely from GoRido Mobility Platform • Notification for ${adminEmail}</div>
                </div>
            </body>
            </html>
        `;

        if (mailer) {
            const info = await mailer.transporter.sendMail({
                from: `"GoRido Platform" <${mailer.fromEmail}>`,
                to: adminEmail,
                subject: `[GoRido] New Owner Access Request from ${name} (${email})`,
                html: emailContent
            });
            return { sent: true, messageId: info.messageId };
        } else {
            console.log(`[EMAIL SIMULATED] Owner access request for ${name} (${email}) to ${adminEmail}`);
            return { sent: true, simulated: true };
        }
    } catch (error) {
        console.error("Error sending owner access request email:", error.message);
        return { sent: false, error: error.message };
    }
};

// 2. Customer Booking Confirmation Email
export const sendBookingConfirmationEmail = async ({ booking, customerEmail }) => {
    try {
        const mailer = getTransporter();
        const targetEmail = customerEmail || booking.customerEmail;
        if (!targetEmail) return { sent: false, error: "No recipient email" };

        const serviceTitle = {
            airport_transfer: 'Airport Cab Transfer',
            outstation_oneway: 'Outstation One-Way Cab',
            outstation_roundtrip: 'Outstation Round-Trip Cab',
            local_hourly: 'Hourly City Rental',
            wedding: 'Luxury & Wedding Rental',
            corporate: 'Corporate Ride'
        }[booking.serviceType] || 'Car Rental';

        const pickupDateStr = booking.pickupDate ? new Date(booking.pickupDate).toLocaleDateString('en-IN', { weekday: 'short', year: 'numeric', month: 'short', day: 'numeric' }) : 'N/A';
        const carName = booking.car ? `${booking.car.brand || ''} ${booking.car.model || 'Prime Vehicle'}` : 'Prime Cab';
        const bookingShortId = booking._id.toString().slice(-6).toUpperCase();

        const emailContent = `
            <!DOCTYPE html>
            <html>
            <head>
                <style>
                    body { font-family: 'Helvetica Neue', Arial, sans-serif; background-color: #f8fafc; color: #1e293b; margin: 0; padding: 20px; }
                    .card { background-color: #ffffff; max-width: 600px; margin: 0 auto; border-radius: 16px; border: 1px solid #e2e8f0; overflow: hidden; box-shadow: 0 4px 6px -1px rgba(0,0,0,0.05); }
                    .header { background: linear-gradient(135deg, #2563eb, #1d4ed8); color: #ffffff; padding: 28px 24px; text-align: center; }
                    .header h1 { margin: 0; font-size: 24px; font-weight: 700; }
                    .badge { display: inline-block; background-color: rgba(255,255,255,0.2); padding: 4px 12px; border-radius: 20px; font-size: 12px; margin-top: 8px; font-weight: 600; }
                    .content { padding: 28px 24px; }
                    .greeting { font-size: 16px; color: #334155; margin-bottom: 20px; }
                    .route-box { background: #eff6ff; border: 1px solid #bfdbfe; border-radius: 12px; padding: 16px; margin: 18px 0; }
                    .route-title { font-size: 11px; font-weight: 700; color: #2563eb; text-transform: uppercase; letter-spacing: 0.5px; }
                    .route-path { font-size: 15px; font-weight: 700; color: #1e3a8a; margin-top: 4px; }
                    .info-grid { width: 100%; border-collapse: collapse; margin-top: 16px; }
                    .info-grid td { padding: 10px 0; border-bottom: 1px solid #f1f5f9; font-size: 13px; }
                    .info-label { color: #64748b; font-weight: 600; }
                    .info-val { color: #0f172a; font-weight: 700; text-align: right; }
                    .fare-box { background: #f8fafc; border: 1px solid #e2e8f0; border-radius: 12px; padding: 16px; margin-top: 20px; }
                    .fare-row { display: flex; justify-content: space-between; font-size: 16px; font-weight: 800; color: #2563eb; }
                    .action-btn { display: inline-block; background-color: #2563eb; color: #ffffff !important; text-decoration: none; padding: 12px 28px; border-radius: 10px; font-weight: 700; font-size: 14px; margin-top: 20px; text-align: center; }
                    .support-note { font-size: 12px; color: #64748b; margin-top: 20px; line-height: 1.5; }
                    .footer { padding: 18px 24px; background-color: #f1f5f9; text-align: center; font-size: 12px; color: #64748b; }
                </style>
            </head>
            <body>
                <div class="card">
                    <div class="header">
                        <h1>Booking Confirmed! 🎉</h1>
                        <div class="badge">Booking #${bookingShortId} • ${serviceTitle}</div>
                    </div>
                    <div class="content">
                        <div class="greeting">
                            Namaste <strong>${booking.customerName || 'Valued Guest'}</strong>,<br/>
                            Thank you for choosing GoRido! Your ride has been scheduled successfully.
                        </div>

                        <div class="route-box">
                            <div class="route-title">Trip Route</div>
                            <div class="route-path">📍 ${booking.pickupLocation} ${booking.dropLocation ? `➔ ${booking.dropLocation}` : ''}</div>
                        </div>

                        <table class="info-grid">
                            <tr>
                                <td class="info-label">Vehicle Category:</td>
                                <td class="info-val">${carName}</td>
                            </tr>
                            <tr>
                                <td class="info-label">Pickup Date & Time:</td>
                                <td class="info-val">${pickupDateStr} at ${booking.pickupTime || '10:00 AM'}</td>
                            </tr>
                            <tr>
                                <td class="info-label">Passengers:</td>
                                <td class="info-val">${booking.passengerCount || 1} Person(s)</td>
                            </tr>
                            <tr>
                                <td class="info-label">Payment Method:</td>
                                <td class="info-val">${booking.paymentMethod === 'razorpay' ? 'Paid Online' : 'Pay on Pickup (Cash / UPI to Driver)'}</td>
                            </tr>
                            <tr>
                                <td class="info-label">Payment Status:</td>
                                <td class="info-val" style="color: ${booking.paymentStatus === 'paid' ? '#16a34a' : '#d97706'};">${booking.paymentStatus === 'paid' ? 'PAID' : 'PAY ON PICKUP'}</td>
                            </tr>
                            <tr>
                                <td class="info-label">Total Amount:</td>
                                <td class="info-val" style="font-size: 16px; color: #2563eb;">₹${(booking.price || 0).toLocaleString('en-IN')}</td>
                            </tr>
                        </table>

                        <p class="support-note">
                            🚗 <strong>Driver Dispatch Notice:</strong> Your chauffeur details and vehicle registration number will be assigned and shared via SMS/Email before pickup.
                        </p>

                        <div style="text-align: center; margin-top: 10px;">
                            <a href="https://wa.me/919873041678?text=Hello%20GoRido!%20Inquiry%20regarding%20Booking%20%23${bookingShortId}" class="action-btn" style="background-color: #16a34a;">
                                💬 Chat with 24/7 WhatsApp Support
                            </a>
                        </div>
                    </div>
                    <div class="footer">
                        GoRido Mobility Services • Sahastradhara Road, Dehradun, Uttarakhand • +91 9873041678
                    </div>
                </div>
            </body>
            </html>
        `;

        if (mailer) {
            const info = await mailer.transporter.sendMail({
                from: `"GoRido Reservations" <${mailer.fromEmail}>`,
                to: targetEmail,
                subject: `Booking Confirmed #${bookingShortId} — ${serviceTitle} | GoRido`,
                html: emailContent
            });
            console.log(`Confirmation email sent to ${targetEmail}. ID: ${info.messageId}`);
            return { sent: true, messageId: info.messageId };
        } else {
            console.log(`[EMAIL SIMULATED] Booking confirmation sent to ${targetEmail} for #${bookingShortId}`);
            return { sent: true, simulated: true };
        }
    } catch (error) {
        console.error("Error sending booking confirmation email:", error.message);
        return { sent: false, error: error.message };
    }
};

// 3. Password Reset OTP Email
export const sendPasswordResetOtpEmail = async ({ email, otp, name }) => {
    try {
        const mailer = getTransporter();
        const emailContent = `
            <!DOCTYPE html>
            <html>
            <head>
                <style>
                    body { font-family: 'Helvetica Neue', Arial, sans-serif; background-color: #f8fafc; color: #1e293b; margin: 0; padding: 20px; }
                    .card { background-color: #ffffff; max-width: 540px; margin: 0 auto; border-radius: 16px; border: 1px solid #e2e8f0; overflow: hidden; box-shadow: 0 4px 6px -1px rgba(0,0,0,0.05); }
                    .header { background-color: #0f172a; color: #ffffff; padding: 24px; text-align: center; }
                    .header h1 { margin: 0; font-size: 20px; font-weight: 700; }
                    .content { padding: 28px 24px; text-align: center; }
                    .otp-box { background: #f1f5f9; border: 2px dashed #cbd5e1; border-radius: 12px; padding: 18px; font-size: 32px; font-weight: 800; letter-spacing: 6px; color: #2563eb; margin: 20px 0; display: inline-block; }
                    .note { font-size: 13px; color: #64748b; line-height: 1.5; margin-top: 16px; text-align: left; }
                    .footer { padding: 16px 24px; background-color: #f8fafc; text-align: center; font-size: 11px; color: #94a3b8; }
                </style>
            </head>
            <body>
                <div class="card">
                    <div class="header">
                        <h1>GoRido • Password Reset OTP</h1>
                    </div>
                    <div class="content">
                        <p style="font-size: 15px; color: #334155; margin-top: 0; text-align: left;">
                            Hello <strong>${name || 'User'}</strong>,<br/>
                            We received a request to reset your GoRido account password. Use the OTP code below to set a new password:
                        </p>

                        <div class="otp-box">${otp}</div>

                        <p class="note">
                            ⏳ This OTP is valid for <strong>10 minutes</strong>. If you did not request a password reset, please ignore this email or contact support.
                        </p>
                    </div>
                    <div class="footer">
                        Secure OTP dispatch by GoRido Car Rental • Do not share this code with anyone
                    </div>
                </div>
            </body>
            </html>
        `;

        if (mailer) {
            const info = await mailer.transporter.sendMail({
                from: `"GoRido Security" <${mailer.fromEmail}>`,
                to: email,
                subject: `Your GoRido Password Reset OTP: ${otp}`,
                html: emailContent
            });
            console.log(`Password reset OTP email sent to ${email}. ID: ${info.messageId}`);
            return { sent: true, messageId: info.messageId };
        } else {
            console.log(`[EMAIL SIMULATED] Password reset OTP for ${email}: ${otp}`);
            return { sent: true, simulated: true };
        }
    } catch (error) {
        console.error("Error sending password reset OTP email:", error.message);
        return { sent: false, error: error.message };
    }
};

// 4. Driver Assignment Notification Email to Customer
export const sendDriverAssignedEmail = async ({ booking, customerEmail }) => {
    try {
        const mailer = getTransporter();
        const targetEmail = customerEmail || booking.customerEmail;
        if (!targetEmail) return { sent: false, error: "No recipient email" };

        const bookingShortId = booking._id.toString().slice(-6).toUpperCase();
        const emailContent = `
            <!DOCTYPE html>
            <html>
            <head>
                <style>
                    body { font-family: 'Helvetica Neue', Arial, sans-serif; background-color: #f8fafc; color: #1e293b; margin: 0; padding: 20px; }
                    .card { background-color: #ffffff; max-width: 580px; margin: 0 auto; border-radius: 16px; border: 1px solid #e2e8f0; overflow: hidden; box-shadow: 0 4px 6px -1px rgba(0,0,0,0.05); }
                    .header { background: linear-gradient(135deg, #059669, #047857); color: #ffffff; padding: 26px 24px; text-align: center; }
                    .header h1 { margin: 0; font-size: 22px; font-weight: 700; }
                    .content { padding: 26px 24px; }
                    .driver-card { background: #f0fdf4; border: 1.5px solid #86efac; border-radius: 14px; padding: 18px; margin: 18px 0; }
                    .driver-name { font-size: 18px; font-weight: 800; color: #065f46; }
                    .driver-row { display: flex; justify-content: space-between; margin-top: 8px; font-size: 14px; }
                    .driver-label { color: #047857; font-weight: 600; }
                    .driver-val { color: #064e3b; font-weight: 700; }
                    .call-btn { display: inline-block; background-color: #059669; color: #ffffff !important; text-decoration: none; padding: 11px 24px; border-radius: 10px; font-weight: 700; font-size: 14px; margin-top: 14px; }
                    .footer { padding: 16px 24px; background-color: #f1f5f9; text-align: center; font-size: 12px; color: #64748b; }
                </style>
            </head>
            <body>
                <div class="card">
                    <div class="header">
                        <h1>Chauffeur & Cab Assigned! 🚖</h1>
                        <p style="margin: 6px 0 0 0; font-size: 13px; opacity: 0.9;">Booking #${bookingShortId}</p>
                    </div>
                    <div class="content">
                        <p style="font-size: 15px; color: #334155; margin-top: 0;">
                            Hello <strong>${booking.customerName || 'Guest'}</strong>, your verified chauffeur has been dispatched for your upcoming GoRido trip:
                        </p>

                        <div class="driver-card">
                            <div class="driver-name">👤 ${booking.driverName || 'Chauffeur Assigned'}</div>
                            <div class="driver-row">
                                <span class="driver-label">📞 Mobile Number:</span>
                                <span class="driver-val"><a href="tel:${booking.driverPhone}" style="color: #047857; text-decoration: underline;">${booking.driverPhone || 'Shared shortly'}</a></span>
                            </div>
                            <div class="driver-row">
                                <span class="driver-label">🚘 Vehicle Number Plate:</span>
                                <span class="driver-val">${booking.vehicleNumber || 'N/A'}</span>
                            </div>
                            ${booking.driverETA ? `<div class="driver-row"><span class="driver-label">⏱️ Expected Arrival:</span><span class="driver-val">${booking.driverETA}</span></div>` : ''}
                            
                            <div style="text-align: center; margin-top: 12px;">
                                <a href="tel:${booking.driverPhone}" class="call-btn">📞 Call Chauffeur Directly</a>
                            </div>
                        </div>

                        <div style="font-size: 13px; color: #64748b; line-height: 1.5;">
                            📍 <strong>Pickup:</strong> ${booking.pickupLocation}<br/>
                            📅 <strong>Date & Time:</strong> ${booking.pickupDate ? new Date(booking.pickupDate).toLocaleDateString('en-IN') : ''} (${booking.pickupTime || '10:00 AM'})
                        </div>
                    </div>
                    <div class="footer">
                        GoRido 24/7 Helpline: +91 9873041678 • Safe & Sanitized Cabs
                    </div>
                </div>
            </body>
            </html>
        `;

        if (mailer) {
            const info = await mailer.transporter.sendMail({
                from: `"GoRido Chauffeur Dispatch" <${mailer.fromEmail}>`,
                to: targetEmail,
                subject: `Chauffeur Assigned for Booking #${bookingShortId}: ${booking.driverName || 'Driver'} (${booking.vehicleNumber || ''})`,
                html: emailContent
            });
            console.log(`Driver assignment email sent to ${targetEmail}. ID: ${info.messageId}`);
            return { sent: true, messageId: info.messageId };
        } else {
            console.log(`[EMAIL SIMULATED] Driver assignment email sent to ${targetEmail} for #${bookingShortId}`);
            return { sent: true, simulated: true };
        }
    } catch (error) {
        console.error("Error sending driver assigned email:", error.message);
        return { sent: false, error: error.message };
    }
};

// 5. Customer Contact / Enquiry Notification Email to Admin
export const sendCustomerEnquiryNotificationEmail = async ({ firstName, lastName, email, phone, subject, message, serviceType }) => {
    try {
        const mailer = getTransporter();
        const adminEmail = getAdminEmail();
        const fullName = `${firstName || ''} ${lastName || ''}`.trim() || 'Prospective Customer';

        const emailContent = `
            <!DOCTYPE html>
            <html>
            <head>
                <style>
                    body { font-family: 'Helvetica Neue', Arial, sans-serif; background-color: #f8fafc; color: #1e293b; margin: 0; padding: 20px; }
                    .card { background-color: #ffffff; max-width: 600px; margin: 0 auto; border-radius: 16px; border: 1px solid #e2e8f0; overflow: hidden; box-shadow: 0 4px 6px -1px rgba(0,0,0,0.05); }
                    .header { background: linear-gradient(135deg, #0ea5e9, #0284c7); color: #ffffff; padding: 26px 24px; text-align: center; }
                    .header h1 { margin: 0; font-size: 22px; font-weight: 700; }
                    .content { padding: 28px 24px; }
                    .info-row { display: flex; justify-content: space-between; padding: 10px 0; border-bottom: 1px solid #f1f5f9; font-size: 14px; }
                    .info-label { color: #64748b; font-weight: 600; }
                    .info-val { color: #0f172a; font-weight: 700; text-align: right; }
                    .msg-box { background-color: #f8fafc; border: 1px solid #e2e8f0; border-radius: 12px; padding: 16px; margin-top: 16px; font-size: 14px; color: #334155; line-height: 1.6; }
                    .reply-btn { display: inline-block; background-color: #0284c7; color: #ffffff !important; text-decoration: none; padding: 11px 24px; border-radius: 10px; font-weight: 700; font-size: 14px; margin-top: 16px; }
                    .footer { padding: 16px 24px; background-color: #f1f5f9; text-align: center; font-size: 12px; color: #64748b; }
                </style>
            </head>
            <body>
                <div class="card">
                    <div class="header">
                        <h1>New Customer Enquiry 📩</h1>
                        <p style="margin: 6px 0 0 0; font-size: 13px; opacity: 0.95;">GoRido Contact & Support Portal</p>
                    </div>
                    <div class="content">
                        <p style="font-size: 15px; color: #334155; margin-top: 0;">
                            You have received a new customer enquiry on GoRido:
                        </p>

                        <div class="info-row"><span class="info-label">Customer Name:</span><span class="info-val">${fullName}</span></div>
                        <div class="info-row"><span class="info-label">Email:</span><span class="info-val"><a href="mailto:${email}" style="color: #0284c7;">${email}</a></span></div>
                        <div class="info-row"><span class="info-label">Phone:</span><span class="info-val">${phone ? `<a href="tel:${phone}" style="color: #0284c7;">${phone}</a>` : 'Not provided'}</span></div>
                        <div class="info-row"><span class="info-label">Service Type:</span><span class="info-val">${serviceType || 'General Enquiry'}</span></div>
                        <div class="info-row"><span class="info-label">Subject:</span><span class="info-val">${subject || 'N/A'}</span></div>

                        <div style="margin-top: 16px;">
                            <strong style="font-size: 12px; color: #475569; text-transform: uppercase;">Message Content:</strong>
                            <div class="msg-box">${message}</div>
                        </div>

                        <div style="text-align: center; margin-top: 12px;">
                            <a href="mailto:${email}?subject=Re:%20${encodeURIComponent(subject || 'Your GoRido Inquiry')}" class="reply-btn">
                                ✉️ Reply Directly to Customer
                            </a>
                        </div>
                    </div>
                    <div class="footer">
                        Notification sent to ${adminEmail} • GoRido Mobility Platform
                    </div>
                </div>
            </body>
            </html>
        `;

        if (mailer) {
            const info = await mailer.transporter.sendMail({
                from: `"GoRido Contact Desk" <${mailer.fromEmail}>`,
                to: adminEmail,
                replyTo: email,
                subject: `[New Enquiry] ${subject || 'Customer Inquiry'} from ${fullName}`,
                html: emailContent
            });
            console.log(`Enquiry alert sent to ${adminEmail}. ID: ${info.messageId}`);
            return { sent: true, messageId: info.messageId };
        } else {
            console.log(`[EMAIL SIMULATED] Enquiry alert to ${adminEmail} from ${email}`);
            return { sent: true, simulated: true };
        }
    } catch (error) {
        console.error("Error sending enquiry email:", error.message);
        return { sent: false, error: error.message };
    }
};
