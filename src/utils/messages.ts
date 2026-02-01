export const getWelcomeMessage = (name?: string) => {
  const userName = name ? ` ${name}` : "";
  return `🌱 Welcome${userName} to FARMIT!

I am here to help you analyze your crops and give practical advice. 
You can send me pictures of your crops and information like:
- Farm location
- Farm size
- Crop type

I will give you disease identification, treatment suggestions, and helpful farming tips.

Let's start by telling me about your farm! 🌽`;
};

export const getNewUserPrompt = () => {
  return `Before we start, please provide some details about your farm:
1. Farm Name
2. Farm Size (in hectares)
3. Location (City, Province)
4. Coordinates (Latitude and Longitude, optional)
This will help me give you better advice. 🌿`;
};

export const formatCropAnalysisMessage = (analysis: {
  crop: string;
  disease: string;
  confidence: number;
  description: string;
  chemicals: string;
  culturalPractices: string;
  notes: string;
}) => {
  return `🌽 *${analysis.crop} Crop Analysis Result*

🦠 Disease: *${analysis.disease}*
📊 Confidence: *${analysis.confidence.toFixed(1)}%*

💊 *Treatment Advice* 
📝 Description: ${analysis.description}
🌡️ Chemicals: ${analysis.chemicals}
🌱 Cultural practices: ${analysis.culturalPractices}
📝 Notes: ${analysis.notes}`;
};
