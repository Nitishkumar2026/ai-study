# 🛠️ AI STUDY ASSISTANT - SETUP GUIDE

Follow these steps to get your **Luminescent AI Study Assistant** up and running on your local machine.

---

## 📋 Prerequisites
Before you start, ensure you have the following installed:
- **Node.js** (v18.x or higher)
- **npm** (comes with Node.js)
- A **Groq API Key** (Get it at [console.groq.com](https://console.groq.com/)) or an **OpenAI API Key**.

---

## 🚀 Quick Start (Automated)
If you are on Windows, you can use the built-in automation script:
1. Double-click the `LAUNCH_STUDY_ASSISTANT.bat` file in the root directory.
2. It will automatically install dependencies and start both the server and client.

---

## ⚙️ Manual Setup (Step-by-Step)

### 1. Backend Configuration
1. Open the `server` folder.
2. Create a file named `.env` (if not already there).
3. Add your API key:
   ```env
   GROQ_API_KEY=your_api_key_here
   PORT=3000
   MODEL_NAME=llama-3.3-70b-versatile
   ```
4. Install dependencies and start the server:
   ```bash
   cd server
   npm install
   node index.js
   ```

### 2. Frontend Configuration
1. Open a new terminal and navigate to the `client` folder.
2. Install dependencies:
   ```bash
   cd client
   npm install
   ```
3. Start the development server:
   ```bash
   npm run dev
   ```
4. Open [http://localhost:5173](http://localhost:5173) in your browser.

---

## 🛠️ Troubleshooting

### Common Issues:
- **"Engine Offline" Error**: Make sure your `.env` file in the `server` folder has a valid API key.
- **Port Conflict**: If port 3000 or 5173 is already in use, you can change them in `server/index.js` or `client/vite.config.js`.
- **Mermaid Diagrams not showing**: Ensure you have run `npm install` in the `client` folder to install the `mermaid` library.

---

## 🗺️ Resource & Feature Map (Where everything comes from)

If you are wondering where each feature is located and how it works, here is the step-by-step breakdown:

### 1. The "Intelligence" (AI Brain)
- **Source**: **Groq Cloud API** (Llama-3 model).
- **Location**: `server/index.js`
- **How it works**: The backend sends your notes to Groq with a special "System Prompt" that tells the AI to generate a JSON study pack.

### 2. The "Visuals" (UI & Design)
- **Source**: **Tailwind CSS v4** + **Framer Motion**.
- **Location**: `client/src/index.css` and `client/src/App.jsx`.
- **How it works**: Glassmorphic panels and dark-mode gradients are styled using Tailwind's latest utility classes. Animations are powered by Framer Motion.

### 3. The "Mind Map" (Flowcharts)
- **Source**: **Mermaid.js**.
- **Location**: `client/src/components/MindMap.jsx`.
- **How it works**: The AI provides a "Mermaid syntax" string (e.g., `graph TD; A-->B`), which this component renders into a beautiful interactive diagram.

### 4. The "Study Pack" (PDF Download)
- **Source**: **jsPDF**.
- **Location**: The `downloadPDF` function inside `client/src/App.jsx`.
- **How it works**: It takes the AI-generated data and draws it onto a PDF document locally in your browser.

### 5. The "History" (Auto-Save)
- **Source**: **Browser LocalStorage**.
- **Location**: `useEffect` and `saveToHistory` inside `client/src/App.jsx`.
- **How it works**: Every time you generate a pack, it is saved on your computer's browser memory so you don't lose it if you refresh the page.

### 6. Icons & Illustrations
- **Source**: **Lucide React**.
- **Location**: Used throughout all components in `client/src/components/`.

---

## 📁 Project Structure (File Map)
- **`App.jsx`**: Controls the "Brain" of the frontend (State, API calls).
- **`StudyEngine.jsx`**: The input box where you paste notes.
- **`Roadmap.jsx`**: Displays the step-by-step learning path.
- **`index.js` (Server)**: The bridge between your computer and the AI.

---
**Happy Studying!** 🎓
