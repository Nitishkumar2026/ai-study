# AI Study Assistant - Professional Pack

Transform your study material into summaries, key insights, and interactive quizzes in seconds.

## 🚀 Getting Started

### 1. Backend Setup
1. Open the `server` folder.
2. Create a `.env` file and add your OpenAI Key:
   ```
   OPENAI_API_KEY=your_key_here
   PORT=3000
   ```
3. Run the server:
   ```bash
   npm install
   node index.js
   ```

### 2. Frontend Setup
1. Open the `client` folder.
2. Run the development server:
   ```bash
   npm install
   npm run dev
   ```
3. Open `http://localhost:5173` in your browser.

## 🛠️ Tech Stack
- **Frontend**: React 19, Vite, Tailwind CSS v4, Framer Motion, Lucide Icons.
- **Backend**: Node.js, Express, OpenAI API.
- **AI Model**: GPT-4o-mini (Optimized for speed/cost).

## ✨ Features
- **Glassmorphic UI**: Premium dark-mode aesthetic.
- **Tabbed Results**: Switch between Summary, Key Points, and Quiz.
- **Persistence**: Your history is saved in LocalStorage.
- **Interactive UI**: Smooth animations and loading states.
