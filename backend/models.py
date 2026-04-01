from pydantic import BaseModel
from typing import List, Dict, Any, Optional

class SimulationConfig(BaseModel):
    concept: str
    explanation: str
    solution_steps: List[str]  # Detailed steps for numerical solving
    equations: List[str]
    parameters: Dict[str, Any]
    initial_state: Dict[str, Any]
    metadata: Dict[str, Any] # For Max Height, Range, etc.

class PromptRequest(BaseModel):
    prompt: str