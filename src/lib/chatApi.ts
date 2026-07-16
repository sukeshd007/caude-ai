import { httpsCallable } from "firebase/functions";
import { functions } from "./firebase";

export interface ChatMessage {
  role: "user" | "assistant";
  content: string;
}

const sendMessageFn = httpsCallable<{ messages: ChatMessage[] }, { reply: string }>(
  functions,
  "sendMessage"
);

/**
 * Sends the running message history to the backend and returns Apex 1.0's
 * reply. The backend is the only place that knows which model actually
 * powers Apex 1.0 — this function and everything downstream of it never
 * sees that detail.
 */
export async function sendChatMessage(messages: ChatMessage[]): Promise<string> {
  const result = await sendMessageFn({ messages });
  return result.data.reply;
}
