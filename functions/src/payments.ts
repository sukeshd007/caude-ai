import { onCall, HttpsError } from "firebase-functions/v2/https";
import { defineSecret } from "firebase-functions/params";
import Razorpay from "razorpay";
import * as crypto from "crypto";
import { db } from "./admin";

// Set both via:
//   firebase functions:secrets:set RAZORPAY_KEY_ID
//   firebase functions:secrets:set RAZORPAY_KEY_SECRET
const RAZORPAY_KEY_ID = defineSecret("RAZORPAY_KEY_ID");
const RAZORPAY_KEY_SECRET = defineSecret("RAZORPAY_KEY_SECRET");

// Plan catalog lives server-side so the client can't submit an arbitrary
// amount — it only ever sends a plan id, and the price is looked up here.
const PLAN_CATALOG: Record<string, { amountPaise: number; label: string }> = {
  plus: { amountPaise: 199900, label: "Plus" },
  studio_5x: { amountPaise: 829900, label: "Studio (5x)" },
  studio_20x: { amountPaise: 1659900, label: "Studio (20x)" },
};

export const createRazorpayOrder = onCall(
  { secrets: [RAZORPAY_KEY_ID, RAZORPAY_KEY_SECRET] },
  async (request) => {
    const uid = request.auth?.uid;
    if (!uid) {
      throw new HttpsError("unauthenticated", "Sign in to upgrade.");
    }

    const planId: string = request.data?.planId;
    const plan = PLAN_CATALOG[planId];
    if (!plan) {
      throw new HttpsError("invalid-argument", "Unknown plan.");
    }

    const razorpay = new Razorpay({
      key_id: RAZORPAY_KEY_ID.value(),
      key_secret: RAZORPAY_KEY_SECRET.value(),
    });

    const order = await razorpay.orders.create({
      amount: plan.amountPaise,
      currency: "INR",
      receipt: `${uid}_${planId}_${Date.now()}`,
      notes: { uid, planId },
    });

    return {
      orderId: order.id,
      amount: order.amount,
      currency: order.currency,
      keyId: RAZORPAY_KEY_ID.value(),
    };
  }
);

export const verifyRazorpayPayment = onCall(
  { secrets: [RAZORPAY_KEY_SECRET] },
  async (request) => {
    const uid = request.auth?.uid;
    if (!uid) {
      throw new HttpsError("unauthenticated", "Sign in to upgrade.");
    }

    const { orderId, paymentId, signature, planId } = request.data ?? {};
    if (!orderId || !paymentId || !signature || !planId) {
      throw new HttpsError("invalid-argument", "Missing payment details.");
    }

    const expectedSignature = crypto
      .createHmac("sha256", RAZORPAY_KEY_SECRET.value())
      .update(`${orderId}|${paymentId}`)
      .digest("hex");

    if (expectedSignature !== signature) {
      throw new HttpsError("permission-denied", "Payment could not be verified.");
    }

    await db.collection("users").doc(uid).update({
      plan: "paid",
      planId,
      planUpdatedAt: new Date().toISOString(),
    });

    return { ok: true };
  }
);
