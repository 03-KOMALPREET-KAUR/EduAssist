import json
import re
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
SOURCE = ROOT / "rag" / "documents" / "science-class7-fullbook.txt"
CHAPTERS_FILE = ROOT / "rag" / "documents" / "science-class7-chapters.json"
OUTPUT = ROOT / "rag" / "documents" / "science-class7-chunks.json"

CHUNK_SIZE = 1200
OVERLAP = 200

def split_pages(text):
    pages = {}
    for part in re.split(r"(?m)(?=^--- PDF PAGE \d+ ---\s*$)", text):
        match = re.match(r"^--- PDF PAGE (\d+) ---", part)
        if match:
            pages[int(match.group(1))] = part.split("\n", 1)[-1].strip()
    return pages

def main():
    for path in (SOURCE, CHAPTERS_FILE):
        if not path.is_file():
            raise FileNotFoundError(f"Required input not found: {path}")

    if OUTPUT.exists():
        raise FileExistsError(f"Refusing to overwrite existing file: {OUTPUT}")

    text = SOURCE.read_text(encoding="utf-8-sig")
    pages = split_pages(text)
    chapters = json.loads(CHAPTERS_FILE.read_text(encoding="utf-8-sig"))

    chunks = []

    for index, chapter in enumerate(chapters):
        start_page = chapter["pdfStartPage"]
        end_page = (
            chapters[index + 1]["pdfStartPage"] - 1
            if index + 1 < len(chapters)
            else max(pages)
        )

        chapter_text = "\n\n".join(
            f"[PDF page {page}]\n{pages[page]}"
            for page in range(start_page, end_page + 1)
            if page in pages
        )

        chapter_text = re.sub(r"[ \t]+", " ", chapter_text)
        chapter_text = re.sub(r"\n{3,}", "\n\n", chapter_text).strip()

        if not chapter_text:
            raise ValueError(
                f"No extracted text found for Chapter {chapter['chapterNumber']}"
            )

        step = CHUNK_SIZE - OVERLAP
        for offset in range(0, len(chapter_text), step):
            content = chapter_text[offset:offset + CHUNK_SIZE].strip()
            if not content:
                continue

            chunks.append({
                "id": f"class7-science-chapter{chapter['chapterNumber']}-chunk{len(chunks) + 1}",
                "class": 7,
                "subject": "Science",
                "chapterNumber": chapter["chapterNumber"],
                "chapterTitle": chapter["title"],
                "chunkIndex": sum(
                    1 for item in chunks
                    if item["chapterNumber"] == chapter["chapterNumber"]
                ),
                "text": content
            })

    OUTPUT.write_text(
        json.dumps(chunks, ensure_ascii=False, indent=2) + "\n",
        encoding="utf-8"
    )

    print(f"Created {len(chunks)} Class 7 Science chunks.")
    print(f"Output: {OUTPUT}")
    for chapter in chapters:
        count = sum(1 for item in chunks if item["chapterNumber"] == chapter["chapterNumber"])
        print(f"Chapter {chapter['chapterNumber']}: {count} chunks")

if __name__ == "__main__":
    main()
