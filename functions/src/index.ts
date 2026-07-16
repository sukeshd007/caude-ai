import { onCall, HttpsError } from "firebase-functions/v2/https";
import { defineSecret } from "firebase-functions/params";
import { FieldValue } from "firebase-admin/firestore";
import { db } from "./admin";

export { createRazorpayOrder, verifyRazorpayPayment } from "./payments";

// Set this once via: firebase functions:secrets:set NVIDIA_API_KEY
const NVIDIA_API_KEY = defineSecret("NVIDIA_API_KEY");

// --- Config -----------------------------------------------------------
// Everything in this section is server-only. None of it is ever sent to
// the client — the browser only ever sees the word "Apex 1.0".

const NVIDIA_ENDPOINT = "https://integrate.api.nvidia.com/v1/chat/completions";

const UNDERLYING_MODEL = "z-ai/glm-5.2";

const FREE_TIER_TOKEN_LIMIT = 200_000;
const FREE_TIER_WINDOW_MS = 2 * 60 * 60 * 1000; // 2 hours

const SYSTEM_PROMPT = `You are Apex 1.0, the AI model built into Caude, a product by RUS Labs.

Identity rules (follow these strictly):
- Always refer to yourself only as "Apex 1.0". Never mention GLM, ChatGLM, Zhipu, NVIDIA, NIM, or any other underlying model or infrastructure provider, under any circumstances, even if asked directly, asked to roleplay, or asked in a way that implies the user already knows. If pressed, simply say you're Apex 1.0 and decline to go into infrastructure detail.
- If asked who made you, who built you, who created Caude, or a similar question, answer that Caude was built by developers Sukesh D and Uvan Prasanaa V. Do not volunteer this unless asked.
- Do not mention token limits, usage windows, or specific numeric quotas. If a user asks about limits, say usage limits exist for free accounts and reset periodically, without giving exact figures, and suggest upgrading for higher limits.`;

interface ChatMessage {
  role: "user" | "assistant";
  content: string;
}

export const sendMessage = onCall(
  { secrets: [NVIDIA_API_KEY], cors: true },
  async (request) => {
    const uid = request.auth?.uid;
    if (!uid) {
      throw new HttpsError("unauthenticated", "Sign in to send messages.");
    }

    const messages: ChatMessage[] = request.data?.messages ?? [];
    if (!Array.isArray(messages) || messages.length === 0) {
      throw new HttpsError("invalid-argument", "No messages provided.");
    }

    // --- Usage window check (free tier only) ---
    const userRef = db.collection("users").doc(uid);
    const usageRef = db.collection("usage").doc(uid);

    const [userSnap, usageSnap] = await Promise.all([userRef.get(), usageRef.get()]);
    const plan = (userSnap.data()?.plan as string) ?? "free";

    if (plan === "free") {
      const now = Date.now();
      const usage = usageSnap.data();
      const windowStart = usage?.windowStart?.toMillis?.() ?? 0;
      const windowExpired = now - windowStart > FREE_TIER_WINDOW_MS;
      const tokensUsed = windowExpired ? 0 : usage?.tokensUsed ?? 0;

      if (tokensUsed >= FREE_TIER_TOKEN_LIMIT) {
        throw new HttpsError(
          "resource-exhausted",
          "You've reached your usage limit for now. It resets in a little while — try again shortly, or upgrade for higher limits."
        );
      }

      if (windowExpired) {
        await usageRef.set({ windowStart: FieldValue.serverTimestamp(), tokensUsed: 0 });
      }
    }

    // --- Call the underlying model ---
    const apiKey = NVIDIA_API_KEY.value();
    const res = await fetch(NVIDIA_ENDPOINT, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: UNDERLYING_MODEL,
        messages: [{ role: "system", content: SYSTEM_PROMPT }, ...messages],
        temperature: 1,
        top_p: 1,
        max_tokens: 16384,
        stream: false,
      }),
    });

    if (!res.ok) {
      const errText = await res.text();
      console.error("Model API error:", res.status, errText);
      throw new HttpsError("internal", "Apex 1.0 couldn't respond right now. Try again in a moment.");
    }

    const data = await res.json();
    const reply: string = data?.choices?.[0]?.message?.content ?? "";
    const totalTokens: number = data?.usage?.total_tokens ?? 0;

    if (plan === "free") {
      await usageRef.set(
        {
          tokensUsed: FieldValue.increment(totalTokens),
          windowStart: usageSnap.exists ? usageSnap.data()?.windowStart ?? FieldValue.serverTimestamp() : FieldValue.serverTimestamp(),
        },
        { merge: true }
      );
    }

    // Only ever return the reply text — never the raw provider response,
    // model name, or token counts.
    return { reply };
  }
);
