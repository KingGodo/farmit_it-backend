import axios from "axios";
import fs from "fs";
import path from "path";

export async function downloadWhatsAppImage(mediaId: string): Promise<string> {
  const WHATSAPP_TOKEN = process.env.WHATSAPP_TOKEN;

  if (!WHATSAPP_TOKEN) {
    throw new Error("WHATSAPP_TOKEN environment variable not set");
  }

  // 1️⃣ Get media URL from Meta
  const mediaRes = await axios.get(
    `https://graph.facebook.com/v19.0/${mediaId}`,
    {
      headers: {
        Authorization: `Bearer ${WHATSAPP_TOKEN}`,
      },
    }
  );

  const mediaUrl = mediaRes.data.url;
  if (!mediaUrl) {
    throw new Error("No media URL returned from WhatsApp API");
  }

  // 2️⃣ Download image bytes
  const imageRes = await axios.get(mediaUrl, {
    responseType: "arraybuffer",
    headers: {
      Authorization: `Bearer ${WHATSAPP_TOKEN}`,
    },
  });

  // 3️⃣ Save to backend/uploads/images
  const uploadsDir = path.join(process.cwd(), "uploads", "images");
  fs.mkdirSync(uploadsDir, { recursive: true });

  const fileName = `crop_${Date.now()}.jpg`;
  const filePath = path.join(uploadsDir, fileName);

  fs.writeFileSync(filePath, imageRes.data);

  console.log("📸 Image saved:", filePath);
  return filePath;
}
