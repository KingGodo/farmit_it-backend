import axios from "axios";
import fs from "fs";
import path from "path";
import { v4 as uuid } from "uuid";
import { ENV } from "../../config/env";

export const downloadImage = async (mediaUrl: string) => {
  const response = await axios({
    url: mediaUrl,
    method: "GET",
    responseType: "stream",
    headers: {
      Authorization: `Bearer ${ENV.WHATSAPP.TOKEN}`,
    },
  });

  const filename = `${uuid()}.jpg`;
  const filePath = path.join("uploads", filename);

  const writer = fs.createWriteStream(filePath);
  response.data.pipe(writer);

  return new Promise<string>((resolve, reject) => {
    writer.on("finish", () => resolve(filePath));
    writer.on("error", reject);
  });
};