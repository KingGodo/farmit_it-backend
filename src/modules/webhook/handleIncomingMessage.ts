import { downloadWhatsAppImage } from "../../utils/downloadWhatsAppImage";
import { analyzeMaizeImage } from "../../utils/analyzeMaizeImage";
import { getTreatmentForDisease, formatTreatmentForWhatsApp } from "./treatment/treatment.service";
import { Severity } from "./treatment/treatment.types";

export interface IncomingMessage {
  type: string;
  text?: { body: string };
  image?: { id: string };
  from?: string;
}

export interface HandleResponse {
  reply: string;
  latestDisease?: string;
}

// In-memory map to store last detected disease per user
const lastDetectedDiseaseMap: Record<string, string> = {};

export async function handleIncomingMessage(
  message: IncomingMessage,
  userMap: Record<string, string> = lastDetectedDiseaseMap
): Promise<HandleResponse> {
  try {
    const type = message.type;

    // 📩 TEXT MESSAGE
    if (type === "text") {
      const text = message.text?.body || "";

      if (text.toLowerCase().includes("help") && message.from && userMap[message.from]) {
        const lastDisease = userMap[message.from];
        const treatment = getTreatmentForDisease(lastDisease);
        return {
          reply: formatTreatmentForWhatsApp("maize", treatment.name, treatment.severity, treatment.treatment),
          latestDisease: lastDisease
        };
      }

      return {
        reply:
          "🌱 *FARMIT Crop Advisor*\n\n" +
          "📸 Please send a *clear photo of your maize crop*.\n" +
          "✍️ You may also add a short description (yellow leaves, holes, wilting).\n\n" +
          "I’ll analyze it and provide disease & treatment automatically."
      };
    }

    // 🖼 IMAGE MESSAGE
    if (type === "image") {
      const mediaId = message.image?.id;
      if (!mediaId) return { reply: "⚠️ Image received but could not be processed. Please resend." };

      // 1️⃣ Download image
      const imagePath = await downloadWhatsAppImage(mediaId);

      // 2️⃣ Analyze image
      const analysis = await analyzeMaizeImage(imagePath);
      const disease = analysis.prediction;
      const confidence = (analysis.confidence * 100).toFixed(1);

      // 3️⃣ Determine severity
      let severity: Severity = "low";
      if (analysis.confidence >= 0.8) severity = "high";
      else if (analysis.confidence >= 0.5) severity = "medium";

      // 4️⃣ Fetch treatment
      const treatment = getTreatmentForDisease(disease, severity);

      // 5️⃣ Store last disease for this user
      if (message.from) userMap[message.from] = disease;

      // 6️⃣ Build WhatsApp reply
      const replyText =
        `🌽 *Maize Crop Analysis Result*\n\n` +
        `🦠 Disease: *${disease}*\n` +
        `📊 Confidence: *${confidence}%*\n\n` +
        formatTreatmentForWhatsApp("maize", disease, severity, treatment.treatment);

      return { reply: replyText, latestDisease: disease };
    }

    return { reply: "⚠️ I currently support text and maize crop images only 📸." };
  } catch (error) {
    console.error("❌ handleIncomingMessage error:", error);
    return { reply: "❌ Something went wrong. Please try again." };
  }
}
