import 'dotenv/config';
import nodemailer from 'nodemailer';

async function run() {
  const smtpUser = process.env.SMTP_USER;
  const smtpPass = process.env.SMTP_PASS;

  console.log('Using SMTP_USER:', smtpUser);
  console.log('Using SMTP_PASS:', smtpPass ? 'Present (length: ' + smtpPass.length + ')' : 'MISSING');

  const port = Number(process.env.SMTP_PORT) || 587;
  const isSecure = port === 465;

  const transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST || 'smtp.gmail.com',
    port: port,
    secure: isSecure,
    auth: {
      user: smtpUser,
      pass: smtpPass
    },
    connectionTimeout: 10000,
    greetingTimeout: 10000,
    socketTimeout: 15000,
    logger: true,
    debug: true
  });

  try {
    console.log('Verifying connection...');
    await transporter.verify();
    console.log('Connection verified successfully.');

    console.log('Sending email to rshekhar418@gmail.com...');
    const info = await transporter.sendMail({
      from: `"GoRido Support" <${smtpUser}>`,
      to: 'rshekhar418@gmail.com',
      subject: `GoRido Booking Confirmation DE7C2625 [TEST]`,
      text: 'Hello R Shekhar,\n\nThis is a test booking confirmation email for booking #DE7C2625.\nRoute: Delhi to Agra\nStatus: Confirmed / Partially Paid\nTotal: INR 9,862\nAdvance Paid: INR 1,972\nRemaining Balance: INR 7,890 (Cash to driver)\n\nWarm regards,\nGoRido Team',
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; padding: 20px; border: 1px solid #e2e8f0; border-radius: 12px;">
          <h2 style="color: #2563eb;">GoRido Booking Confirmed 🎉</h2>
          <p>Hello <strong>R Shekhar</strong>,</p>
          <p>Your booking <strong>#DE7C2625</strong> is confirmed.</p>
          <table style="width: 100%; border-collapse: collapse; margin: 15px 0;">
            <tr><td style="padding: 6px 0;"><strong>Route:</strong></td><td>Delhi to Agra (Round-trip)</td></tr>
            <tr><td style="padding: 6px 0;"><strong>Vehicle:</strong></td><td>Sedan (Swift Dzire)</td></tr>
            <tr><td style="padding: 6px 0;"><strong>Total Fare:</strong></td><td>₹9,862</td></tr>
            <tr><td style="padding: 6px 0;"><strong>Advance Paid:</strong></td><td style="color: #16a34a; font-weight: bold;">₹1,972 (20%)</td></tr>
            <tr><td style="padding: 6px 0;"><strong>Cash to Driver on Pickup:</strong></td><td style="color: #d97706; font-weight: bold;">₹7,890</td></tr>
          </table>
          <p style="color: #64748b; font-size: 13px;">If you see this in your Spam / Junk / Promotions tab, please click <strong>Report Not Spam</strong> so future trip notifications reach your primary inbox.</p>
        </div>
      `
    });

    console.log('\n--- EMAIL SENT ---');
    console.log('Message ID:', info.messageId);
    console.log('Accepted by Gmail:', info.accepted);
    console.log('Rejected by Gmail:', info.rejected);
    console.log('Server Response:', info.response);
  } catch (err) {
    console.error('\n--- FAILED TO SEND ---', err);
  }
}

run();
