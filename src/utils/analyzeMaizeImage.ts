import axios from "axios";
import FormData from "form-data";
import fs from "fs";
import path from "path";

const FASTAPI_URL = "http://127.0.0.1:8000/predict";

/**
 * Sends a maize crop image to the FastAPI model for prediction
 * @param imagePath local path of the image
 * @returns { prediction: string, confidence: number }
 */
export async function analyzeMaizeImage(imagePath: string) {
  const form = new FormData();
  form.append("file", fs.createReadStream(imagePath), path.basename(imagePath));

  const response = await axios.post(FASTAPI_URL, form, {
    headers: {
      ...form.getHeaders(),
    },
    timeout: 30000, // 30 seconds
  });

  return response.data; // { prediction: string, confidence: number }
}
