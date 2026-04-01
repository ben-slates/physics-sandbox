# 🌌 Interactive Physics Sandbox

AI-Powered 3D Physics Engine & Numerical Solver

[![Python](https://img.shields.io/badge/Python-3.10%2B-blue.svg)](https://www.python.org/)
[![License](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)

The Interactive Physics Sandbox is a production-ready platform designed for engineering students and physics enthusiasts. It bridges the gap between static textbook equations and dynamic exploration by converting natural language prompts into real-time, interactive 3D simulations.

## 🚀 Core Features

- **Prompt-to-Simulation**: Type any physics concept (e.g., "Projectile motion at 25m/s, 45°") and receive a functional 3D model.
- **Agentic RAG Architecture**: A three-agent pipeline (Research, Generate, Validate) ensures physical accuracy.
- **Numerical Solver**: Unlike standard LLMs, this system breaks down physics problems into actual calculation steps shown in a dedicated UI.
- **Real-Time Manipulation**: Adjust gravity, mass, velocity, and angles via sidebars and watch the 3D scene update at 60 FPS.
- **Collapsible UI**: Modern, glass-morphism sidebars for a focused "Sandbox" experience.

## 🛠 Technical Architecture

- **Backend**: FastAPI (Python) with Async Agentic workflows.
- **AI Model**: Google Gemini (gemma-3-27b-it) via the GenAI Python SDK.
- **Frontend**: React + Vite + Three.js (React Three Fiber).
- **State Management**: Zustand (Global simulation state).
- **RAG System**: Local JSON Knowledge Base + Vector Similarity Search.
- **Styling**: TailwindCSS + Lucide Icons.

## 📂 Project Structure

```
┌──(ben㉿kali)-[~/Desktop/bbp/physics-sandbox]
└─$ tree
.
├── backend
│   ├── agents
│   │   ├── generation_agent.py
│   │   ├── __init__.py
│   │   ├── research_agent.py
│   │   └── validation_agent.py
│   ├── data
│   │   └── physics_kb.json
│   ├── main.py
│   ├── models.py
│   ├── __pycache__
│   │   └── main.cpython-313.pyc
│   └── rag_engine.py
├── frontend
│   ├── index.html
│   ├── package.json
│   ├── package-lock.json
│   ├── src
│   │   ├── App.jsx
│   │   ├── components
│   │   │   ├── Controls.jsx
│   │   │   ├── Scene.jsx
│   │   │   └── UI.jsx
│   │   ├── index.css
│   │   ├── main.jsx
│   │   ├── simulations
│   │   │   └── PhysicsObject.jsx
│   │   └── store
│   │       └── useStore.js
│   └── vite.config.js
├── package-lock.json
└── README.md

10 directories, 23 files
```

## ⚡ Setup & Installation

### 1. Prerequisites

- Python 3.10+
- Node.js 18+
- Google Gemini API Key (Get it [here](https://makersuite.google.com/app/apikey))

### 2. Environment Configuration

Create a `.env` file in the root folder:

```bash
GEMINI_API_KEY=your_actual_google_api_key_here
PORT=8000
```

### 3. Backend Setup

```bash
cd backend
# Create virtual environment
python -m venv venv
source venv/bin/activate  # Windows: venv\Scripts\activate

# Install dependencies
pip install fastapi uvicorn google-genai sentence-transformers faiss-cpu python-dotenv pydantic

# Run the server
python main.py
```

### 4. Frontend Setup

```bash
cd frontend
# Install dependencies
npm install three @react-three/fiber @react-three/drei zustand axios lucide-react

# Install Tailwind
npm install -D tailwindcss postcss autoprefixer
npx tailwindcss init -p

# Start the dev server
npm run dev
```

## 📖 Usage Guide

1.  Open your browser to `http://localhost:5173`.
2.  **Left Sidebar**: Enter a physics problem. Example: "A ball is launched from a 10m height at 15m/s horizontally. Solve for landing time."
3.  **Solve & Simulate**: Click the button to trigger the Agentic Pipeline.
4.  **Analysis**: Review the Numerical Solution steps and the 3D Axes (Red=X, Green=Y).
5.  **Experiment**: Use the Right Sidebar to change gravity or velocity in real-time to see how the trajectory breaks or expands.

## ⚖️ Physics Engine Details

The simulation uses Euler Integration for real-time performance:

-   **X-Axis**: Constant velocity horizontal motion.
-   **Y-Axis**: Accelerating vertical motion (Gravity).
-   **Collision**: Detection at `Y=0.2` (Ball radius) with a restitution coefficient (Bounce) of `0.6`.

## 🛡 Security & Performance

-   **Input Validation**: The Validation Agent prevents "physics explosions" by capping gravity and velocity values.
-   **Latency**: End-to-end response (RAG + Gemini + Validation) is optimized to under 3 seconds.
-   **API Security**: Environment variables ensure API keys are never hardcoded.

## Author

Muhamad Umer Farooq

## License

MIT License

---

[![Built-by](https://img.shields.io/badge/BUILT_BY-BEN-green.svg)](https://opensource.org/B/BEN)
