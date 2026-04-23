import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import OpenAI from 'openai';
import winston from 'winston';

dotenv.config();

const logger = winston.createLogger({
  level: 'info',
  format: winston.format.json(),
  transports: [
    new winston.transports.Console({ format: winston.format.simple() }),
  ],
});

const app = express();
const port = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

// Health Check
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date() });
});

const openai = new OpenAI({
  apiKey: process.env.GROQ_API_KEY || process.env.OPENAI_API_KEY,
  baseURL: "https://api.groq.com/openai/v1"
});

const MODEL = process.env.MODEL_NAME || "llama-3.3-70b-versatile";

// ========== MAIN GENERATE ENDPOINT ==========
app.post('/api/generate', async (req, res) => {
  const { notes } = req.body;
  logger.info('Received request to generate study pack', { notesLength: notes?.length });

  if (!notes) {
    return res.status(400).json({ error: 'Notes are required' });
  }

  try {
    const prompt = `
      You are an expert academic assistant. Analyze the following study notes and provide a comprehensive study pack.
      Return the response strictly in JSON format with the following structure:
      {
        "summary": "A detailed, well-structured summary of the notes (at least 3-4 sentences).",
        "key_points": ["Point 1", "Point 2", "Point 3", "Point 4", "Point 5"],
        "quiz": [
          {
            "question": "Question text",
            "options": ["A) Option", "B) Option", "C) Option", "D) Option"],
            "answer": "A) Option",
            "explanation": "Brief explanation of why this is the correct answer"
          }
        ],
        "flashcards": [
          {
            "front": "Term or concept (short question)",
            "back": "Definition or answer (concise explanation)"
          }
        ],
        "interview_questions": [
          {
            "question": "A potential interview question based on this topic",
            "ideal_answer": "A model answer that would impress an interviewer",
            "difficulty": "easy|medium|hard"
          }
        ],
        "mind_map": "Mermaid.js flowchart syntax representing the structure of the notes (e.g., graph TD; A-->B;)",
        "roadmap": [
          {
            "step": "Step Name",
            "description": "What to learn in this step",
            "resources": ["Resource 1", "Resource 2"]
          }
        ]
      }

      IMPORTANT RULES:
      - Generate exactly 5 key points
      - Generate exactly 5 quiz questions with 4 options each
      - The "answer" field MUST exactly match one of the options
      - Generate exactly 5 flashcards
      - Generate exactly 5 interview questions (2 easy, 2 medium, 1 hard)
      - Each quiz question must have an "explanation" field
      - Each interview question must have a "difficulty" field
      - The "mind_map" should be valid Mermaid.js 'graph TD' syntax. Use meaningful labels.
      - The "roadmap" should have 3-5 logical steps for mastering the topic.

      Notes:
      ${notes}
    `;

    const response = await openai.chat.completions.create({
      model: MODEL,
      messages: [
        { role: "system", content: "You are a helpful study assistant that only outputs valid JSON. Never include markdown formatting or code blocks." },
        { role: "user", content: prompt }
      ],
      response_format: { type: "json_object" }
    });

    const data = JSON.parse(response.choices[0].message.content);
    logger.info('Successfully generated study pack');
    res.json(data);

  } catch (error) {
    logger.error('Error generating notes:', { message: error.message });
    res.status(500).json({ error: 'Failed to generate content' });
  }
});

app.listen(port, '0.0.0.0', () => {
  logger.info(`Server running on 0.0.0.0:${port}`);
});
