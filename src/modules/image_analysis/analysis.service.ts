import * as repo from "./analysis.repository";
import { CreateAnalysisDTO } from "./analysis.repository";

const decorate = (row: any) => {
  if (!row) return null;

  const confidence = Number(row.confidence || 0);

  let confidenceLevel: string | undefined;
  if (confidence >= 75) confidenceLevel = "high";
  else if (confidence >= 40) confidenceLevel = "medium";
  else confidenceLevel = "low";

  // if disease is detected, offer organic treatment guidance
  let organicTreatment: string | undefined;
  if (row.disease_detected) {
    const diseaseMap: any = {
      "Maize Leaf Blight":
        "Remove infected material, improve airflow, and apply copper-based organic spray or neem oil as a preventive.",
      "Gray Leaf Spot":
        "Remove crop residues, practice rotation, and use biocontrols or copper/neem sprays to reduce spread.",
      "Common Rust":
        "Remove infected leaves, improve drainage and consider organic fungicidal sprays like neem or Bacillus subtilis products.",
    };
    organicTreatment = diseaseMap[row.disease_detected];
  }

  return {
    ...row,
    disease: row.disease_detected || undefined,
    confidenceLevel,
    organicTreatment,
    advisory:
      "⚠️ AI suggestion — may not always be correct. Verify if unsure.",
  };
};

export const createAnalysis = (data: CreateAnalysisDTO) =>
  repo.createAnalysis(data);

export const getAllAnalysis = async () => {
  const rows = await repo.getAllAnalysis();
  return rows.map(decorate);
};

export const getImageAnalysis = async (
  imageId: string
) => {
  const rows = await repo.getAnalysisByImageId(imageId);
  return rows.map(decorate);
};

export const getAnalysis = async (id: string) => {
  const row = await repo.getAnalysisById(id);
  return decorate(row);
};

export const deleteAnalysis = (id: string) =>
  repo.deleteAnalysis(id);