import { HfInference } from "@huggingface/inference";

// Use Vite's environment variables
const hf = new HfInference(import.meta.env.VITE_HF_ACCESS_TOKEN);

const SYSTEM_PROMPT = `
You are an assistant that provides fertilization recommendations based on plant type and soil conditions.
Provide detailed recommendations and precautions in Markdown format for better readability.
`;

export async function getFertilizationRecommendation(plantType, soilConditions) {
    try {
        const response = await hf.chatCompletion({
            model: "mistralai/Mixtral-8x7B-Instruct-v0.1", // Replace with your model
            messages: [
                { role: "system", content: SYSTEM_PROMPT },
                { role: "user", content: `Plant: ${plantType}, Soil: ${soilConditions}. Please provide fertilization recommendations.` },
            ],
            max_tokens: 1024,
        });

        return response.choices[0].message.content;
    } catch (err) {
        console.error("Error fetching recommendation:", err.message);
        return "Sorry, I couldn't generate a recommendation at this moment.";
    }
}