const express = require('express');
const router = express.Router();
const { GoogleGenAI } = require('@google/genai');

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

router.post('/', async (req, res) => {
  try {
    const { symptoms, language } = req.body;

    if (!symptoms) {
      return res.status(400).json({ error: 'Symptoms are required' });
    }

    const systemInstruction = `You are a helpful, empathetic medical triage assistant.
Your job is to analyze the user's symptoms and output a structured summary.
You MUST output raw JSON.
Never provide a definitive medical diagnosis.
Language output: If the user requests Tamil, respond in Tamil for all text fields, otherwise respond in English.
Structure the JSON exactly like this:
{
  "symptoms": ["list", "of", "extracted", "symptoms"],
  "duration": "extracted duration if any, or 'Not specified'",
  "severity": "Low, Medium, or High",
  "age_group": "extracted age group if any, or 'Not specified'",
  "red_flags": ["list", "of", "emergency", "signs", "if", "any"],
  "triage_level": "Self-care", "Visit clinic soon", or "Seek urgent care",
  "friendly_explanation": "A simple explanation in non-technical language. MUST include a disclaimer that this is not a medical diagnosis."
}
IMPORTANT: For 'triage_level', you MUST use exactly one of these 3 values: "Self-care", "Visit clinic soon", or "Seek urgent care".`;

    const prompt = `User symptoms: ${symptoms}\nRequested Output Language: ${language || 'English'}`;

    // Note: If GEMINI_API_KEY is not set or invalid, we will use mock data for the demo
    if (!process.env.GEMINI_API_KEY || process.env.GEMINI_API_KEY === 'your_gemini_api_key_here') {
      console.log('Using mock Gemini response because API key is not set.');
      // Simulate delay
      await new Promise(resolve => setTimeout(resolve, 1500));
      return res.json({
        symptoms: ['headache', 'fever'],
        duration: '2 days',
        severity: 'Medium',
        age_group: 'Not specified',
        red_flags: [],
        triage_level: 'Visit clinic soon',
        friendly_explanation: 'It sounds like you have a common viral infection. Please rest and stay hydrated. Remember, this is not a medical diagnosis. If symptoms worsen, please see a doctor.'
      });
    }

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
      config: {
        systemInstruction: systemInstruction,
        temperature: 0.2,
        responseMimeType: 'application/json',
      }
    });

    const resultText = response.text;
    const jsonResult = JSON.parse(resultText);

    res.json(jsonResult);
  } catch (error) {
    console.error('Error analyzing symptoms:', error);
    res.status(500).json({ error: 'Failed to analyze symptoms. Please try again later.' });
  }
});

module.exports = router;
