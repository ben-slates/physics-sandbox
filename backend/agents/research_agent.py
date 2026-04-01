from rag_engine import RAGEngine

class ResearchAgent:
    def __init__(self):
        self.rag = RAGEngine()

    def get_context(self, prompt: str):
        knowledge = self.rag.query(prompt)
        return f"Physics Laws: {knowledge['laws']}. Equations: {knowledge['equations']}"