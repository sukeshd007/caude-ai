import { collection, addDoc, serverTimestamp } from "firebase/firestore";
import { db } from "./firebase";

export async function recordFeedback(params: {
  uid: string;
  question: string;
  answer: string;
  feedback: "like" | "dislike";
}) {
  try {
    await addDoc(collection(db, "feedback"), {
      ...params,
      createdAt: serverTimestamp(),
    });
  } catch (err) {
    console.error("Failed to record feedback:", err);
  }
}
