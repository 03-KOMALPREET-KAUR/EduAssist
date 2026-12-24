from pathlib import Path
import json
import re


INPUT_PATH = Path("rag/documents/science-class8-ocr.txt")
CHAPTERS_PATH = Path("rag/documents/science-class8-chapters.json")
OUTPUT_PATH = Path("rag/documents/science-class8-chunks.json")

CHUNK_SIZE = 1200
CHUNK_OVERLAP = 200


def load_pages():
    text = INPUT_PATH.read_text(encoding="utf-8")

    pattern = r"--- PAGE (\d+) ---\n(.*?)(?=\n--- PAGE \d+ ---|\Z)"

    matches = re.findall(pattern, text, re.DOTALL)

    pages = []

    for page_number, page_text in matches:
        page_text = page_text.strip()

        if page_text:
            pages.append({
                "page": int(page_number),
                "text": page_text
            })

    return pages


def load_chapters():
    return json.loads(
        CHAPTERS_PATH.read_text(encoding="utf-8")
    )


def get_chapter(page_number, chapters):
    for chapter in chapters:
        if chapter["pdfStartPage"] <= page_number <= chapter["pdfEndPage"]:
            return chapter

    return None


def create_chunks(pages, chapters):
    chunks = []

    for page in pages:

        chapter = get_chapter(
            page["page"],
            chapters
        )

        text = page["text"]
        start = 0

        while start < len(text):

            end = start + CHUNK_SIZE

            chunk_text = text[start:end].strip()

            if chunk_text:

                chunk = {
                    "id": (
                        f"science-class8-page-{page['page']}"
                        f"-chunk-{len(chunks) + 1}"
                    ),
                    "text": chunk_text,
                    "page": page["page"],
                    "class": 8,
                    "subject": "Science",
                    "source": "science-class8.pdf"
                }

                if chapter:
                    chunk["chapterNumber"] = chapter["chapterNumber"]
                    chunk["chapterTitle"] = chapter["title"]

                chunks.append(chunk)

            if end >= len(text):
                break

            start += CHUNK_SIZE - CHUNK_OVERLAP

    return chunks


def main():

    if not INPUT_PATH.exists():
        print(f"Input file not found: {INPUT_PATH}")
        return

    if not CHAPTERS_PATH.exists():
        print(f"Chapter file not found: {CHAPTERS_PATH}")
        return

    print("Loading full-book OCR text...")

    pages = load_pages()
    chapters = load_chapters()

    print(f"Pages loaded: {len(pages)}")
    print(f"Chapters loaded: {len(chapters)}")

    chunks = create_chunks(
        pages,
        chapters
    )

    OUTPUT_PATH.write_text(
        json.dumps(
            chunks,
            indent=2,
            ensure_ascii=False
        ),
        encoding="utf-8"
    )

    print(f"Chunks created: {len(chunks)}")
    print(f"Saved to: {OUTPUT_PATH}")

    if chunks:
        print("\nFirst chunk:")
        print("-" * 60)
        print(chunks[0]["text"][:500])
        print("-" * 60)

        print("\nMetadata:")
        print({
            "page": chunks[0]["page"],
            "chapterNumber": chunks[0].get("chapterNumber"),
            "chapterTitle": chunks[0].get("chapterTitle"),
            "class": chunks[0]["class"],
            "subject": chunks[0]["subject"],
            "source": chunks[0]["source"]
        })


if __name__ == "__main__":
    main()