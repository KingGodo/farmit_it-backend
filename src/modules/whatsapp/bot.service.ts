import {
  findFarmerByPhone,
  createFarmer,
  updateFarmer,
} from "../farmers/farmer.repository";

import { analyzeImage } from "../analysis/analysis.service";
import { askFarmAI } from "../ai/openai.service";
import { isGreeting, isHelpCommand } from "../../utils/messageClassifier";
import { BOT_STATES } from "./bot.states";

import axios from "axios";
import { ENV } from "../../config/env";

interface IncomingMessage {
  from?: string;
  text?: { body?: string };
  image?: { id?: string };
}

// ─────────────────────────────────────────────
// MESSAGES
// ─────────────────────────────────────────────
const MESSAGES = {
  welcome:
    "👋 Welcome to *FarmIT* 🌱\n\nYour intelligent farming assistant for Zimbabwe.\n\nPlease select your language:\n\n1️⃣ English\n2️⃣ Shona",

  shonaComingSoon:
    "🇿🇼 *Shona is coming soon!*\n\nWe are working on it. We will continue in *English* for now.",

  languageInvalid:
    "Please reply with *1* for English or *2* for Shona.",

  askFullName:
    "👤 Please enter your *full name* to get started:",

  askDistrict:
    "📍 Which *district* are you farming from?",

  askCrop:
    "🌽 What is your main *crop*?",

  registrationComplete: (name: string) =>
    `✅ *Registration complete!* Welcome, *${name}*! 🌱\n\nYou can now:\n📷 Send a crop image for disease detection\n❓ Ask any farming question\n🆘 Type *HELP* for options`,

  greeting: (name: string) =>
    `👋 Hello *${name}*!\n\n📷 Send a crop image for disease detection\n❓ Ask a farming question\n🆘 Type *HELP* for options`,

  helpMenu:
    "🌱 *FarmIT Help Menu*\n\n1️⃣ Send a crop image — disease detection\n2️⃣ Ask a farming question — get AI advice\n🆘 Type *HELP* — show this menu",
};

// ─────────────────────────────────────────────
// HELPERS
// ─────────────────────────────────────────────
const normalizePhone = (phone: string | undefined) => {
  if (!phone) return undefined;
  return phone
    .trim()
    .toLowerCase()
    .replace(/^whatsapp:/, "")
    .replace(/@c\.us$/, "");
};

