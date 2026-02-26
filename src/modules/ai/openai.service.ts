import OpenAI from "openai";
import { ENV } from "../../config/env";

const openai = new OpenAI({
  apiKey: ENV.OPENAI_API_KEY,
});

export const askFarmAI = async (
  question: string
): Promise<string> => {

  try {

    console.log("🤖 Asking FarmAI:", question);

    const completion =
      await openai.chat.completions.create({
        model: "gpt-4o-mini",

        messages: [
          {
            role: "system",
            content: `
You are FarmIT AI — an agricultural expert assisting Zimbabwean
small-scale farmers.

Rules:
- Give short practical farming advice
- Use simple English
- Focus on crops, soil, pests, irrigation
- Provide actionable field solutions
            `,
          },
          {
            role: "user",
            content: question,
          },
        ],

        temperature: 0.5,
        max_tokens: 300,
      });

    const reply =
      completion.choices?.[0]?.message?.content;

    if (!reply) {
      return "🌱 I couldn't generate advice right now. Please try again.";
    }

    return reply;

  } catch (error: any) {

    console.error(
      "❌ OpenAI ERROR:",
      error?.response?.data || error.message
    );

    /* ✅ ALWAYS RETURN RESPONSE */
    return `
🌱 Farming Tip:

Practice crop rotation and maintain soil cover to prevent nutrient loss.

You can also send a crop image for diagnosis 📷
`;
  }
};