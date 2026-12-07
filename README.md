<div align="center">
  <img src="frontend/public/logo.jpg" alt="TECHBOY AI Logo" width="100" style="border-radius: 24px;" />
  <h1>TECHBOY AI</h1>
  <p><em>"Your Intelligent Desktop Companion — Built for Speed, Style & Real-World Action."</em></p>
  <p><strong>Personal AI Companion — Native Windows Desktop Application</strong></p>

  <p>
    <img src="https://img.shields.io/badge/Platform-Windows%20x64-0078D6?style=for-the-badge&logo=windows&logoColor=white" alt="Windows" />
    <img src="https://img.shields.io/badge/Electron-Desktop%20App-47848F?style=for-the-badge&logo=electron&logoColor=white" alt="Electron" />
    <img src="https://img.shields.io/badge/React-19-61DAFB?style=for-the-badge&logo=react&logoColor=black" alt="React" />
    <img src="https://img.shields.io/badge/FastAPI-Backend-009688?style=for-the-badge&logo=fastapi&logoColor=white" alt="FastAPI" />
    <img src="https://img.shields.io/badge/Gemini-AI%20Engine-FF9A3C?style=for-the-badge&logo=google-gemini&logoColor=white" alt="Gemini" />
  </p>

  <p>
    A fast, 60fps <strong>Orange Liquid-Glass</strong> Personal AI Companion for Windows — built for real-world task execution, conversational workflows, and seamless desktop productivity.
  </p>
</div>

---

## 1. Downloadable Application

Instead of a web-only demo, **TECHBOY AI** is packaged as a standalone, downloadable native Windows desktop application:

- **Windows Executable (x64 Portable)**: `TECHBOY AI 1.0.0.exe`
- **Build Locally**: Run `npm run electron:build` inside `frontend/` to generate `frontend/release/TECHBOY AI 1.0.0.exe`
- **Direct Entry**: Launches straight into your Personal AI Companion with zero login gates.

---

## 2. Application Screenshots

> *Application screenshots will be added here soon.*

---

## 3. Features

| Feature | Description |
| :--- | :--- |
| 🖥️ **Native Windows App** | Packaged with Electron as a standalone downloadable `.exe` |
| 🍊 **Orange Liquid-Glass UI** | 60fps GPU-composited glassmorphism, floating `rounded-3xl` sidebar, and smooth spring animations |
| ⚙️ **ChatGPT / Gemini-Style Settings** | Tabbed Settings modal (**General**, **AI & Model**, **About & Developer**) |
| 🤖 **Real-Time SSE Streaming** | Instant token-by-token AI responses powered by Google Gemini |
| 🧠 **Agentic Workflows** | Intent classification and automated tool execution |
| 📧 **Gmail Integration** | Send emails directly from your AI companion |
| 📱 **Telegram Bot** | Trigger notifications and messages via Telegram |
| 📝 **Notes Tool** | Save and organize structured text notes |

---

## 4. Tech Stack

- **Desktop Shell**: Electron, `electron-builder` (Windows x64 portable `.exe`)
- **Frontend**: React 19, Vite 6, TypeScript, Tailwind CSS, Framer Motion, Lucide Icons
- **Backend**: FastAPI, Python 3.12, Motor (async MongoDB), JWT Auth
- **AI Layer**: Google Gemini API (`google-genai` SDK)
- **Database**: MongoDB Atlas

---

## 5. Project Structure

```text
TECHBOY-AI/
├── backend/                  # FastAPI + Gemini + Gmail/Telegram + MongoDB
│   ├── app/
│   ├── Dockerfile
│   ├── requirements.txt
│   └── .env.example
├── frontend/                 # React 19 + Vite 6 + Electron Desktop App
│   ├── electron/             # Electron main.cjs & preload.cjs
│   ├── components/           # Sidebar, ChatInput, ChatMessage, SettingsModal, SplashScreen
│   ├── services/             # apiClient, aiService, chatService
│   ├── public/               # App icons & static assets
│   ├── App.tsx
│   ├── index.html
│   └── package.json
├── docker-compose.yml
└── README.md
```

---

## 6. Future Roadmap

