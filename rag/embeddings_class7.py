import json
from pathlib import Path

import faiss
import numpy as np
from sentence_transformers import SentenceTransformer

ROOT = Path(__file__).resolve().parent.parent
CHUNKS_PATH = ROOT / "rag" / "documents" / "science-class7-chunks.json"
INDEX_PATH = ROOT / "rag" / "embeddings" / "science-class7.index"
METADATA_PATH = ROOT / "rag" / "embeddings" / "science-class7-metadata.json"

MODEL_NAME = "all-MiniLM-L6-v2"

def main():
    if not CHUNKS_PATH.is_file():
        raise FileNotFoundError(f"Chunks file not found: {CHUNKS_PATH}")

    if INDEX_PATH.exists() or METADATA_PATH.exists():
        raise FileExistsError(
            "Refusing to overwrite existing Class 7 embedding outputs. "
            f"Index exists: {INDEX_PATH.exists()}; "
            f"metadata exists: {METADATA_PATH.exists()}"
        )

    chunks = json.loads(CHUNKS_PATH.read_text(encoding="utf-8-sig"))
    if not chunks:
        raise ValueError("The Class 7 chunks file is empty.")

    texts = [item["text"] for item in chunks]
    if any(not text.strip() for text in texts):
        raise ValueError("An empty text chunk was found.")

    print(f"Loading model: {MODEL_NAME}")
    model = SentenceTransformer(MODEL_NAME)

    print(f"Embedding {len(texts)} Class 7 chunks...")
    vectors = model.encode(
        texts,
        convert_to_numpy=True,
        show_progress_bar=True
    )
    vectors = np.asarray(vectors, dtype=np.float32)

    if vectors.ndim != 2 or vectors.shape[0] != len(chunks):
        raise ValueError("Embedding dimensions do not match the chunk count.")

    index = faiss.IndexFlatL2(vectors.shape[1])
    index.add(vectors)

    INDEX_PATH.parent.mkdir(parents=True, exist_ok=True)
    faiss.write_index(index, str(INDEX_PATH))

    try:
        METADATA_PATH.write_text(
            json.dumps(chunks, ensure_ascii=False, indent=2) + "\n",
            encoding="utf-8"
        )
    except Exception:
        if INDEX_PATH.exists():
            INDEX_PATH.unlink()
        raise

    print("\nClass 7 embeddings created successfully.")
    print(f"Chunks: {len(chunks)}")
    print(f"Vector dimension: {vectors.shape[1]}")
    print(f"Vectors stored: {index.ntotal}")
    print(f"FAISS index: {INDEX_PATH}")
    print(f"Metadata: {METADATA_PATH}")

if __name__ == "__main__":
    main()
