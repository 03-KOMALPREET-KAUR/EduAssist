from pathlib import Path
import json
import faiss
import numpy as np
from sentence_transformers import SentenceTransformer

CHUNKS_PATH = Path("rag/documents/science-class8-chunks.json")
INDEX_PATH = Path("rag/embeddings/science-class8.index")
METADATA_PATH = Path("rag/embeddings/science-class8-metadata.json")

MODEL_NAME = "all-MiniLM-L6-v2"


def main():
    print("Loading chunks...")

    with open(CHUNKS_PATH, "r", encoding="utf-8") as f:
        chunks = json.load(f)

    print(f"Chunks loaded: {len(chunks)}")

    print("Loading embedding model...")

    model = SentenceTransformer(MODEL_NAME)

    texts = [chunk["text"] for chunk in chunks]

    print("Creating embeddings...")

    embeddings = model.encode(
        texts,
        show_progress_bar=True,
        convert_to_numpy=True
    )

    embeddings = embeddings.astype("float32")

    print(f"Embedding shape: {embeddings.shape}")

    dimension = embeddings.shape[1]

    index = faiss.IndexFlatL2(dimension)
    index.add(embeddings)

    INDEX_PATH.parent.mkdir(parents=True, exist_ok=True)

    faiss.write_index(index, str(INDEX_PATH))

    with open(METADATA_PATH, "w", encoding="utf-8") as f:
        json.dump(chunks, f, indent=2, ensure_ascii=False)

    print("\nEmbeddings created successfully!")
    print(f"Vector dimension: {dimension}")
    print(f"Vectors stored: {index.ntotal}")
    print(f"FAISS index: {INDEX_PATH}")
    print(f"Metadata: {METADATA_PATH}")


if __name__ == "__main__":
    main()