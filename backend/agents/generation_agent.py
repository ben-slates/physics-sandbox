import os
import json
from google import genai
from dotenv import load_dotenv

load_dotenv(os.path.join(os.path.dirname(__file__), '../../.env'))

client = genai.Client(api_key=os.getenv("GEMINI_API_KEY"))

class GenerationAgent:
    async def generate(self, prompt: str, context: str):
        prompt_template = f"""
        System: You are an expert Physics Engine & Tutor.
        Knowledge Context: {context}
        
        Task: 
        1. If the user asks a numerical question, solve it step-by-step.
        2. Generate a 3D simulation config JSON.
        
        Requirements for JSON:
        - explanation: 'Why' this happens.
        - solution_steps: Array of strings showing the calculation steps.
        - parameters: Sliders for the UI (velocity, angle, gravity, mass, etc).
        - initial_state: 3D position [x, y, z] and velocity [vx, vy, vz].
        - metadata: Predicted "max_height", "range", and "flight_time".

        JSON Format:
        {{
            "concept": "Name",
            "explanation": "...",
            "solution_steps": ["Step 1: ...", "Step 2: ..."],
            "equations": ["LaTeX here"],
            "parameters": {{"gravity": 9.8, "velocity": 20, "angle": 45}},
            "initial_state": {{"pos": [0,0,0], "vel": [14.1, 14.1, 0]}},
            "metadata": {{"max_height": 10.2, "range": 40.7, "flight_time": 2.8}}
        }}
        User Prompt: {prompt}
        Only return valid JSON.
        """
        
        response = client.models.generate_content(
            model="gemma-3-27b-it",
            contents=prompt_template
        )
        
        return json.loads(response.text.strip().replace("```json", "").replace("```", ""))