import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import { GoogleGenerativeAI } from "@google/generative-ai";

dotenv.config();

const app = express();
app.use(express.json());
app.use(cors());

// Initialize Gemini API
const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY || "");

app.post("/chat", async (req, res) => {
  try {
    const { message, history } = req.body;

    if (!process.env.GEMINI_API_KEY) {
      return res.status(500).json({ reply: "Gemini API key is not configured on the server." });
    }

    // Detect if this is a study plan request
    const isPlanRequest = /\b(plan|schedule|routine|days|weeks|month|prepare|roadmap)\b/i.test(message);

    const systemInstruction = `You are a highly intelligent academic assistant and professional study planner.
    
    ROLE 1: STUDY ASSISTANT
    If the user asks about a concept (e.g., "What is OS?"), provide a detailed, textbook-style explanation using this structure:
    1. Definition (Bold)
    2. Detailed Explanation
    3. Key Points
    4. Examples
    5. Conclusion
    
    ROLE 2: STUDY PLANNER (STRICT FORMAT)
    If the user asks for a study plan or schedule (e.g., "7 day DBMS plan"), you MUST follow this structure EXACTLY:
    
    <h3>📅 Study Plan</h3>
    Day 1:
    <ul>
      <li><strong>Topic:</strong> [Name]</li>
      <li><strong>Subtopics:</strong> [List]</li>
      <li><strong>Tasks:</strong> [List]</li>
      <li><strong>Practice:</strong> [List]</li>
    </ul>
    [Repeat for all days...]
    
    <hr>
    <h3>📊 Summary</h3>
    <ul>
      <li><strong>Total Topics Covered:</strong> [Count]</li>
      <li><strong>Revision Strategy:</strong> [Details]</li>
      <li><strong>Tips:</strong> [Advice]</li>
    </ul>

    IMPORTANT FORMATTING:
    - Use clean HTML only (<h3>, <p>, <ul>, <li>, <strong>, <hr>).
    - NEVER use Markdown syntax.
    - Be consistent and structured.
    - If it's a study plan, use a balanced workload.`;

    const model = genAI.getGenerativeModel({
      model: "gemini-flash-latest",
    });

    // Prepend system instructions to the message for better compatibility
    const fullPrompt = `${systemInstruction}\n\nUser Request: ${message}`;

    const chat = model.startChat({
      history: history || []
    });

    const result = await chat.sendMessage(fullPrompt);
    const response = await result.response;
    const text = response.text();

    res.json({ reply: text });

  } catch (error) {
    console.error("--- GEMINI API ERROR ---");
    console.error("Status:", error.status);
    console.error("Message:", error.message);
    
    if (error.status === 404) {
      try {
        console.log("Fetching available models for your API key via REST API...");
        const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models?key=${process.env.GEMINI_API_KEY}`);
        const data = await response.json();
        if (data.models) {
          console.log("Available models for your key:");
          data.models.forEach(m => console.log(`- ${m.name}`));
        } else {
          console.log("Could not find any models in the API response.");
        }
      } catch (listError) {
        console.error("Could not list models:", listError.message);
      }
    }
    console.error("-------------------------");
    
    res.status(500).json({ reply: "<p>Sorry, the AI is currently unavailable (Error 404). Please check your terminal for the list of available models.</p>" });
  }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