// ─────────────────────────────────────────────
// MAIN HANDLER
// ─────────────────────────────────────────────
export const handleIncomingMessage = async (message: IncomingMessage) => {
  const phone = normalizePhone(message.from);
  if (!phone) {
    console.log("❌ Invalid message (missing phone)");
    return;
  }

  console.log("📲 Incoming from:", phone);

  let farmer = await findFarmerByPhone(phone);
  const rawText = message.text?.body?.trim() ?? "";

  // ── Brand new user ──────────────────────────
  if (!farmer) {
    farmer = await createFarmer(phone, BOT_STATES.LANGUAGE_SELECTION);
    return sendMessage(phone, MESSAGES.welcome);
  }

  const state = farmer.state ?? BOT_STATES.LANGUAGE_SELECTION;

  // ── STATE: LANGUAGE_SELECTION ───────────────
  if (state === BOT_STATES.LANGUAGE_SELECTION) {
    const normalized = rawText.toLowerCase();

    if (normalized === "1" || normalized === "english") {
      await updateFarmer(farmer.id, "language", "en");
      await updateFarmer(farmer.id, "state", BOT_STATES.REGISTER_NAME);
      return sendMessage(phone, MESSAGES.askFullName);
    }

    if (normalized === "2" || normalized === "shona") {
      await updateFarmer(farmer.id, "language", "en");
      await updateFarmer(farmer.id, "state", BOT_STATES.REGISTER_NAME);
      await sendMessage(phone, MESSAGES.shonaComingSoon);
      return sendMessage(phone, MESSAGES.askFullName);
    }

    // Any other input (greetings, random text) — re-show welcome
    return sendMessage(phone, MESSAGES.welcome);
  }

  // ── STATE: REGISTER_NAME ────────────────────
  if (state === BOT_STATES.REGISTER_NAME) {
    if (!rawText) return;

    await updateFarmer(farmer.id, "full_name", rawText);
    await updateFarmer(farmer.id, "state", BOT_STATES.REGISTER_DISTRICT);

    return sendMessage(phone, MESSAGES.askDistrict);
  }

  // ── STATE: REGISTER_DISTRICT ─────────────────
  if (state === BOT_STATES.REGISTER_DISTRICT) {
    if (!rawText) return;

    await updateFarmer(farmer.id, "district", rawText);
    await updateFarmer(farmer.id, "state", BOT_STATES.REGISTER_CROP);

    return sendMessage(phone, MESSAGES.askCrop);
  }

  // ── STATE: REGISTER_CROP ─────────────────────
  if (state === BOT_STATES.REGISTER_CROP) {
    if (!rawText) return;

    await updateFarmer(farmer.id, "main_crop", rawText);
    await updateFarmer(farmer.id, "state", BOT_STATES.READY);

    const name = farmer.full_name ?? rawText;
    return sendMessage(phone, MESSAGES.registrationComplete(name));
  }

  // ── STATE: READY — fully registered ──────────
  if (state === BOT_STATES.READY) {

    // Image analysis
    if (message.image?.id) {
      await sendMessage(phone, "📷 Image received. Analyzing your crop...");
      try {
        const result = await analyzeImage(farmer.id, message.image.id);
        const fm = result.farmerMessage;
        let reply: string;

        if (fm.status === "healthy") {
          const level = fm.confidence ? `\nConfidence: ${fm.confidence}` : "";
          reply =
            `✅ *Your crops look healthy!*${level}\n\n` +
            `💡 Tips:\n${fm.recommendation}\n\n${fm.advisory}`;
        } else {
          const level = fm.confidence ? `\nConfidence: ${fm.confidence}` : "";
          const organic = fm.organicTreatment
            ? `\n\n🌿 Organic option:\n${fm.organicTreatment}`
            : "";
          reply =
            `⚠️ *Disease Detected:* ${fm.disease}${level}\n\n` +
            `💊 Recommendation:\n${fm.recommendation}${organic}\n\n${fm.advisory}`;
        }
        return sendMessage(phone, reply);
      } catch (error) {
        console.error("Image Analysis Error:", error);
        return sendMessage(phone, "❌ Failed to analyze image. Please try again.");
      }
    }

    const text = rawText;
    if (!text) return;

    console.log("💬 Message:", text);

    if (isGreeting(text)) {
      return sendMessage(phone, MESSAGES.greeting(farmer.full_name ?? "Farmer"));
    }

    if (isHelpCommand(text)) {
      return sendMessage(phone, MESSAGES.helpMenu);
    }

    try {
      const aiReply = await askFarmAI(text);
      return sendMessage(phone, aiReply || "Please try again.");
    } catch {
      return sendMessage(
        phone,
        "🌱 Farming Tip:\nInspect crops regularly and maintain proper watering."
      );
    }
  }
};

// ─────────────────────────────────────────────
// SEND MESSAGE
// ─────────────────────────────────────────────
const sendMessage = async (phone: string, message: string) => {
  try {
    await axios.post(
      `https://graph.facebook.com/v19.0/${ENV.WHATSAPP.PHONE_NUMBER_ID}/messages`,
      {
        messaging_product: "whatsapp",
        to: phone,
        type: "text",
        text: { body: message },
      },
      {
        headers: {
          Authorization: `Bearer ${ENV.WHATSAPP.TOKEN}`,
          "Content-Type": "application/json",
        },
      }
    );
    console.log("✅ Message sent to", phone);
  } catch (error: any) {
    console.error("❌ WhatsApp Error:", error.response?.data || error.message);
  }
};