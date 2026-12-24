import json
import re
import unicodedata
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
SOURCE = ROOT / "rag" / "documents" / "science-class7-fullbook.txt"
OUTPUT = ROOT / "rag" / "documents" / "science-class7-chapters.json"

CHAPTERS = [
    (1, "The Ever-Evolving World of Science", 21, 1),
    (2, "Exploring Substances: Acidic, Basic, and Neutral", 29, 7),
    (3, "Electricity: Circuits and their Components", 45, 23),
    (4, "The World of Metals and Non-metals", 63, 41),
    (5, "Changes Around Us: Physical and Chemical", 79, 57),
    (6, "Adolescence: A Stage of Growth and Change", 95, 73),
    (7, "Heat Transfer in Nature", 111, 89),
    (8, "Measurement of Time and Motion", 127, 105),
    (9, "Life Processes in Animals", 143, 121),
    (10, "Life Processes in Plants", 159, 137),
    (11, "Light: Shadows and Reflections", 175, 153),
    (12, "Earth, Moon, and the Sun", 191, 169),
]

def normalize(text):
    text = unicodedata.normalize('NFKD', text).lower()
    text = text.replace("reï¬‚ ections", "reflections")
    text = text.replace("reï¬‚ections", "reflections")
    text = text.replace("Â", "")
    text = text.replace("â", "")
    return re.sub(r"[^a-z0-9]", "", text)

def main():
    if not SOURCE.is_file():
        raise FileNotFoundError(f"Class 7 source text not found: {SOURCE}")

    if OUTPUT.exists():
        raise FileExistsError(
            f"Refusing to overwrite existing file: {OUTPUT}"
        )

    text = SOURCE.read_text(encoding="utf-8-sig")
    pages = {}

    for part in re.split(r"(?m)(?=^--- PDF PAGE \d+ ---\s*$)", text):
        match = re.match(r"^--- PDF PAGE (\d+) ---", part)
        if match:
            pages[int(match.group(1))] = part

    results = []

    for number, title, pdf_page, printed_page in CHAPTERS:
        if pdf_page not in pages:
            raise ValueError(f"PDF page {pdf_page} for Chapter {number} is missing.")

        lines = pages[pdf_page].splitlines()[1:]
        heading = next((line.strip() for line in lines if line.strip()), "")

        if normalize(heading) != normalize(title):
            raise ValueError(
                f"Heading verification failed for Chapter {number} "
                f"on PDF page {pdf_page}.\n"
                f"Expected: {title}\n"
                f"Found: {heading}"
            )

        results.append({
            "chapterNumber": number,
            "title": title,
            "pdfStartPage": pdf_page,
            "printedStartPage": printed_page
        })

    OUTPUT.write_text(
        json.dumps(results, ensure_ascii=False, indent=2) + "\n",
        encoding="utf-8"
    )

    print(f"Verified {len(results)} Class 7 Science chapters.")
    print(f"Created: {OUTPUT}")

if __name__ == "__main__":
    main()

