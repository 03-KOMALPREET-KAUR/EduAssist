from pathlib import Path
import fitz

PDF_PATH = Path(r"C:\Users\deepa\OneDrive\Documents\class7.pdf")
OUTPUT_PATH = Path("rag/documents/science-class7-fullbook.txt")

if not PDF_PATH.is_file():
    raise FileNotFoundError(f"Class 7 PDF not found: {PDF_PATH}")

if OUTPUT_PATH.exists():
    raise FileExistsError(
        f"Output already exists; refusing to overwrite it: {OUTPUT_PATH}"
    )

OUTPUT_PATH.parent.mkdir(parents=True, exist_ok=True)

page_texts = []
with fitz.open(PDF_PATH) as pdf:
    print(f"PDF pages: {len(pdf)}")
    for page_number, page in enumerate(pdf, start=1):
        page_texts.append(
            f"\n\n--- PDF PAGE {page_number} ---\n\n{page.get_text('text')}"
        )

text = "".join(page_texts).strip()
if not text:
    raise ValueError("No selectable text was extracted; no output was written.")

OUTPUT_PATH.write_text(text, encoding="utf-8")
print(f"Extracted characters: {len(text):,}")
print(f"Saved to: {OUTPUT_PATH}")
