import json
from pathlib import Path

from sentence_transformers import SentenceTransformer
import numpy as np

ROOT = Path(__file__).resolve().parent.parent
METADATA_PATH = ROOT / "rag" / "embeddings" / "science-class7-metadata.json"
MODEL_NAME = "all-MiniLM-L6-v2"

def main():
    chunks = json.loads(METADATA_PATH.read_text(encoding="utf-8-sig"))
    model = SentenceTransformer(MODEL_NAME)

    tests = [
        (2, "How do litmus papers identify acids and bases?"),
        (3, "What are the components of a simple electric circuit?"),
        (7, "Explain conduction, convection, and radiation."),
        (10, "How do green leaves prepare food using sunlight?")
    ]

    for chapter_number, question in tests:
        selected = [
            item for item in chunks
            if item["chapterNumber"] == chapter_number
        ]
        vectors = model.encode(
            [item["text"] for item in selected],
            convert_to_numpy=True,
            normalize_embeddings=True
        )
        query = model.encode(
            [question],
            convert_to_numpy=True,
            normalize_embeddings=True
        )
        scores = vectors @ query[0]
        best_indices = np.argsort(scores)[::-1][:3]

        print("\n" + "=" * 65)
        print("SELECTED CHAPTER:", chapter_number)
        print("QUESTION:", question)

        for rank, idx in enumerate(best_indices, start=1):
            item = selected[int(idx)]
            print(
                f"\n{rank}. Chapter {item['chapterNumber']}: "
                f"{item['chapterTitle']} | Similarity: {scores[idx]:.4f}"
            )
            print(item["text"][:350].replace("\n", " "))

if __name__ == "__main__":
    main()
