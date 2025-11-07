import express from "express";
import cors from "cors";
import { GoogleGenerativeAI } from "@google/generative-ai";
import dotenv from "dotenv";

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());
// Serve static frontend files from project root
app.use(express.static('.'));

// Root route -> index.html
app.get('/', (_req, res) => {
  res.sendFile('index.html', { root: process.cwd() });
});

const apiKey = process.env.GEMINI_API_KEY;
if (!apiKey) {
  console.error("Missing GEMINI_API_KEY. Set it in your environment or .env file.");
  process.exit(1);
}
const genAI = new GoogleGenerativeAI(apiKey);

app.post("/generate", async (req, res) => {
  try {
    const { name, jobTitle, skills, experience, type } = req.body;

    const prompt = type === "cover"
      ? `Write a professional cover letter for ${name} applying for ${jobTitle} position. Include skills: ${skills} and experience: ${experience}`
      : `Create a professional resume for ${name} applying for ${jobTitle} position. Include skills: ${skills} and experience: ${experience}`;

    const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });
    const result = await model.generateContent(prompt);
    const aiText = result.response.text();

    res.json({ text: aiText });
  } catch (error) {
    console.error("Error generating text:", error);
    res.status(500).json({ text: "Error generating text." });
  }
});

app.listen(4000, () => console.log("✅ Gemini Server running on http://localhost:4000"));