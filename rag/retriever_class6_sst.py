from pathlib import Path
import json

import faiss
import numpy as np
from sentence_transformers import SentenceTransformer

INDEX_PATH = Path("rag/embeddings/class6-sst.index")
METADATA_PATH = Path("rag/embeddings/class6-sst-metadata.json")
MODEL_NAME = "all-MiniLM-L6-v2"


def load_retriever():
    if not INDEX_PATH.is_file():
        raise FileNotFoundError(f"Class 6 SST index not found: {INDEX_PATH}")

    if not METADATA_PATH.is_file():
        raise FileNotFoundError(f"Class 6 SST metadata not found: {METADATA_PATH}")

    index = faiss.read_index(str(INDEX_PATH))

    with METADATA_PATH.open("r", encoding="utf-8") as file:
        metadata = json.load(file)

    if index.ntotal != len(metadata):
        raise ValueError(
            f"Index/metadata mismatch: {index.ntotal} vectors, "
            f"{len(metadata)} metadata records"
        )

    if any(item.get("class") != 6 for item in metadata):
        raise ValueError("Non-Class-6 metadata found in the Class 6 index.")

    if index.d != 384:
        raise ValueError(f"Unexpected embedding dimensions: {index.d}")

    model = SentenceTransformer(MODEL_NAME)
    return index, metadata, model


def search(query, index, metadata, model, top_k=3, chapter_number=None):
    query = query.strip()

    if not query or top_k < 1:
        return []

    query_embedding = model.encode(
        [query],
        convert_to_numpy=True
    ).astype("float32")

    faiss.normalize_L2(query_embedding)

    if chapter_number is None:
        candidate_ids = list(range(len(metadata)))
        search_index = index
    else:
        candidate_ids = [
            i for i, chunk in enumerate(metadata)
            if chunk.get("chapterNumber") == chapter_number
            and chunk.get("class") == 6
        ]

        if not candidate_ids:
            return []

        search_index = faiss.IndexFlatIP(index.d)
        chapter_vectors = np.asarray(
            [index.reconstruct(i) for i in candidate_ids],
            dtype="float32"
        )
        search_index.add(chapter_vectors)

    scores, local_indices = search_index.search(
        query_embedding,
        min(top_k, search_index.ntotal)
    )

    results = []

    for score, local_index in zip(scores[0], local_indices[0]):
        if local_index < 0:
            continue

        metadata_id = candidate_ids[local_index]
        chunk = metadata[metadata_id]

        results.append({
            "text": chunk["text"],
            "page": chunk.get("page"),
            "source": "Class 6 Social Science textbook",
            "chapterNumber": chunk.get("chapterNumber"),
            "chapterTitle": chunk.get("chapterTitle"),
            "score": float(score)
        })

    return results
