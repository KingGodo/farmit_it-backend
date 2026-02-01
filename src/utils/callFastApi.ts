import axios from "axios";
import FormData from "form-data";
import fs from "fs";

export async function analyzeImage(imagePath: string) {
  const form = new FormData();
  form.append("file", fs.createReadStream(imagePath));

  const res = await axios.post(
    "http://127.0.0.1:8000/predict",
    form,
    { headers: form.getHeaders() }
  );

  return res.data; // { prediction, confidence }
}
