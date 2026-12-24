from pathlib import Path
import re
import json

INPUT_PATH = Path("rag/documents/science-class8-ocr.txt")
OUTPUT_PATH = Path("rag/documents/science-class8-chapters.json")

CHAPTERS = [
    "Crop Production and Management",
    "Microorganisms: Friend and Foe",
    "Coal and Petroleum",
    "Combustion and Flame",
    "Conservation of Plants and Animals",
    "Cell — Structure and Functions",
    "Reproduction in Animals",
    "Reaching the Age of Adolescence",
    "Force and Pressure",
    "Friction",
    "Sound",
    "Chemical Effects of Electric Current",
    "Some Natural Phenomena",
    "Light",
    "Stars and the Solar System",
    "Pollution of Air and Water",
]


def normalize(text):
    text = text.lower()
    text = text.replace("—", " ")
    text = text.replace("–", " ")
    text = text.replace(":", " ")
    text = re.sub(r"[^a-z0-9 ]", " ", text)
    text = re.sub(r"\s+", " ", text)
    return text.strip()


def page_blocks(text):
    parts = re.split(r"--- PAGE (\d+) ---", text)

    pages = []

    for i in range(1, len(parts), 2):
        page_number = int(parts[i])
        page_text = parts[i + 1]

        pages.append({
            "page": page_number,
            "text": page_text
        })

    return pages


def find_chapters(pages):

    detected = []

    for chapter_number, chapter_name in enumerate(CHAPTERS, start=1):

        target = normalize(chapter_name)

        best_page = None

        for page in pages:

            page_text = normalize(page["text"])

            # Look only at the first 1200 characters of each page.
            beginning = page_text[:1200]

            if target in beginning:
                best_page = page["page"]
                break

        if best_page is not None:

            detected.append({
                "chapterNumber": chapter_number,
                "title": chapter_name,
                "startPage": best_page
            })

    return detected


def add_end_pages(chapters, last_page):

    for i in range(len(chapters)):

        if i + 1 < len(chapters):
            chapters[i]["endPage"] = (
                chapters[i + 1]["startPage"] - 1
            )
        else:
            chapters[i]["endPage"] = last_page

    return chapters


def main():

    if not INPUT_PATH.exists():
        print(f"File not found: {INPUT_PATH}")
        return

    text = INPUT_PATH.read_text(encoding="utf-8")

    pages = page_blocks(text)

    chapters = find_chapters(pages)

    chapters.sort(key=lambda x: x["startPage"])

    if chapters:
        chapters = add_end_pages(
            chapters,
            max(page["page"] for page in pages)
        )

    OUTPUT_PATH.parent.mkdir(
        parents=True,
        exist_ok=True
    )

    OUTPUT_PATH.write_text(
        json.dumps(
            chapters,
            indent=2,
            ensure_ascii=False
        ),
        encoding="utf-8"
    )

    print()
    print("Detected chapters")
    print("=" * 70)

    for chapter in chapters:

        print(
            f"Chapter {chapter['chapterNumber']}: "
            f"{chapter['title']} | "
            f"Pages {chapter['startPage']}-{chapter['endPage']}"
        )

    print()
    print(f"Total chapters detected: {len(chapters)}")
    print(f"Saved to: {OUTPUT_PATH}")


if __name__ == "__main__":
    main()