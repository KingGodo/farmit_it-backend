import {
  getSession,
  createSession,
  updateSessionState,
} from "./session.repository";

import { updateFarmer } from "./farmer.repository";
import { BOT_STATES } from "../whatsapp/bot.states";

/* =====================================
   REGISTRATION HANDLER
===================================== */
export const handleRegistration = async (
  farmer: any,
  message: string
) => {

  /* =============================
     GET SESSION
  ============================= */
  let session = await getSession(farmer.id);

  /* =============================
     FIRST TIME USER
  ============================= */
  if (!session) {

    await createSession(
      farmer.id,
      BOT_STATES.REGISTER_NAME
    );

    return {
      handled: true,
      reply:
        "👋 Welcome to *FarmIT* 🌱\n\nWhat is your *full name*?",
    };
  }

  /* =============================
     STATE MACHINE
  ============================= */
  switch (session.current_state) {

    /* ---------- NAME ---------- */
    case BOT_STATES.REGISTER_NAME:

      await updateFarmer(
        farmer.id,
        "full_name",
        message
      );

      await updateSessionState(
        farmer.id,
        BOT_STATES.REGISTER_PROVINCE
      );

      return {
        handled: true,
        reply: "📍 Which *province* are you farming from?",
      };


    /* ---------- PROVINCE ---------- */
    case BOT_STATES.REGISTER_PROVINCE:

      await updateFarmer(
        farmer.id,
        "province",
        message
      );

      await updateSessionState(
        farmer.id,
        BOT_STATES.REGISTER_DISTRICT
      );

      return {
        handled: true,
        reply: "🏡 Which *district*?",
      };


    /* ---------- DISTRICT ---------- */
    case BOT_STATES.REGISTER_DISTRICT:

      await updateFarmer(
        farmer.id,
        "district",
        message
      );

      await updateSessionState(
        farmer.id,
        BOT_STATES.REGISTER_CROP
      );

      return {
        handled: true,
        reply: "🌽 What is your *main crop*?",
      };


    /* ---------- CROP ---------- */
    case BOT_STATES.REGISTER_CROP:

      await updateFarmer(
        farmer.id,
        "main_crop",
        message
      );

      await updateSessionState(
        farmer.id,
        BOT_STATES.READY
      );

      return {
        handled: true,
        reply:
          "✅ Registration complete!\n\n📷 Send a crop image for disease analysis\n💬 Or ask any farming question.",
      };


    /* ---------- FINISHED ---------- */
    case BOT_STATES.READY:
      return {
        handled: false,
      };

    default:
      return {
        handled: false,
      };
  }
};