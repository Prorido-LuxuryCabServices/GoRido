// Opens Razorpay checkout for an existing booking and verifies the payment on the server.
// Resolves to 'paid', 'failed', 'cancelled' or 'unavailable'. The amount always comes from the
// server's copy of the booking.

export const loadRazorpayScript = () =>
  new Promise((resolve) => {
    if (window.Razorpay) {
      resolve(true);
      return;
    }
    const script = document.createElement('script');
    script.src = 'https://checkout.razorpay.com/v1/checkout.js';
    script.onload = () => resolve(true);
    script.onerror = () => resolve(false);
    document.body.appendChild(script);
  });

export async function payBookingWithRazorpay({ axios, bookingId, customer = {}, onMessage = () => {} }) {
  const loaded = await loadRazorpayScript();
  if (!loaded) {
    onMessage('error', 'Payment window could not load. Check your internet and try again, or message us on WhatsApp.');
    return 'unavailable';
  }
  const { data: order } = await axios.post('/api/payment/create-order', { bookingId, gateway: 'razorpay', captureMode: 'manual_hold' });
  if (!order?.success) {
    onMessage('error', order?.message || 'Online payment is not available right now. Please try again shortly or message us on WhatsApp.');
    return 'unavailable';
  }

  return new Promise((resolve) => {
    let settled = false;
    const finish = (result) => {
      if (!settled) {
        settled = true;
        resolve(result);
      }
    };
    const rzp = new window.Razorpay({
      key: order.key,
      amount: order.amount,
      currency: order.currency || 'INR',
      name: 'GoRido',
      description: `Booking #${String(bookingId).slice(-6).toUpperCase()}`,
      order_id: order.orderId,
      prefill: { name: customer.name || '', email: customer.email || '', contact: customer.phone || '' },
      theme: { color: '#1D61F2' },
      handler: async (response) => {
        try {
          const { data } = await axios.post('/api/payment/verify', {
            bookingId,
            gateway: 'razorpay',
            razorpayOrderId: response.razorpay_order_id,
            razorpayPaymentId: response.razorpay_payment_id,
            razorpaySignature: response.razorpay_signature,
          });
          if (data.success) {
            onMessage('success', 'Payment successful. Your booking is confirmed.');
            finish('paid');
          } else {
            onMessage('error', 'We could not verify the payment. If money was deducted, message us on WhatsApp with your booking number.');
            finish('failed');
          }
        } catch {
          onMessage('error', 'We could not verify the payment. If money was deducted, message us on WhatsApp with your booking number.');
          finish('failed');
        }
      },
      modal: {
        ondismiss: () => {
          onMessage('info', 'Payment not completed. Your booking is saved and you can pay later from the booking page.');
          finish('cancelled');
        },
      },
    });
    // A declined card or failed UPI request: tell the customer straight away
    rzp.on('payment.failed', (res) => {
      onMessage('error', `Payment failed: ${res?.error?.description || 'please try again or use another method'}.`);
      finish('failed');
    });
    rzp.open();
  });
}
