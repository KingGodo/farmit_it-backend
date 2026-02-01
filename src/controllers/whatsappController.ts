import { Request, Response } from "express";
import axios from "axios";
import { handleIncomingMessage } from "../modules/webhook/handleIncomingMessage";
import {
  getWelcomeMessage,
  getNewUserPrompt,
  formatCropAnalysisMessage,
} from "../utils/messages";
import pool from "../db";

// -----------------------------
// Types
// -----------------------------
export interface CropAnalysis {
  crop?: string; // optional, you may detect the crop name later
  disease: string;
  confidence: number;
  treatment: {
    description: string;
    chemicals: string[];
    culturalPractices: string[];
    notes: string;
  };
}

export interface HandleResponse {
  reply: string;
  analysis?: CropAnalysis;
}

// -----------------------------
// Environment variables
// -----------------------------
const VERIFY_TOKEN = process.env.WHATSAPP_VERIFY_TOKEN!;
const WHATSAPP_TOKEN = process.env.WHATSAPP_TOKEN!;
const PHONE_NUMBER_ID = process.env.WHATSAPP_PHONE_NUMBER_ID!;

// -----------------------------
// ✅ Webhook verification
// -----------------------------
export const verifyWebhook = (req: Request, res: Response) => {
  const mode = req.query["hub.mode"];
  const token = req.query["hub.verify_token"];
  const challenge = req.query["hub.challenge"];

  if (mode === "subscribe" && token === VERIFY_TOKEN) {
    console.log("✅ Webhook verified");
    return res.status(200).send(challenge);
  }
  return res.sendStatus(403);
};

// -----------------------------
// 📩 Receive WhatsApp messages
// -----------------------------
export const receiveMessage = async (req: Request, res: Response) => {
  try {
    const entry = req.body.entry?.[0];
    const change = entry?.changes?.[0];
    const value = change?.value;
    const message = value?.messages?.[0];

    // Ignore status updates
    if (!message) return res.sendStatus(200);

    const from = message.from;
    const text = message.text?.body || "";

    console.log("📩 Incoming message:", JSON.stringify(message, null, 2));

    // -----------------------------
    // 🧠 FARMIT: Check if user exists
    // -----------------------------
    const client = await pool.connect();
    let isNewUser = false;

    try {
      const userQuery = await client.query(
        "SELECT * FROM farmers WHERE phone_number = $1",
        [from]
      );

      if (userQuery.rowCount === 0) {
        // New user
        isNewUser = true;

        // Insert basic user record
        await client.query(
          `INSERT INTO farmers (phone_number, created_at)
           VALUES ($1, NOW())`,
          [from]
        );
      }
    } finally {
      client.release();
    }

    // -----------------------------
    // 📝 Generate reply
    // -----------------------------
    let reply: string;

    if (isNewUser) {
      // Send welcome message + prompt for more info
      reply = getWelcomeMessage() + "\n\n" + getNewUserPrompt();
    } else {
      // Handle normal message with FARMIT logic
      const result: HandleResponse = await handleIncomingMessage({ ...message, from });

      // If crop analysis exists, flatten and format
      if (result.analysis) {
        const analysis = result.analysis;

        // Flatten for formatCropAnalysisMessage
        const formattedData = {
          crop: analysis.crop || "Unknown Crop",
          disease: analysis.disease,
          confidence: analysis.confidence,
          description: analysis.treatment.description,
          chemicals: analysis.treatment.chemicals.join(", "),
          culturalPractices: analysis.treatment.culturalPractices.join(", "),
          notes: analysis.treatment.notes,
        };

        reply = formatCropAnalysisMessage(formattedData);
      } else {
        reply = result.reply;
      }
    }

    // -----------------------------
    // 📤 Send reply to WhatsApp
    // -----------------------------
    await axios.post(
      `https://graph.facebook.com/v19.0/${PHONE_NUMBER_ID}/messages`,
      {
        messaging_product: "whatsapp",
        to: from,
        text: { body: reply },
      },
      {
        headers: {
          Authorization: `Bearer ${WHATSAPP_TOKEN}`,
          "Content-Type": "application/json",
        },
      }
    );

    console.log("✅ Reply sent to", from);
    res.sendStatus(200);
  } catch (error) {
    console.error("❌ Webhook error:", error);
    res.sendStatus(500);
  }
};
