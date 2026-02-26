import axios from "axios";
import fs from "fs";
import FormData from "form-data";
import path from "path";
import { ENV } from "../../config/env";
import { saveImage } from "../images/image.repository";

/* =====================================
   ANALYZE IMAGE
===================================== */
export const analyzeImage = async (
  farmerId: string,
  mediaId: string
) => {

  /* =============================
     STEP 1 — GET WHATSAPP MEDIA URL
  ============================= */
  const media = await axios.get(
    `https://graph.facebook.com/v19.0/${mediaId}`,
    {
      headers: {
        Authorization: `Bearer ${ENV.WHATSAPP.TOKEN}`,
      },
    }
  );

  const mediaUrl = media.data.url;

  /* =============================
     STEP 2 — CREATE UPLOAD FOLDER
  ============================= */
  const uploadsDir = path.join("uploads");

  if (!fs.existsSync(uploadsDir)) {
    fs.mkdirSync(uploadsDir);
  }

  const fileName =
    `${Date.now()}-${farmerId}.jpg`;

  const filePath =
    path.join(uploadsDir, fileName);

  /* =============================
     STEP 3 — DOWNLOAD IMAGE
  ============================= */
  const response = await axios.get(
    mediaUrl,
    {
      responseType: "stream",
      headers: {
        Authorization: `Bearer ${ENV.WHATSAPP.TOKEN}`,
      },
    }
  );

  await new Promise<void>((resolve, reject) => {
    const writer =
      fs.createWriteStream(filePath);

    response.data.pipe(writer);

    writer.on("finish", resolve);
    writer.on("error", reject);
  });

  /* =============================
     STEP 4 — SAVE IMAGE IN DB
  ============================= */
  const savedImage =
    await saveImage(
      farmerId,
      mediaUrl,
      filePath,
      response.headers["content-type"],
      Number(
        response.headers["content-length"]
      )
    );

  /* =============================
     STEP 5 — SEND TO FASTAPI
  ============================= */
  const form = new FormData();

  form.append(
    "file",
    fs.createReadStream(filePath)
  );

  const result = await axios.post(
    ENV.FASTAPI_URL,
    form,
    {
      headers: form.getHeaders(),
    }
  );

  return {
    image: savedImage,
    analysis: result.data,
  };
};