# ArogyaSaathi AI 🩺

ArogyaSaathi AI is an early symptom-checking and medical triage assistant built for the **Google Solution Challenge**. It aligns with **SDG 3 – Good Health and Well-being**, focusing on users in India (especially rural and semi-urban communities) to help them understand symptoms, decide next steps, and find nearby care.

## Features

- **Multilingual Support**: Toggle seamlessly between English and Tamil.
- **AI Symptom Summarizer**: Powered by Gemini API, it converts user text into structured health insights (symptoms, duration, severity, age group, red flags).
- **Triage Result**: Provides actionable advice (Self-care, Visit clinic soon, Seek urgent care).
- **Nearby Care & Dashboard**: Find local clinics and manage dependents.

## Tech Stack

- **Frontend**: React (Vite), React Router, Lucide Icons, Custom CSS Theme.
- **Backend**: Node.js, Express, Google Gen AI SDK.
- **Database/Auth**: Firebase (Prepared for integration).
- **AI**: Google Gemini Flash API.

## How to Run the Demo Locally

This project is structured as a monorepo with `frontend` and `backend` folders.

### 1. Setup Environment Variables
Navigate to the `backend` folder and add your Gemini API Key.
```bash
cd backend
# The backend is pre-configured to use mock data if no real API key is provided!
# To use real AI, add your GEMINI_API_KEY in the .env file.
```

### 2. Start the Backend
Open a terminal:
```bash
cd backend
npm install
npm run dev
```
The backend will run on `http://localhost:3001`.

### 3. Start the Frontend
Open a new terminal:
```bash
cd frontend
npm install
npm run dev
```
The frontend will run on `http://localhost:5173`. Open this URL in your browser.

## Prototype Flow for Judges (2-3 Min Demo)
1. **Landing Page**: Show the mission statement and click "Get Started".
2. **Language Toggle**: Demonstrate the Tamil translation capability in the header.
3. **Symptom Entry**: Enter a symptom (e.g., "I have a headache and mild fever for 2 days"). Click Analyze.
4. **Triage Result**: Show the Gemini AI's structured summary and urgency badge. Emphasize the medical disclaimer.
5. **Nearby Care**: Click "Find Nearby Care" to show the maps integration placeholder and mock clinics list.
6. **Dashboard**: Navigate to the Dashboard via the top-left logo, then append `/dashboard` to the URL (or navigate via mock login flow) to show Caregiver dependent management.

---
*Disclaimer: ArogyaSaathi AI is a prototype. It is not intended to provide medical diagnoses.*
