from pathlib import Path
import json
import re

import faiss
import numpy as np
from sentence_transformers import SentenceTransformer


INDEX_PATH = Path("rag/embeddings/science-class7.index")
METADATA_PATH = Path("rag/embeddings/science-class7-metadata.json")

MODEL_NAME = "all-MiniLM-L6-v2"


def load_retriever():
    if not INDEX_PATH.exists():
        raise FileNotFoundError(f"Class 7 index not found: {INDEX_PATH}")

    if not METADATA_PATH.exists():
        raise FileNotFoundError(f"Class 7 metadata not found: {METADATA_PATH}")

    index = faiss.read_index(str(INDEX_PATH))

    with METADATA_PATH.open("r", encoding="utf-8") as f:
        metadata = json.load(f)

    if index.ntotal != len(metadata):
        raise ValueError(
            f"Index/metadata mismatch: {index.ntotal} vectors, "
            f"{len(metadata)} metadata records"
        )

    model = SentenceTransformer(MODEL_NAME)
    return index, metadata, model


STOP_WORDS = {
    "what", "where", "when", "which", "who", "why", "how", "the", "is", "are",
    "was", "were", "a", "an", "of", "to", "in", "on", "for", "and", "or",
    "does", "do", "did", "can", "explain", "tell", "me", "about", "please",
    "define", "give", "describe", "with", "from", "this", "that", "these",
    "those", "its", "it", "be", "by", "as", "happen", "happens", "meant",
    "mean", "means", "example", "examples", "some", "any",
}

# Sentences that define or name something ("... is called ...", "... forms an ...").
DEFINITION = re.compile(
    r"\b(is|are) called\b|\bis known as\b|\bare known as\b|\bis defined as\b"
    r"|\bforms? an?\b|\bis a (simple|kind|type|device|process|material|substance)\b|\bmeans\b",
    re.IGNORECASE,
)

# How many vector matches to re-rank when searching the whole book.
GLOBAL_CANDIDATES = 40
# Rank-fusion constant: larger values flatten differences between ranks.
RRF_K = 10
# Extra weight for the raw keyword score, so an exact definition can rise to the top.
KEYWORD_WEIGHT = 0.03


def _stem(word):
    word = word.lower()
    if len(word) > 7 and word.endswith("ical"):  # electrical -> electric
        return word[:-2]
    for suffix in ("ies", "es", "s", "al"):
        if len(word) > len(suffix) + 3 and word.endswith(suffix):
            return word[: -len(suffix)]
    return word


def _terms(query):
    return {
        _stem(word)
        for word in re.findall(r"[a-zA-Z]+", query)
        if len(word) > 2 and word.lower() not in STOP_WORDS
    }


def _phrase_pattern(query):
    """The question's important words in order, e.g. "electric circuit" -> electric\\w* circuit\\w*."""
    words = [
        _stem(word)
        for word in re.findall(r"[a-zA-Z]+", query)
        if len(word) > 2 and word.lower() not in STOP_WORDS
    ]
    if not words:
        return None
    return r"\s+".join(re.escape(word) + r"\w*" for word in words)


def _keyword_score(terms, text, phrase=None):
    """How well a passage matches the question's important words."""
    if not terms:
        return 0.0

    # Strongest signal: the passage defines exactly what was asked
    # ("... forms an electrical circuit", "An electric circuit is ...").
    if phrase:
        defines_it = re.search(
            r"\b(is called|are called|is known as|are known as|is defined as|forms?)\s+(an?\s+|the\s+|its\s+)?"
            + phrase + r"\b"
            + r"|\b(an?\s+|the\s+)?" + phrase + r"\s+(is|are|means)\s+(an?|the)\b",
            text,
            re.IGNORECASE,
        )
        if defines_it:
            return 4.0

    words = [_stem(word) for word in re.findall(r"[a-zA-Z]+", text)]
    present = terms.intersection(words)
    score = len(present) / len(terms)

    # Bonus when a sentence both defines something and uses the question's words.
    for sentence in re.split(r"(?<=[.!?])\s+", text):
        if not DEFINITION.search(sentence):
            continue
        sentence_terms = terms.intersection(_stem(w) for w in re.findall(r"[a-zA-Z]+", sentence))
        if len(sentence_terms) == len(terms):
            score += 1.0
            break
        if sentence_terms:
            score += 0.4 * len(sentence_terms) / len(terms)

    return score


def _result(chunk, distance):
    return {
        "text": chunk["text"],
        "page": chunk.get("page"),
        "source": chunk.get("source"),
        "chapterNumber": chunk.get("chapterNumber"),
        "chapterTitle": chunk.get("chapterTitle"),
        "distance": float(distance)
    }


def _hybrid_rank(query, candidates, top_k):
    """
    Combine meaning-based (vector) ranking with keyword ranking using
    reciprocal rank fusion, so a passage that uses the exact words of the
    question (such as a definition) is not missed by the vector search.

    candidates: list of (metadata_chunk, vector_distance), nearest first.
    """
    terms = _terms(query)
    phrase = _phrase_pattern(query)
    keyword_scores = [_keyword_score(terms, chunk["text"], phrase) for chunk, _ in candidates]
    keyword_order = sorted(range(len(candidates)), key=lambda i: keyword_scores[i], reverse=True)
    keyword_rank = {i: rank for rank, i in enumerate(keyword_order)}

    fused = []
    for vector_rank, (chunk, distance) in enumerate(candidates):
        score = 1 / (RRF_K + vector_rank)
        if keyword_scores[vector_rank] > 0:
            score += 1 / (RRF_K + keyword_rank[vector_rank])
            # Strong keyword evidence (e.g. an exact definition) also counts directly.
            score += KEYWORD_WEIGHT * keyword_scores[vector_rank]
        fused.append((score, chunk, distance))

    fused.sort(key=lambda item: item[0], reverse=True)
    return [_result(chunk, distance) for _, chunk, distance in fused[:top_k]]


def search(query, index, metadata, model, top_k=3, chapter_number=None):
    query = query.strip()

    if not query:
        return []

    query_embedding = model.encode(
        [query],
        convert_to_numpy=True
    ).astype("float32")

    if chapter_number is not None:
        chapter_ids = [
            i for i, chunk in enumerate(metadata)
            if chunk.get("chapterNumber") == chapter_number
            and chunk.get("class") == 7
        ]

        if not chapter_ids:
            return []

        chapter_index = faiss.IndexFlatL2(index.d)
        chapter_vectors = np.asarray(
            [index.reconstruct(i) for i in chapter_ids],
            dtype="float32"
        )
        chapter_index.add(chapter_vectors)

        # A chapter is small, so rank every passage in it.
        distances, local_indices = chapter_index.search(query_embedding, len(chapter_ids))

        candidates = [
            (metadata[chapter_ids[local_index]], distance)
            for distance, local_index in zip(distances[0], local_indices[0])
            if local_index >= 0
        ]
        return _hybrid_rank(query, candidates, top_k)

    distances, indices = index.search(
        query_embedding,
        min(max(top_k, GLOBAL_CANDIDATES), index.ntotal)
    )

    candidates = [
        (metadata[index_id], distance)
        for distance, index_id in zip(distances[0], indices[0])
        if index_id >= 0 and metadata[index_id].get("class") == 7
    ]
    return _hybrid_rank(query, candidates, top_k)
