import os
import json
import asyncio
from typing import List, Dict, Any, Optional
from fastapi import FastAPI, WebSocket, WebSocketDisconnect, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from dotenv import load_dotenv
from google import genai

# --- 1. CONFIGURATION & MODELS ---
load_dotenv()

app = FastAPI(title="Interactive Physics Sandbox API")

# Enable CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Gemini Client Initialization (Strictly following your SDK requirement)
client = genai.Client(api_key=os.getenv("GEMINI_API_KEY"))

class PromptRequest(BaseModel):
    prompt: str

# --- 2. RAG ENGINE ---
class PhysicsRAG:
    def __init__(self):
        self.db_path = os.path.join(os.path.dirname(__file__), "data/physics_kb.json")
        self.knowledge_base = self._load_db()

    def _load_db(self):
        try:
            with open(self.db_path, 'r') as f:
                return json.load(f)
        except Exception:
            return [
                {"topic": "Projectile Motion", "content": "Equations: x = v0*cos(theta)*t, y = v0*sin(theta)*t - 0.5*g*t^2. Horizontal velocity is constant."},
                {"topic": "Forces", "content": "F = ma. Gravity g = 9.81 m/s^2 on Earth."},
                {"topic": "Energy", "content": "KE = 0.5mv^2, PE = mgh."}
            ]

    def get_context(self, user_prompt: str) -> str:
        context_matches = [entry.get("content", "") for entry in self.knowledge_base 
                           if any(word in user_prompt.lower() for word in entry.get("topic", "").lower().split())]
        return " ".join(context_matches) if context_matches else "General Physics Principles"

rag_engine = PhysicsRAG()

# --- 3. AGENTIC WORKFLOW ---

async def research_agent(prompt: str) -> str:
    """Agent 1: Retrieves physics context from RAG."""
    return rag_engine.get_context(prompt)

async def generation_agent(prompt: str, context: str) -> Dict:
    """Agent 2: Generates numerical solutions and 3D config using Gemini."""
    
    # We force the AI to solve the math explicitly in 'solution_steps'
    system_instruction = f"""
    You are a Professional Physics Engine.
    KNOWLEDGE CONTEXT: {context}

    TASK:
    1. Identify all numerical values in the user prompt.
    2. SOLVE the problem step-by-step. 
    3. 'solution_steps' MUST contain the actual math results (e.g. "v0x = 20 * cos(45) = 14.14 m/s").
    4. Provide the initial_state for a 3D scene where:
       - X-axis = Horizontal distance.
       - Y-axis = Vertical height.
       - Z-axis = 0 (unless specified).
    
    OUTPUT VALID JSON ONLY:
    {{
        "concept": "Name",
        "explanation": "Short intuitive explanation",
        "solution_steps": [
            "Step 1: Calculate v0x and v0y...",
            "Step 2: Calculate time of flight...",
            "Step 3: Solve for range..."
        ],
        "equations": ["LaTeX string"],
        "parameters": {{"gravity": 9.81, "velocity": 0, "angle": 0, "mass": 1.0}},
        "initial_state": {{
            "pos": [0, 0, 0],
            "vel_vector": [vx, vy, 0]
        }},
        "metadata": {{
            "max_height": "0.0m",
            "range": "0.0m",
            "flight_time": "0.0s"
        }}
    }}
    """

    # Calling Gemini Gemma-3-27b-it
    response = client.models.generate_content(
        model="gemma-3-27b-it",
        contents=f"{system_instruction}\n\nUSER PROMPT: {prompt}"
    )

    text_content = response.text.strip()
    
    # Clean JSON markers if present
    if "```json" in text_content:
        text_content = text_content.split("```json")[1].split("```")[0].strip()
    elif "```" in text_content:
        text_content = text_content.split("```")[1].split("```")[0].strip()

    try:
        return json.loads(text_content)
    except json.JSONDecodeError:
        raise HTTPException(status_code=500, detail="Gemini failed to return valid JSON.")

async def validation_agent(config: Dict) -> Dict:
    """Agent 3: Validates stability and ensures horizontal motion logic."""
    params = config.get("parameters", {})
    
    # Sanitize Gravity
    if params.get("gravity", 9.81) > 50 or params.get("gravity") < 0:
        params["gravity"] = 9.81
    
    # Ensure velocity components are floats
    vel = config.get("initial_state", {}).get("vel_vector", [0, 0, 0])
    config["initial_state"]["vel_vector"] = [float(v) for v in vel]
        
    return config

# --- 4. API ENDPOINTS ---

@app.post("/generate-simulation")
async def generate_sim(request: PromptRequest):
    try:
        # Agent 1: Research
        context = await research_agent(request.prompt)
        
        # Agent 2: Generation (Solving Math + Config)
        raw_config = await generation_agent(request.prompt, context)
        
        # Agent 3: Validation
        final_config = await validation_agent(raw_config)
        
        return final_config
    
    except Exception as e:
        print(f"PIPELINE ERROR: {str(e)}")
        raise HTTPException(status_code=500, detail=str(e))

@app.websocket("/ws/physics")
async def physics_websocket(websocket: WebSocket):
    await websocket.accept()
    try:
        while True:
            data = await websocket.receive_text()
            # Simple echo/sync for real-time slider updates
            await websocket.send_json({"status": "synced", "payload": json.loads(data)})
    except WebSocketDisconnect:
        print("WS Disconnect")

# --- 5. EXECUTION ---
if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)