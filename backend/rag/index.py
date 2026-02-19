import json
import faiss
from sentence_transformers import SentenceTransformer
import numpy as np

def build_index(corpus_path: str, index_path: str):
    with open(corpus_path, 'r') as f:
        corpus = json.load(f)
        
    texts = [f"{item['error_type']} {item['error_msg']}" for item in corpus]
    
    model = SentenceTransformer("all-MiniLM-L6-v2")
    embeddings = model.encode(texts)
    
    d = embeddings.shape[1]
    index = faiss.IndexFlatL2(d)
    index.add(embeddings)
    
    faiss.write_index(index, index_path)

def query_index(query: str, index_path: str, k: int = 3):
    index = faiss.read_index(index_path)
    model = SentenceTransformer("all-MiniLM-L6-v2")
    q_emb = model.encode([query])
    
    D, I = index.search(q_emb, k)
    return I[0].tolist()
