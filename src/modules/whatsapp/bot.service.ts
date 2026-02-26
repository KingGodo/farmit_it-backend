import {
  findFarmerByPhone,
  createFarmer,
  updateFarmer,
} from "../farmers/farmer.repository";

import { analyzeImage } from "../analysis/analysis.service";
import { askFarmAI } from "../ai/openai.service";

import axios from "axios";
import { ENV } from "../../config/env";

/* =====================================
   TYPES
===================================== */
interface IncomingMessage {
  from?: string;
  text?: {
    body?: string;
  };
  image?: {
    id?: string;
  };
}

/* =====================================
   MESSAGE HELPERS
===================================== */
const isGreeting = (text: string) => {
  return [
    "hi",
    "hello",
    "hey",
    "hie",
    "morning",
    "afternoon",
  ].includes(text.toLowerCase());
};

const isHelpCommand = (text: string) =>
  text.toLowerCase() === "help";

/* =====================================
   MAIN BOT HANDLER
===================================== */
export const handleIncomingMessage =
async (message: IncomingMessage) => {

  const phone = message.from;

  if (!phone) {
    console.log("❌ Invalid message");
    return;
  }

  console.log("🌱 Incoming Farmer:", phone);

  /* =============================
     FIND / CREATE FARMER
  ============================= */
  let farmer =
    await findFarmerByPhone(phone);

  if (!farmer) {
    farmer = await createFarmer(phone);

    return sendMessage(
      phone,
      "👋 Welcome to *FarmIT* 🌱\n\nWhat is your *full name*?"
    );
  }

  /* =====================================
     IMAGE MESSAGE ⭐⭐⭐
  ===================================== */
  if (message.image?.id) {

    await sendMessage(
      phone,
      "📷 Image received. Processing..."
    );

    try {

      const result =
        await analyzeImage(
          farmer.id,
          message.image.id
        );

      const analysis =
        result.analysis;

      const reply = `
🌱 *Disease Detected:* ${analysis.disease}
📊 Confidence: ${analysis.confidence}%

✅ Recommendation:
${analysis.recommendation}
`;

      await sendMessage(phone, reply);

    } catch (error) {

      console.error(
        "Image Analysis Error:",
        error
      );

      await sendMessage(
        phone,
        "❌ Failed to analyze image."
      );
    }

    return;
  }

  /* =====================================
     TEXT MESSAGE
  ===================================== */
  const text =
    message.text?.body?.trim();

  if (!text) return;

  console.log("💬 Message:", text);

  /* =============================
     REGISTRATION FLOW
  ============================= */

  if (!farmer.full_name) {

    await updateFarmer(
      farmer.id,
      "full_name",
      text
    );

    return sendMessage(
      phone,
      "📍 Which *district* are you farming from?"
    );
  }

  if (!farmer.district) {

    await updateFarmer(
      farmer.id,
      "district",
      text
    );

    return sendMessage(
      phone,
      "🌽 What crop are you growing?"
    );
  }

  if (!farmer.main_crop) {

    await updateFarmer(
      farmer.id,
      "main_crop",
      text
    );

    return sendMessage(
      phone,
      "✅ Registration complete!\n\n📷 Send crop image or ask farming questions anytime."
    );
  }

  /* =============================
     SMART RESPONSES
  ============================= */

  if (isGreeting(text)) {
    return sendMessage(
      phone,
`👋 Hello farmer!

📷 Send crop image
❓ Ask farming question
🌱 Type *HELP* for options`
    );
  }

  if (isHelpCommand(text)) {
    return sendMessage(
      phone,
`🌱 *FarmIT Help Menu*

1️⃣ Send crop image
2️⃣ Disease detection
3️⃣ Farming advice`
    );
  }

  /* =============================
     AI FARM ADVISOR
  ============================= */

  try {

    const aiReply =
      await askFarmAI(text);

    await sendMessage(
      phone,
      aiReply ||
      "🌱 Please try again."
    );

  } catch {

    await sendMessage(
      phone,
`🌱 Farming Tip:
Inspect crops regularly and maintain proper watering.`
    );
  }
};

/* =====================================
   SEND WHATSAPP MESSAGE
===================================== */
const sendMessage = async (
  phone: string,
  message: string
) => {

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
          Authorization:
            `Bearer ${ENV.WHATSAPP.TOKEN}`,
          "Content-Type":
            "application/json",
        },
      }
    );

    console.log("✅ Message sent");

  } catch (error: any) {

    console.error(
      "❌ WhatsApp Error:",
      error.response?.data ||
      error.message
    );
  }
};