const { GoogleGenerativeAI } = require("@google/generative-ai");
require('dotenv').config({ path: '.env.local' });

async function run() {
  const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
  try {
    // There is no listModels on the genAI instance directly in some versions, 
    // but we can try to fetch it or check documentation.
    // In @google/generative-ai, we might need to use a different approach.
    console.log("Checking API key...");
    const model = genAI.getGenerativeModel({ model: "gemini-pro" });
    const result = await model.generateContent("Hi");
    console.log("Response:", result.response.text());
  } catch (e) {
    console.error("Error status:", e.status);
    console.error("Error message:", e.message);
  }
}
run();
