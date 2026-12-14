const { createHash } = require("node:crypto");
const { initializeApp } = require("firebase-admin/app");
const { FieldValue, getFirestore } = require("firebase-admin/firestore");
const { onRequest } = require("firebase-functions/v2/https");
const logger = require("firebase-functions/logger");

initializeApp();

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const ALLOWED_SOURCES = new Set(["footer", "blogs"]);
const db = getFirestore();

exports.subscribeNewsletter = onRequest(
  { region: "us-central1", maxInstances: 10 },
  async (req, res) => {
    res.set("Cache-Control", "no-store");

    if (req.method !== "POST") {
      res.set("Allow", "POST").status(405).json({ error: "Method Not Allowed" });
      return;
    }

    const body = req.body && typeof req.body === "object" ? req.body : {};
    if (body.website) {
      res.status(200).json({ success: true, alreadySubscribed: false });
      return;
    }

    const email =
      typeof body.email === "string" ? body.email.trim().toLowerCase() : "";
    const source = typeof body.source === "string" ? body.source : "";

    if (!email || email.length > 254 || !EMAIL_PATTERN.test(email)) {
      res.status(400).json({ error: "Please enter a valid email address." });
      return;
    }

    if (!ALLOWED_SOURCES.has(source)) {
      res.status(400).json({ error: "Invalid subscription source." });
      return;
    }

    const emailHash = createHash("sha256").update(email).digest("hex");
    const subscriberRef = db.collection("velnix_subscribers").doc(emailHash);

    try {
      const alreadySubscribed = await db.runTransaction(async (transaction) => {
        const existing = await transaction.get(subscriberRef);
        if (existing.exists) return true;

        transaction.create(subscriberRef, {
          email,
          status: "subscribed",
          source,
          subscribedAt: FieldValue.serverTimestamp(),
        });
        return false;
      });

      res.status(200).json({
        success: true,
        alreadySubscribed,
        message: alreadySubscribed
          ? "You are already subscribed."
          : "Subscribed successfully.",
      });
    } catch (error) {
      logger.error("Newsletter subscription failed.", error);
      res.status(500).json({
        error: "Could not subscribe right now. Please try again.",
      });
    }
  },
);
