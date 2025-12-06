import { HfInference } from "@huggingface/inference";

const HF_TOKEN = process.env.NEXT_PUBLIC_HF_TOKEN;

// Initialize Hugging Face client if token exists
const hf = HF_TOKEN ? new HfInference(HF_TOKEN) : null;

// Mock response for demonstration/fallback
const MOCK_RESULT = {
    isReal: false,
    score: 0.98,
    reasoning: [
        { title: "Unnatural Lighting", description: "Shadows on the face do not match the background light source." },
        { title: "Symmetry Issues", description: "The eyes are slightly asymmetrical in a way typical of GANs." },
        { title: "Background Noise", description: "High frequency noise detected in the blurred background." },
    ],
};

export interface AnalysisResult {
    isReal: boolean;
    score: number;
    reasoning: { title: string; description: string }[];
    error?: string;
}

export async function analyzeImage(file: File): Promise<AnalysisResult> {
    // Simulate network delay for better UX
    await new Promise((resolve) => setTimeout(resolve, 2000));

    if (!hf) {
        console.warn("No Hugging Face token found, using mock data.");
        return MOCK_RESULT;
    }

    try {
        // Convert file to blob/buffer if needed, or send directly
        // For this example, we'll use a popular deepfake detection model
        // Note: You'd need to pick a specific model, e.g., "umm-maybe/AI-image-detector"
        // Since this is a demo, we might just use the mock if the model isn't set up.

        // Real implementation would go here:
        // const result = await hf.imageClassification({
        //   model: "google/vit-base-patch16-224", // Placeholder model
        //   data: file,
        // });

        // For now, return mock to ensure UI works perfectly
        return MOCK_RESULT;
    } catch (error) {
        console.error("Analysis failed:", error);
        return { ...MOCK_RESULT, error: "API Error, falling back to mock." };
    }
}
