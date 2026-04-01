import json
import os
from sentence_transformers import SentenceTransformer
import faiss
import numpy as np

class RAGEngine:
    def __init__(self):
        self.model = SentenceTransformer('all-MiniLM-L6-v2')
        self.kb_path = os.path.join(os.path.dirname(__file__), "data/physics_kb.json")
        self._load_kb()

    def _load_kb(self):
        with open(self.kb_path, 'r') as f:
            self.kb_data = json.load(f)
        
        texts = [f"{d['topic']}: {d['laws']} {d['equations']}" for d in self.kb_data]
        embeddings = self.model.encode(texts)
        self.index = faiss.IndexFlatL2(embeddings.shape[1])
        self.index.add(np.array(embeddings).astype('float32'))

    def query(self, prompt: str):
        query_vec = self.model.encode([prompt])
        _, indices = self.index.search(np.array(query_vec).astype('float32'), 1)
        return self.kb_data[indices[0][0]]