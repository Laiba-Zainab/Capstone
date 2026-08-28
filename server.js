
const express = require("express");
const cors = require("cors");
require("dotenv").config();

const { GoogleGenAI } = require("@google/genai");

const app = express();

app.use(cors());
app.use(express.json());

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
});

app.post("/api/generate-quiz", async (req, res) => {
  try {
    const { topic, difficulty, numberOfQuestions } = req.body;

    if (!topic || !difficulty || !numberOfQuestions) {
      return res.status(400).json({
        error:
          "Please provide topic, difficulty, and number of questions.",
      });
    }

    const prompt = `
Create a multiple-choice quiz for a university student.

Topic: ${topic}
Difficulty: ${difficulty}
Number of questions: ${numberOfQuestions}

Return ONLY valid JSON.

Use exactly this format:

{
  "questions": [
    {
      "question": "Question text",
      "options": [
        "Option A",
        "Option B",
        "Option C",
        "Option D"
      ],
      "correctAnswer": "Option A"
    }
  ]
}

Rules:
- Create exactly ${numberOfQuestions} questions.
- Each question must have exactly 4 options.
- Only one option should be correct.
- correctAnswer must exactly match one of the options.
- Do not include markdown.
- Do not include explanations outside the JSON.
`;

    const response = await ai.models.generateContent({
      model: "gemini-3.6-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
      },
    });

    const aiText = response.text;

    if (!aiText) {
      return res.status(500).json({
        error: "The AI did not return a quiz. Please try again.",
      });
    }

    let quiz;

    try {
      quiz = JSON.parse(aiText);
    } catch (error) {
      console.error("Invalid Gemini JSON:", aiText);

      return res.status(500).json({
        error:
          "The AI returned an invalid quiz format. Please try again.",
      });
    }

    if (
      !quiz.questions ||
      !Array.isArray(quiz.questions) ||
      quiz.questions.length === 0
    ) {
      return res.status(500).json({
        error: "The AI returned an empty quiz. Please try again.",
      });
    }

    res.json(quiz);
  } catch (error) {
    console.error("Gemini error:", error);

    res.status(500).json({
      error:
        "AI service is currently unavailable. Please try again.",
    });
  }
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`AI Quiz server running on http://localhost:${PORT}`);
});

