# 🎙 Voice-to-Text Desktop App (Tauri + React + Deepgram)

A lightweight cross-platform **desktop application** built with **Tauri** and **React (TypeScript)** for **real-time speech-to-text transcription** using the **Deepgram API**.

---

## 🧠 Features

- 🎧 **Real-time transcription** from microphone input  
- 🪄 **Deepgram WebSocket integration** for live results  
- 🧩 **Start / Stop** recording buttons  
- ⚠️ **Error handling** for mic and API issues  
- 🧼 **Clean architecture** with a reusable React hook  
- 💻 **Cross-platform** (Windows, macOS, Linux)

---

## 🧰 Tech Stack

| Layer | Technology |
|-------|-------------|
| Desktop Framework | [Tauri](https://tauri.app) |
| Frontend | React (TypeScript + Vite) |
| Speech-to-Text API | [Deepgram WebSocket API](https://developers.deepgram.com/docs) |
| Language | TypeScript |
| Audio | MediaRecorder + Web Audio API |

---

## 📂 Project Structure

├─ src/
│ ├─ hooks/
│ │ └─ useDeepgramRecorder.ts # Core recording + Deepgram logic
│ ├─ App.tsx # UI and interaction
│ ├─ main.tsx # React entry point
│
├─ src-tauri/ # Tauri backend
│ ├─ src/main.rs # Rust entry (auto-generated)
│ ├─ tauri.conf.json # App configuration
│
├─ package.json
├─ tsconfig.json
├─ vite.config.ts
├─ .env # Deepgram API key (not committed)
└─ README.md

---

## ⚙️ Setup Instructions

### 1️⃣ Prerequisites
- [Node.js (LTS)](https://nodejs.org/)
- [Rust](https://rustup.rs/)
- [Tauri prerequisites](https://tauri.app/start/prerequisites/)
  - Windows: Visual Studio Build Tools (`Desktop development with C++`)
  - macOS: Xcode Command Line Tools
  - Linux: `libwebkit2gtk` and related dev libs

---

### 2️⃣ Installation

```bash
git clone https://github.com/<your-username>/voice-transcriber
cd voice-transcriber
npm install

3️⃣ Add Environment Variable

Create a .env file in the project root with your Deepgram API key:

VITE_DEEPGRAM_API_KEY=your_deepgram_api_key_here

4️⃣ Run in Development
npm run tauri dev


✅ This will open a native desktop window running your app.

5️⃣ Build for Production
npm run tauri build


The production-ready binary (.exe, .app, etc.) will be created in:

src-tauri/target/release/
