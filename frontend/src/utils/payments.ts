import { apiRequest } from '@/utils/auth';
import type { ListingPlanCode } from '@/components/PropertyListingWizard';

declare global {
  interface Window {
    Razorpay?: new (options: {
      key: string; amount: number; currency: string; name: string; description: string; order_id: string;
      handler: (response: { razorpay_order_id: string; razorpay_payment_id: string; razorpay_signature: string }) => void;
      ondismiss?: () => void;
    }) => { open: () => void; on: (event: string, callback: () => void) => void };
  }
}

function loadRazorpay(): Promise<void> {
  if (window.Razorpay) return Promise.resolve();
  return new Promise((resolve, reject) => {
    const script = document.createElement('script');
    script.src = 'https://checkout.razorpay.com/v1/checkout.js';
    script.onload = () => resolve();
    script.onerror = () => reject(new Error('Unable to load Razorpay Checkout.'));
    document.body.appendChild(script);
  });
}

export async function payForListing(planCode: ListingPlanCode): Promise<void> {
  const order = await apiRequest<{ order_id: string; key_id: string; amount_paise: number }>('/api/payments/orders', { method: 'POST', body: JSON.stringify({ plan_code: planCode }) });
  await loadRazorpay();
  await new Promise<void>((resolve, reject) => {
    if (!window.Razorpay) { reject(new Error('Razorpay Checkout is unavailable.')); return; }
    let settled = false;
    const finish = (callback: () => void) => { if (!settled) { settled = true; callback(); } };
    const checkout = new window.Razorpay({
      key: order.key_id, amount: order.amount_paise, currency: 'INR', name: 'PropHub',
      description: 'Property listing plan', order_id: order.order_id,
      ondismiss: () => finish(() => reject(new Error('Payment was cancelled. No listing was created.'))),
      handler: (response) => { apiRequest('/api/payments/verify', { method: 'POST', body: JSON.stringify(response) }).then(() => finish(resolve)).catch((error) => finish(() => reject(error))); },
    });
    checkout.on('payment.failed', () => finish(() => reject(new Error('Payment failed or was cancelled. No listing was created.'))));
    checkout.open();
  });
}
