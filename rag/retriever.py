from pathlib import Path
import json

import faiss
import numpy as np
from sentence_transformers import SentenceTransformer


INDEX_PATH = Path("rag/embeddings/science-class8.index")
METADATA_PATH = Path("rag/embeddings/science-class8-metadata.json")

MODEL_NAME = "all-MiniLM-L6-v2"


def load_retriever():
    print("Loading FAISS index...")

    index = faiss.read_index(str(INDEX_PATH))

    with open(METADATA_PATH, "r", encoding="utf-8") as f:
        metadata = json.load(f)

    print(f"Vectors available: {index.ntotal}")

    print("Loading embedding model...")
    model = SentenceTransformer(MODEL_NAME)

    return index, metadata, model


def search(
    query,
    index,
    metadata,
    model,
    top_k=3,
    chapter_number=None
):

    query_embedding = model.encode(
        [query],
        convert_to_numpy=True
    ).astype("float32")

    # Chapter-aware search
    if chapter_number is not None:

        chapter_ids = [
            i
            for i, chunk in enumerate(metadata)
            if chunk.get("chapterNumber") == chapter_number
        ]

        if not chapter_ids:
            return []

        # Create a temporary FAISS index containing only
        # vectors belonging to the selected chapter.
        dimension = index.d

        chapter_index = faiss.IndexFlatL2(dimension)

        chapter_vectors = np.array(
            [
                index.reconstruct(i)
                for i in chapter_ids
            ],
            dtype="float32"
        )

        chapter_index.add(chapter_vectors)

        search_k = min(top_k, len(chapter_ids))

        distances, local_indices = chapter_index.search(
            query_embedding,
            search_k
        )

        results = []

        for distance, local_index in zip(
            distances[0],
            local_indices[0]
        ):

            if local_index == -1:
                continue

            original_index = chapter_ids[local_index]
            chunk = metadata[original_index]

            results.append({
                "text": chunk["text"],
                "page": chunk["page"],
                "source": chunk["source"],
                "chapterNumber": chunk.get("chapterNumber"),
                "chapterTitle": chunk.get("chapterTitle"),
                "distance": float(distance)
            })

        return results

    # Normal full-book search
    distances, indices = index.search(
        query_embedding,
        top_k
    )

    results = []

    for distance, index_id in zip(
        distances[0],
        indices[0]
    ):

        if index_id == -1:
            continue

        chunk = metadata[index_id]

        results.append({
            "text": chunk["text"],
            "page": chunk["page"],
            "source": chunk["source"],
            "chapterNumber": chunk.get("chapterNumber"),
            "chapterTitle": chunk.get("chapterTitle"),
            "distance": float(distance)
        })

    return results


def main():

    index, metadata, model = load_retriever()

    print("\nRAG Retriever Test")
    print("=" * 60)

    while True:

        query = input(
            "\nAsk a question (type 'exit' to stop): "
        )

        if query.lower() == "exit":
            break

        chapter_input = input(
            "Chapter number (press Enter for full book): "
        ).strip()

        chapter_number = (
            int(chapter_input)
            if chapter_input
            else None
        )

        results = search(
            query,
            index,
            metadata,
            model,
            top_k=3,
            chapter_number=chapter_number
        )

        print("\nRetrieved textbook content:")
        print("=" * 60)

        for i, result in enumerate(results, start=1):

            print(f"\nResult {i}")
            print(f"Page: {result['page']}")
            print(
                f"Chapter: "
                f"{result.get('chapterNumber')} - "
                f"{result.get('chapterTitle')}"
            )
            print(
                f"Distance: "
                f"{result['distance']:.4f}"
            )
            print("-" * 60)
            print(result["text"][:1000])


if __name__ == "__main__":
    main()