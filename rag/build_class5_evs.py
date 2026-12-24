"""
Build the Class 5 EVS ("Our Wondrous World", The World Around Us) RAG index.

NCERT publishes this book as one PDF per chapter (eeev101.pdf ... eeev110.pdf),
so each chapter's text comes from its own file and no chapter guessing is
needed. Steps:
  1. read the text of every page (PyMuPDF), with the book's printed page numbers
  2. split each chapter into overlapping chunks (1,200 characters, 200 overlap)
  3. embed the chunks (all-MiniLM-L6-v2) and save a FAISS index + metadata

Outputs:
  rag/documents/class5-evs-fullbook.txt
  rag/documents/class5-evs-chapters.json
  rag/documents/class5-evs-chunks.json
  rag/embeddings/class5-evs.index
  rag/embeddings/class5-evs-metadata.json

Run from the NeuroConnect folder:
    python -m rag.build_class5_evs            # refuses to overwrite existing outputs
    python -m rag.build_class5_evs --force    # rebuild everything
"""

import argparse
import json
import re
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
PDF_DIR = ROOT / "data" / "learning" / "class5" / "evs" / "pdf"
DOCS = ROOT / "rag" / "documents"
EMB = ROOT / "rag" / "embeddings"

FULLBOOK = DOCS / "class5-evs-fullbook.txt"
CHAPTERS_FILE = DOCS / "class5-evs-chapters.json"
CHUNKS_FILE = DOCS / "class5-evs-chunks.json"
INDEX_FILE = EMB / "class5-evs.index"
METADATA_FILE = EMB / "class5-evs-metadata.json"

MODEL_NAME = "all-MiniLM-L6-v2"
CHUNK_SIZE = 1200
OVERLAP = 200

# From the book's contents page ("Our Wondrous World", Grade 5, Reprint 2026-27).
CHAPTERS = [
    (1, "Water — The Essence of Life", 1, "Life Around Us"),
    (2, "Journey of a River", 1, "Life Around Us"),
    (3, "The Mystery of Food", 2, "Health and Well-being"),
    (4, "Our School — A Happy Place", 2, "Health and Well-being"),
    (5, "Our Vibrant Country", 3, "Incredible India"),
    (6, "Some Unique Places", 3, "Incredible India"),
    (7, "Energy — How Things Work", 4, "Things Around Us"),
    (8, "Clothes — How Things are Made", 4, "Things Around Us"),
    (9, "Rhythms of Nature", 5, "Our Amazing Planet"),
    (10, "Earth — Our Shared Home", 5, "Our Amazing Planet"),
]


def clean(text):
    text = text.replace("­", "")              # soft hyphens
    text = re.sub(r"Reprint 20\d\d-\d\d", " ", text)  # footer on every page
    text = re.sub(r"[ \t]+", " ", text)
    text = re.sub(r"\n{3,}", "\n\n", text)
    return text.strip()


def extract():
    import fitz  # PyMuPDF

    chapters, pages_out = [], []
    book_page = 1  # the chapter PDFs run on from page 1 of the book
    for number, title, unit, unit_title in CHAPTERS:
        pdf = PDF_DIR / f"eeev1{number:02d}.pdf"
        if not pdf.is_file():
            raise FileNotFoundError(f"Missing chapter PDF: {pdf}")
        doc = fitz.open(pdf)
        start = book_page
        for page in doc:
            pages_out.append((number, book_page, clean(page.get_text("text"))))
            book_page += 1
        chapters.append({
            "chapterNumber": number,
            "title": title,
            "unit": unit,
            "unitTitle": unit_title,
            "pdf": pdf.name,
            "startPage": start,
            "endPage": book_page - 1,
        })
        doc.close()
    return chapters, pages_out


def chunk(chapters, pages):
    chunks = []
    for chapter in chapters:
        n = chapter["chapterNumber"]
        text = "\n\n".join(f"[Page {p}]\n{t}" for c, p, t in pages if c == n and t)
        step = CHUNK_SIZE - OVERLAP
        for offset in range(0, len(text), step):
            content = text[offset:offset + CHUNK_SIZE].strip()
            if not content:
                continue
            # page of this chunk = last page marker at or before the chunk start
            markers = list(re.finditer(r"\[Page (\d+)\]", text[: offset + 1]))
            first_in_chunk = re.search(r"\[Page (\d+)\]", content)
            page = int(markers[-1].group(1)) if markers else (int(first_in_chunk.group(1)) if first_in_chunk else chapter["startPage"])
            chunks.append({
                "id": f"class5-evs-chapter{n}-chunk{len(chunks) + 1}",
                "class": 5,
                "subject": "EVS",
                "chapterNumber": n,
                "chapterTitle": chapter["title"],
                "page": page,
                "source": chapter["pdf"],
                "text": content,
            })
    return chunks


def embed(chunks):
    import faiss
    import numpy as np
    from sentence_transformers import SentenceTransformer

    model = SentenceTransformer(MODEL_NAME)
    vectors = np.asarray(
        model.encode([c["text"] for c in chunks], convert_to_numpy=True, show_progress_bar=True),
        dtype=np.float32,
    )
    index = faiss.IndexFlatL2(vectors.shape[1])
    index.add(vectors)
    return index


def main():
    parser = argparse.ArgumentParser(description="Build the Class 5 EVS RAG index")
    parser.add_argument("--force", action="store_true", help="overwrite existing outputs")
    args = parser.parse_args()

    outputs = [FULLBOOK, CHAPTERS_FILE, CHUNKS_FILE, INDEX_FILE, METADATA_FILE]
    existing = [p.name for p in outputs if p.exists()]
    if existing and not args.force:
        raise FileExistsError(f"Outputs already exist ({', '.join(existing)}). Use --force to rebuild.")

    print("1/3 Reading the 10 chapter PDFs...")
    chapters, pages = extract()
    DOCS.mkdir(parents=True, exist_ok=True)
    FULLBOOK.write_text(
        "\n".join(f"--- CHAPTER {c} | PAGE {p} ---\n{t}\n" for c, p, t in pages), encoding="utf-8"
    )
    CHAPTERS_FILE.write_text(json.dumps(chapters, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")

    print("2/3 Splitting into chunks...")
    chunks = chunk(chapters, pages)
    CHUNKS_FILE.write_text(json.dumps(chunks, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")

    print(f"3/3 Embedding {len(chunks)} chunks...")
    import faiss
    index = embed(chunks)
    EMB.mkdir(parents=True, exist_ok=True)
    faiss.write_index(index, str(INDEX_FILE))
    METADATA_FILE.write_text(json.dumps(chunks, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")

    print("\nClass 5 EVS index built.")
    print(f"Pages read: {len(pages)}   Chunks: {len(chunks)}   Vectors: {index.ntotal}")
    for c in chapters:
        count = sum(1 for k in chunks if k["chapterNumber"] == c["chapterNumber"])
        print(f"  Chapter {c['chapterNumber']:>2} (pages {c['startPage']}-{c['endPage']}): {count} chunks  {c['title']}")


if __name__ == "__main__":
    main()
