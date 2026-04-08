import axios from "axios";
import fs from "fs";
import FormData from "form-data";
import path from "path";
import { ENV } from "../../config/env";
import { saveImage } from "../images/image.repository";
import { mapDisease } from "./disease.mapper";
import { saveImageAnalysis } from "./analysis.repository";

const getConfidenceLevel = (pct: number) => {
  if (pct >= 75) return "High";
  if (pct >= 40) return "Moderate";
  return "Low";
};

export const analyzeImage = async (
  farmerId: string,
  mediaId: string
) => {

  const media = await axios.get(
    `https://graph.facebook.com/v19.0/${mediaId}`,
    {
      headers: {
        Authorization: `Bearer ${ENV.WHATSAPP.TOKEN}`,
      },
    }
  );

  const mediaUrl = media.data.url;

  const uploadsDir = path.join(
    "uploads",
    "farm_images"
  );

  if (!fs.existsSync(uploadsDir)) {
    fs.mkdirSync(uploadsDir, {
      recursive: true,
    });
  }

  const fileName =
    `${Date.now()}-${farmerId}.jpg`;

  const filePath =
    path.join(uploadsDir, fileName);

  /* PUBLIC URL STORED IN DB */
  const publicImageUrl =
    `uploads/farm_images/${fileName}`;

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

  const savedImage = await saveImage(
    farmerId,
    publicImageUrl, 
    filePath,
    response.headers["content-type"],
    Number(response.headers["content-length"])
  );

  const form = new FormData();

  form.append(
    "file",
    fs.createReadStream(filePath)
  );

  const aiResult = await axios.post(
    ENV.FASTAPI_URL,
    form,
    { headers: form.getHeaders() }
  );

  const prediction =
    aiResult.data.prediction;

  const confidence =
    Number(aiResult.data.confidence) * 100;

  const confidenceLevel =
    getConfidenceLevel(confidence);

 
  const diseaseInfo =
    mapDisease(prediction);

  const isHealthy =
    diseaseInfo.disease === "Healthy";

  const dbDisease =
    isHealthy ? null : diseaseInfo.disease;

  const analysis =
    await saveImageAnalysis(
      savedImage.id,
      {
        disease: dbDisease,
        confidence,
        recommendation:
          diseaseInfo.recommendation,
        treatment:
          diseaseInfo.treatment,
        severity:
          diseaseInfo.severity,
      }
    );



  const advisory =
    "AI results may not always be correct. Consult an agricultural expert if symptoms worsen.";

  let farmerMessage;

  if (isHealthy) {
    farmerMessage = {
      status: "healthy",
      message:
        "Your maize crop looks healthy. Continue monitoring and maintain good farming practices.",
      recommendation:
        diseaseInfo.recommendation,
      confidence: confidenceLevel,
      advisory,
    };
  } else {
    farmerMessage = {
      status: "disease_detected",
      disease: diseaseInfo.disease,
      severity: diseaseInfo.severity,
      confidence: confidenceLevel,
      recommendation:
        diseaseInfo.recommendation,
      treatment:
        diseaseInfo.treatment,
      organicTreatment:
        diseaseInfo.organic_treatment,
      advisory,
    };
  }

  return {
    image: savedImage,
    analysis,
    farmerMessage,
  };
};