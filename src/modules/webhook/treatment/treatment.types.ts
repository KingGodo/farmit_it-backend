export type Severity = "low" | "medium" | "high";

export interface Treatment {
  disease: string;
  description: string;
  chemical?: string[];
  culturalPractices?: string[];
  notes?: string;
}

export interface ProblemTreatment {
  name: string;
  severity: Severity;
  treatment: Treatment;
}
