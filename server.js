import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import fetch from "node-fetch";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

const GROQ_API_URL = "https://api.groq.com/openai/v1/chat/completions";

app.get("/", (_req, res) => {
  res.json({ status: "ok", message: "Groq Email Generator Backend running" });
});

app.post("/generate-emails", async (req, res) => {
  try {
    const { prompt } = req.body || {};

    if (!prompt || !prompt.trim()) {
      return res
        .status(400)
        .json({ success: false, error: "Prompt is required." });
    }

    const lovablePrompt = `
You are "LovableMail AI" — an expert at writing warm, human,
high-conversion emails with clarity, personality, and emotional intelligence.

Generate the following based on the user's request:

1. A Friendly Email
2. A Professional Business Email
3. A Sales Outreach Email
4. A Follow-up Email
5. A Short WhatsApp-Style Message
6. Five Subject Line Options

Rules:
- Use HTML-friendly formatting (<p>, <strong>, <br/>).
- Make the tone lovable, warm, and simple.
- Personalize based on user prompt.
- Keep CTA where relevant.

User prompt: ${prompt}
`;

    const response = await fetch(GROQ_API_URL, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${process.env.GROQ_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: "llama-3.1-8b-instant",
        messages: [{ role: "system", content: lovablePrompt }],
        max_tokens: 1500,
        temperature: 0.8,
      }),
    });

    if (!response.ok) {
      const errText = await response.text();
      console.error("Groq API error:", response.status, errText);
      return res.status(500).json({
        success: false,
        error: "Groq API request failed.",
        details: errText,
      });
    }

    const json = await response.json();
    const output =
      json?.choices?.[0]?.message?.content || "No result from model.";

    res.json({ success: true, output });
  } catch (error) {
    console.error("Server error:", error);
    res.status(500).json({ success: false, error: "Internal server error." });
  }
});

app.listen(PORT, () => {
  console.log(`Backend running on http://localhost:${PORT}`);
});

//edfasfdaddasdasds