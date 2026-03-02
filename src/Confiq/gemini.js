import { GoogleGenerativeAI } from "@google/generative-ai";

// Vite uses import.meta.env to access environment variables
const API_KEY = import.meta.env.VITE_GEMINI_API_KEY;

if (!API_KEY) {
  console.error("VITE_GEMINI_API_KEY is not defined in your .env file");
}

const genAI = new GoogleGenerativeAI(API_KEY);

const runChat = async (prompt) => {
  try {
    // Using gemini-1.5-flash for faster responses
    const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });

    const result = await model.generateContent(prompt);
    const response = await result.response;
    
    return response.text();
  } catch (error) {
    console.error("Gemini API Error:", error.message);
    return "Error fetching response. Check console for details.";
  }
};

export default runChat;
