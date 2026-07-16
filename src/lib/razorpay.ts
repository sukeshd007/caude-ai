import { httpsCallable } from "firebase/functions";
import { functions } from "./firebase";

export type PlanId = "plus" | "studio_5x" | "studio_20x";

interface CreateOrderResponse {
  orderId: string;
  amount: number;
  currency: string;
  keyId: string;
}

const createOrderFn = httpsCallable<{ planId: PlanId }, CreateOrderResponse>(
  functions,
  "createRazorpayOrder"
);
const verifyPaymentFn = httpsCallable<
  { orderId: string; paymentId: string; signature: string; planId: PlanId },
  { ok: boolean }
>(functions, "verifyRazorpayPayment");

function loadRazorpayScript(): Promise<void> {
  return new Promise((resolve, reject) => {
    if ((window as any).Razorpay) {
      resolve();
      return;
    }
    const script = document.createElement("script");
    script.src = "https://checkout.razorpay.com/v1/checkout.js";
    script.onload = () => resolve();
    script.onerror = () => reject(new Error("Couldn't load the payment widget. Check your connection and try again."));
    document.body.appendChild(script);
  });
}

export async function startCheckout(params: {
  planId: PlanId;
  name: string;
  email?: string | null;
  onSuccess: () => void;
  onError: (message: string) => void;
}) {
  const { planId, name, email, onSuccess, onError } = params;
  try {
    await loadRazorpayScript();
    const order = await createOrderFn({ planId });

    const razorpay = new (window as any).Razorpay({
      key: order.data.keyId,
      amount: order.data.amount,
      currency: order.data.currency,
      order_id: order.data.orderId,
      name,
      prefill: email ? { email } : undefined,
      theme: { color: "#000000" },
      handler: async (response: any) => {
        try {
          await verifyPaymentFn({
            orderId: response.razorpay_order_id,
            paymentId: response.razorpay_payment_id,
            signature: response.razorpay_signature,
            planId,
          });
          onSuccess();
        } catch (err: any) {
          onError(err?.message ?? "We couldn't confirm that payment. Contact support if you were charged.");
        }
      },
      modal: {
        ondismiss: () => {
          // User closed the checkout without paying — nothing to do.
        },
      },
    });

    razorpay.open();
  } catch (err: any) {
    onError(err?.message ?? "Something went wrong starting checkout.");
  }
}
