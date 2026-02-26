import { Request, Response } from "express";
import { asyncHandler } from "../../utils/asyncHandler";
import { handleIncomingMessage } from "./bot.service";
import { ENV } from "../../config/env";

/*
==================================
META VERIFICATION
==================================
*/
export const verifyWebhook = asyncHandler(
  async (req: Request, res: Response) => {
    const mode = req.query["hub.mode"];
    const token = req.query["hub.verify_token"];
    const challenge = req.query["hub.challenge"];

    if (
      mode === "subscribe" &&
      token === ENV.WHATSAPP.VERIFY_TOKEN
    ) {
      console.log("✅ WhatsApp Webhook Verified");
      return res.status(200).send(challenge);
    }

    console.log("❌ Webhook verification failed");
    res.sendStatus(403);
  }
);

/*
==================================
INCOMING EVENTS
==================================
*/
export const receiveWebhook = asyncHandler(
  async (req: Request, res: Response) => {

    const entry = req.body.entry?.[0];
    const changes = entry?.changes?.[0];
    const value = changes?.value;

    const message = value?.messages?.[0];

    if (message) {
      await handleIncomingMessage(message);
    }

    res.sendStatus(200);
  }
);