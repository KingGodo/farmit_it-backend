import { ProblemTreatment } from "./treatment.types";

export const maizeTreatmentKnowledge: ProblemTreatment[] = [
  {
    name: "Fall Armyworm",
    severity: "high",
    treatment: {
      disease: "Fall Armyworm",
      description: "Larvae feeding on leaves, ragged holes, frass present",
      chemical: ["Chlorantraniliprole 18.5% SC", "Lambda-cyhalothrin 5% EC"],
      culturalPractices: [
        "Early planting to avoid peak pest season",
        "Handpicking egg masses",
        "Destroy infested crop residues"
      ],
      notes: "Monitor fields weekly for early detection"
    }
  },
  {
    name: "Gray_Leaf_Spot",
    severity: "high",
    treatment: {
      disease: "Gray_Leaf_Spot",
      description: "Gray to brown lesions with yellow margins",
      chemical: ["Azoxystrobin 250 g/L", "Propiconazole 250 g/L"],
      culturalPractices: [
        "Rotate crops with non-host species",
        "Remove infected plant debris",
        "Use resistant maize varieties"
      ],
      notes: "Apply fungicide early for best results"
    }
  },
  {
    name: "Common_Rust",
    severity: "medium",
    treatment: {
      disease: "Common_Rust",
      description: "Reddish-brown pustules on leaves",
      chemical: ["Propiconazole 250 g/L", "Mancozeb 75% WP"],
      culturalPractices: ["Resistant varieties", "Remove infected debris"],
      notes: "Monitor weekly, treat early"
    }
  }
];
