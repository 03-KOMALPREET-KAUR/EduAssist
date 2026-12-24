from pathlib import Path
import fitz


PDF_PATH = Path(
    "data/learning/class8/science/pdf/science-class8.pdf"
)

OUTPUT_PATH = Path(
    "rag/documents/science-class8-ocr.txt"
)


def extract_text(pdf_path):

    document = fitz.open(pdf_path)

    all_pages = []

    print(f"Total pages: {len(document)}")

    for page_number, page in enumerate(document, start=1):

        print(f"Processing page {page_number}/{len(document)}...")

        text = page.get_text("text").strip()

        if text:
            all_pages.append(
                f"\n--- PAGE {page_number} ---\n{text}"
            )

    document.close()

    return "\n".join(all_pages)


def main():

    if not PDF_PATH.exists():
        print(f"PDF not found: {PDF_PATH}")
        return

    print("Starting full-book text extraction...\n")

    text = extract_text(PDF_PATH)

    OUTPUT_PATH.parent.mkdir(
        parents=True,
        exist_ok=True
    )

    OUTPUT_PATH.write_text(
        text,
        encoding="utf-8"
    )

    print("\nExtraction completed!")
    print(f"Characters extracted: {len(text):,}")
    print(f"Saved to: {OUTPUT_PATH}")

    print("\nFirst extracted content:")
    print("-" * 60)
    print(text[:2000])
    print("-" * 60)


if __name__ == "__main__":
    main()
