import axios from "axios";
import { ENV } from "../../config/env";

const PHONE_NUMBER_ID = process.env.WHATSAPP_PHONE_NUMBER_ID;

export const sendWhatsAppMessage = async (
  to: string,
  message: string
) => {

  await axios.post(
    `https://graph.facebook.com/v19.0/${PHONE_NUMBER_ID}/messages`,
    {
      messaging_product: "whatsapp",
      to,
      text: { body: message },
    },
    {
      headers: {
        Authorization: `Bearer ${ENV.WHATSAPP.TOKEN}`,
        "Content-Type": "application/json",
      },
    }
  );
};