- [ ] **System Tray & Global Shortcut** (`Ctrl+Space` to summon TECHBOY AI anywhere on Windows)
- [ ] **Local Offline Mode** (optional local LLM fallback)
- [ ] **Voice Wake Word & Hands-Free Mode**
- [ ] **Auto-Updater** for seamless Windows `.exe` updates
- [ ] **Plugin System** for custom user workflows and desktop automations

---

## 7. Quick Start (Local Development)

### Backend
```bash
cd backend
cp .env.example .env   # Add your MongoDB & Gemini API keys
pip install -r requirements.txt
python -m uvicorn app.main:app --reload
```
*Or using Docker:* `docker-compose up -d`

### Frontend & Electron Desktop
```bash
cd frontend
npm install
npm run dev            # Starts Vite dev server at http://localhost:3000/
npm run electron:dev   # Launches the native Electron window
```

### Build Windows `.exe`
```bash
cd frontend
npm run electron:build
```

---

## 8. Contributing

### Everyone Is Welcome!

This project is built as a Personal AI Companion, and everyone is welcome to contribute improvements!

Whether you're a student, developer, or open-source contributor, you can help by:

- Adding new AI tools, workflows, or UI enhancements.
- Fixing bugs, performance issues, or broken links.
- Improving documentation and setup guides.
- Sharing ideas and reporting issues.

Every small contribution helps make **TECHBOY AI** better. Let's build something great together!

Check existing [Issues](https://github.com/chimataraghuram/TECHBOY-AI/issues) or open a Pull Request to get started.

### Contributors

<a href="https://github.com/chimataraghuram">
  <img src="https://github.com/chimataraghuram.png" width="60" style="border-radius: 50%;" alt="chimataraghuram" />
</a>

**Happy Contributing!**

---

## 9. License (Strict — No Unauthorized Copying)

**All Rights Reserved.**

- You **may** fork and submit **Pull Requests (contributions)** to this repository.
- You **may NOT** copy, redistribute, rebrand, sell, or publish this project (in whole or in part) as your own without explicit written permission from **Chimata Raghu Ram**.

---

## 10. Developer

<div align="center">
  <img src="https://github.com/chimataraghuram.png" width="110" style="border-radius: 16px;" alt="Chimata Raghu Ram" />
  <h3>CHIMATA RAGHURAM (TECHBOY)</h3>
  <p><em>Indian Student Developer · Full-Stack Developer & AI Enthusiast</em></p>

  <table>
    <tr>
      <td align="center" width="50%">
        <a href="https://www.linkedin.com/in/chimataraghuram/">
          <img src="https://img.shields.io/badge/LINKEDIN-0A66C2?style=for-the-badge&logo=linkedin&logoColor=white" alt="LinkedIn" />
        </a>
        <br />
        <strong>💼 Professional Network</strong>
        <br />
        <sub>Let's connect, share insights & discuss career opportunities</sub>
      </td>
      <td align="center" width="50%">
        <a href="https://github.com/chimataraghuram">
          <img src="https://img.shields.io/badge/GITHUB-181717?style=for-the-badge&logo=github&logoColor=white" alt="GitHub" />
        </a>
        <br />
        <strong>🐙 Open Source</strong>
        <br />
        <sub>Browse repositories, star projects & check latest commits</sub>
      </td>
    </tr>
    <tr>
      <td align="center" width="50%">
        <a href="https://chimataraghuram.github.io/">
          <img src="https://img.shields.io/badge/PORTFOLIO-5865F2?style=for-the-badge&logo=google-chrome&logoColor=white" alt="Portfolio" />
        </a>
        <br />
        <strong>🌐 Projects & Work</strong>
        <br />
        <sub>Explore my portfolio, featured builds & student projects</sub>
      </td>
      <td align="center" width="50%">
        <a href="https://github.com/sponsors/chimataraghuram">
          <img src="https://img.shields.io/badge/SPONSOR-EA4AAA?style=for-the-badge&logo=github-sponsors&logoColor=white" alt="Sponsor" />
        </a>
        <br />
        <strong>💖 Support & Fuel</strong>
        <br />
        <sub>Fuel AI builds, research & developer tools</sub>
      </td>
    </tr>
  </table>
</div>
