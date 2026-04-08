import OpenAI from "openai";
import { ENV } from "../../config/env";

const openai = new OpenAI({
  apiKey: ENV.OPENAI_API_KEY,
});

export const askFarmAI = async (
  question: string
): Promise<string> => {
  try {
    console.log("Asking FarmAI:", question);

    const response = await openai.responses.create({
      model: "gpt-5.2", 
      temperature: 0.5,
      max_output_tokens: 300,

      input: [
        {
          role: "system",
          content: `
You are FarmIT AI — an agricultural expert assisting Zimbabwean small-scale farmers.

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
    });

    const reply = response.output_text;

    if (!reply) {
      return "I couldn't generate advice right now. Please try again.";
    }

    return reply;

  } catch (error: any) {
    console.error("❌ OpenAI ERROR:", error?.message);

    if (error?.status === 429) {
      return "FarmAI is temporarily unavailable due to API limits. Please try again later.";
    }

    return `
Farming Tip:

Practice crop rotation and maintain soil cover to prevent nutrient loss.

You can also send a crop image for diagnosis 📷
`;
  }
};