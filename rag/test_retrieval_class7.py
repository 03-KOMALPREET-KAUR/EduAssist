import json
from pathlib import Path

import faiss
from sentence_transformers import SentenceTransformer

ROOT = Path(__file__).resolve().parent.parent
INDEX_PATH = ROOT / "rag" / "embeddings" / "science-class7.index"
METADATA_PATH = ROOT / "rag" / "embeddings" / "science-class7-metadata.json"

MODEL_NAME = "all-MiniLM-L6-v2"

def main():
    for path in (INDEX_PATH, METADATA_PATH):
        if not path.is_file():
            raise FileNotFoundError(f"Required file not found: {path}")

    index = faiss.read_index(str(INDEX_PATH))
    chunks = json.loads(METADATA_PATH.read_text(encoding="utf-8-sig"))

    if index.ntotal != len(chunks):
        raise ValueError("FAISS index and metadata counts do not match.")

    model = SentenceTransformer(MODEL_NAME)
    questions = [
        "How can we identify whether a substance is acidic or basic?",
        "What are the main components of an electric circuit?",
        "How does heat transfer from a hotter object to a colder object?",
        "How do plants prepare their own food?"
    ]

    for question in questions:
        vector = model.encode([question], convert_to_numpy=True)
        distances, indices = index.search(vector.astype("float32"), 5)

        print("\n" + "=" * 72)
        print("QUESTION:", question)

        for rank, (distance, idx) in enumerate(
            zip(distances[0], indices[0]), start=1
        ):
            if idx < 0:
                continue
            chunk = chunks[int(idx)]
            print(
                f"\n{rank}. Chapter {chunk['chapterNumber']}: "
                f"{chunk['chapterTitle']} | L2 distance: {distance:.4f}"
            )
            print(chunk["text"][:450].replace("\n", " "))

if __name__ == "__main__":
    main()
