import { ProblemTreatment, Severity, Treatment } from "./treatment.types";
import { maizeTreatmentKnowledge } from "./treatment.knowledge";

// ✅ Fetch treatment for disease
export function getTreatmentForDisease(disease: string, severity?: Severity): ProblemTreatment {
  let treatmentEntry = maizeTreatmentKnowledge.find(
    t => t.name.toLowerCase() === disease.toLowerCase() && (!severity || t.severity === severity)
  );

  if (!treatmentEntry) {
    treatmentEntry = maizeTreatmentKnowledge.find(
      t => t.name.toLowerCase() === disease.toLowerCase()
    );
  }

  if (!treatmentEntry) {
    return {
      name: disease,
      severity: severity || "low",
      treatment: {
        disease,
        description: "No treatment information available for this disease yet."
      }
    };
  }

  return treatmentEntry;
}

// ✅ Format treatment reply for WhatsApp
export function formatTreatmentForWhatsApp(
  crop: string,
  disease: string,
  severity: Severity,
  treatment: Treatment
): string {
  let reply = `💊 *Treatment Advice for ${disease}* (${severity})\n`;
  reply += `📝 Description: ${treatment.description}\n`;

  if (treatment.chemical?.length) reply += `🌡️ Chemicals: ${treatment.chemical.join(", ")}\n`;
  if (treatment.culturalPractices?.length) reply += `🌱 Cultural practices: ${treatment.culturalPractices.join(", ")}\n`;
  if (treatment.notes) reply += `📝 Notes: ${treatment.notes}\n`;

  return reply;
}
