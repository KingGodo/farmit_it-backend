export const MAIZE_DISEASES: Record<
  string,
  {
    disease: string;
    recommendation: string;
    treatment: string;
    organic_treatment: string;
    severity: string;
  }
> = {
  Healthy: {
    disease: "Healthy",
    recommendation:
      "Your maize crop looks healthy. Continue regular monitoring and good farming practices.",
    treatment:
      "No treatment required. Maintain proper fertilization and irrigation.",
    organic_treatment:
      "Maintain good soil health, compost regularly and use mulch to retain moisture.",
    severity: "None",
  },

  Blight: {
    disease: "Maize Leaf Blight",
    recommendation:
      "Remove infected leaves early and avoid overhead irrigation.",
    treatment:
      "Apply Mancozeb or Copper-based fungicide every 7–10 days.",
    organic_treatment:
      "Remove infected material, improve airflow, and apply copper-based organic spray or neem oil as a preventive.",
    severity: "Medium",
  },

  Gray_Leaf_Spot: {
    disease: "Gray Leaf Spot",
    recommendation:
      "Improve air circulation and rotate crops next season.",
    treatment: "Apply Azoxystrobin or Propiconazole fungicide.",
    organic_treatment:
      "Remove crop residues, practice rotation, and use biocontrols or copper/neem sprays to reduce spread.",
    severity: "High",
  },

  Common_Rust: {
    disease: "Common Rust",
    recommendation:
      "Monitor spread especially during humid conditions.",
    treatment: "Apply Triazole fungicide such as Propiconazole.",
    organic_treatment:
      "Remove infected leaves, improve drainage and consider organic fungicidal sprays like neem or Bacillus subtilis products.",
    severity: "Medium",
  },
};

const normalizeKey = (input: string) =>
  input
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "_")
    .replace(/_+/g, "_")
    .replace(/^_+|_+$/g, "");

const UNKNOWN_DISEASE = {
  disease: "Unknown",
  recommendation:
    "The system couldn't confidently identify the disease from the image. Please try again with a clear photo or consult an agricultural expert.",
  treatment: "",
  organic_treatment: "",
  severity: "Unknown",
};

export const mapDisease = (prediction: string) => {
  const key = prediction?.trim();

  if (!key) {
    return MAIZE_DISEASES["Healthy"];
  }

  if (MAIZE_DISEASES[key]) {
    return MAIZE_DISEASES[key];
  }

  const normalized = normalizeKey(key);

  for (const diseaseKey in MAIZE_DISEASES) {
    if (normalizeKey(diseaseKey) === normalized) {
      return MAIZE_DISEASES[diseaseKey];
    }
  }

  if (/^healty$/i.test(key) || /^heal?thy$/i.test(key)) {
    return MAIZE_DISEASES["Healthy"];
  }

  return UNKNOWN_DISEASE;
};
