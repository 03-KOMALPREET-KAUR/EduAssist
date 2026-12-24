"""
Class 5 EVS retriever: chapter-aware search over the Class 5 index, using the
same hybrid ranking as Class 7 (vector meaning + keyword/definition matching).
"""

import json
from pathlib import Path

import faiss
import numpy as np
from sentence_transformers import SentenceTransformer

from .retriever_class7 import GLOBAL_CANDIDATES, _hybrid_rank

ROOT = Path(__file__).resolve().parent.parent
INDEX_PATH = ROOT / "rag" / "embeddings" / "class5-evs.index"
METADATA_PATH = ROOT / "rag" / "embeddings" / "class5-evs-metadata.json"

MODEL_NAME = "all-MiniLM-L6-v2"


def load_retriever():
    if not INDEX_PATH.is_file() or not METADATA_PATH.is_file():
        raise FileNotFoundError("Class 5 EVS index not found. Run: python -m rag.build_class5_evs")

    index = faiss.read_index(str(INDEX_PATH))
    metadata = json.loads(METADATA_PATH.read_text(encoding="utf-8"))
    if index.ntotal != len(metadata):
        raise ValueError(f"Index/metadata mismatch: {index.ntotal} vectors, {len(metadata)} records")

    return index, metadata, SentenceTransformer(MODEL_NAME)


def search(query, index, metadata, model, top_k=3, chapter_number=None):
    query = query.strip()
    if not query:
        return []

    query_embedding = model.encode([query], convert_to_numpy=True).astype("float32")

    if chapter_number is not None:
        chapter_ids = [
            i for i, chunk in enumerate(metadata)
            if chunk.get("class") == 5 and chunk.get("chapterNumber") == chapter_number
        ]
        if not chapter_ids:
            return []
        chapter_index = faiss.IndexFlatL2(index.d)
        chapter_index.add(np.asarray([index.reconstruct(i) for i in chapter_ids], dtype="float32"))
        # A chapter is small, so rank every passage in it.
        distances, local = chapter_index.search(query_embedding, len(chapter_ids))
        candidates = [
            (metadata[chapter_ids[j]], d) for d, j in zip(distances[0], local[0]) if j >= 0
        ]
        return _hybrid_rank(query, candidates, top_k)

    distances, ids = index.search(query_embedding, min(max(top_k, GLOBAL_CANDIDATES), index.ntotal))
    candidates = [(metadata[i], d) for d, i in zip(distances[0], ids[0]) if i >= 0]
    return _hybrid_rank(query, candidates, top_k)
