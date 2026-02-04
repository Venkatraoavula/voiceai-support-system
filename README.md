# VoiceAI Customer Support System

A multilingual, voice-enabled customer support platform using React, Web Speech API, and Google Gemini.

## Features

- **Voice Interface:** Users can speak queries in English, Hindi, or Telugu.
- **AI Intent Detection:** Google Gemini analyzes intent and confidence.
- **Auto-Ticketing:** Automatically creates support tickets for complex queries or low confidence.
- **Admin Dashboard:** Manage tickets and view AI confidence logs.
- **Mock Backend:** Uses LocalStorage to simulate persistent database state for demo purposes.

## Architecture

This application follows a Service-Oriented Architecture on the frontend to simulate a full-stack environment within a browser sandbox.

### Tech Stack
- **Frontend:** React 18, Tailwind CSS, TypeScript
- **AI:** Google Gemini API (`@google/genai`)
- **Voice:** Web Speech API (Input), SpeechSynthesis API (Output)
- **Data:** LocalStorage (Simulating MongoDB)

### Folder Structure
```
/
├── components/       # Reusable UI components
├── services/        # Business logic & API calls (Gemini, DB)
├── hooks/           # Custom React hooks (useSpeech)
├── pages/           # Route views
└── types.ts         # TypeScript definitions
```

## Setup Instructions

1. **API Key:** The application requires a valid Google Gemini API Key in `process.env.API_KEY`.
2. **Permissions:** Allow Microphone access when prompted by the browser.
3. **Browser:** Use Google Chrome, Edge, or Safari for the best Web Speech API support.

## Usage

1. **Login:** Choose "Guest User" to access the support interface.
2. **Speak:** Click the microphone icon and ask a question (e.g., "How do I reset my password?").
3. **Listen:** The AI will respond via voice and text.
4. **Admin:** Logout and log back in as "Administrator" to view the created tickets and logs.
