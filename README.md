# TECHBOY AI - Personal AI Companion

A native Windows desktop Personal AI Companion built with **Electron**, **React**, and **FastAPI**, featuring a 60fps **Orange Liquid-Glass** UI and real-world task execution.

## Architecture

```text
Electron Desktop App (Windows .exe)
  └─ Frontend (React 19 + Vite 6 + Tailwind CSS + Framer Motion)
       └─ FastAPI Backend → Agent Orchestrator → Gemini API
                                               → Gmail API
                                               → Telegram API
                                ↕
                          MongoDB Atlas
```

## Tech Stack
- **Desktop Shell**: Electron + `electron-builder` (portable Windows `.exe`)
- **Frontend**: React 19, Vite 6, TypeScript, Tailwind CSS, Framer Motion, Lucide Icons
- **Backend**: FastAPI, Python 3.12, Motor (async MongoDB), JWT Auth
- **AI Layer**: Google Gemini API via official `google-genai` SDK
- **Database**: MongoDB Atlas

## Features
- 🖥️ **Native Windows Desktop App**: Downloadable standalone `.exe` (`TECHBOY AI 1.0.0.exe`) with direct entry (no login gate required)
- 🍊 **60fps Orange Liquid-Glass UI**: Floating `rounded-3xl` sidebar, GPU-composited radial glows, smooth spring animations, and translucent blur
- ⚙️ **ChatGPT / Gemini-Style Settings**: Tabbed settings modal (**General**, **AI & Model**, **About & Developer**) with app version and developer info
- 🤖 **Real-Time Chat Streaming**: Server-Sent Events (SSE) for instant AI responses
- 🧠 **Agentic Workflows**: Intent classification and tool execution
- 📧 **Gmail Tool**: Send emails directly from chat
- 📱 **Telegram Bot Tool**: Send notifications via Telegram
- 📝 **Notes Tool**: Save structured text notes
- 🐳 **Dockerized Backend**: Ready for local or cloud deployment

## Quick Start

### 1. Backend
1. `cd backend`
2. Copy `.env.example` to `.env` and fill in your keys (MongoDB, Gemini, etc.)
3. `pip install -r requirements.txt`
4. `python -m uvicorn app.main:app --reload`
*Or use Docker: `docker-compose up -d` from the root directory.*

### 2. Frontend (Desktop Development Mode)
1. Make sure `backend` is running on `http://localhost:8000` (or set `VITE_API_URL`)
2. `cd frontend`
3. `npm install`
4. Start Vite dev server: `npm run dev` (runs at `http://localhost:3000/`)
5. Launch Electron desktop window: `npm run electron:dev`

### 3. Build Downloadable Windows `.exe`
```bash
cd frontend
npm run electron:build
```
The standalone Windows executable will be generated at:
`frontend/release/TECHBOY AI 1.0.0.exe`

## Developer
**Chimata Raghu Ram** — Designer & Full-Stack AI Developer
