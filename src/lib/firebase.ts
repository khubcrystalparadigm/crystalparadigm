import { getApps, initializeApp, cert, getApp } from "firebase-admin/app";
import { getFirestore } from "firebase-admin/firestore";

const projectId = process.env.FIREBASE_PROJECT_ID;
const clientEmail = process.env.FIREBASE_CLIENT_EMAIL;
const privateKey = process.env.FIREBASE_PRIVATE_KEY;

let app;
if (getApps().length === 0) {
  if (!projectId || !clientEmail || !privateKey) {
    throw new Error("[FATAL] Missing Firebase credentials in environment variables.");
  }

  // Format private key correctly (replace escaped \n with actual newlines)
  const formattedPrivateKey = privateKey.replace(/\\n/g, "\n");

  app = initializeApp({
    credential: cert({
      projectId,
      clientEmail,
      privateKey: formattedPrivateKey,
    }),
  });
} else {
  app = getApp();
}

// Export the Firestore database instance
export const db = getFirestore(app);
