"""
Generate Grade 5 EVS lesson JSON files (same format as the Class 7 lessons)
with Retrieval-Augmented Generation, like the Class 8 /generate-chapter route:

  1. Retrieve: search the Class 5 FAISS index (limited to the chapter) with the
     chapter title and its unit, and keep the top TOP_K textbook chunks.
  2. Augment: put those chunks, with their page numbers, into the prompt.
  3. Generate: Gemini writes the lesson from the retrieved chunks only.

Output, one file per chapter:
    data/learning/class5/evs/chapter-N.json

Existing files are kept unless --force is given, so a failed run can simply be repeated.

Run from the NeuroConnect folder:
    python -m rag.generate_class5_lessons                 # all missing chapters
    python -m rag.generate_class5_lessons 3 4             # only chapters 3 and 4
    python -m rag.generate_class5_lessons --force         # regenerate every chapter
"""

import json
import re
import sys
from pathlib import Path

from .generator_class7 import generate_with_retry
from .retriever_class5_evs import load_retriever, search

ROOT = Path(__file__).resolve().parent.parent
OUT_DIR = ROOT / "data" / "learning" / "class5" / "evs"
CHAPTERS = ROOT / "rag" / "documents" / "class5-evs-chapters.json"

MODEL = "gemini-3.6-flash"
TOP_K = 10  # chunks retrieved per chapter (a chapter has 12-17)
REQUIRED_CONTENT = {"introduction", "explanation", "keyPoints", "miniCheck", "story", "flowchart"}
QUIZ = {"enabled": True, "questionCount": 5, "generationMode": "rag"}


def retrieve(info, retriever):
    """Top TOP_K chunks for this chapter, put back in book order for the prompt."""
    index, metadata, model = retriever
    query = f"{info['title']} {info['unitTitle']}"
    results = search(query, index, metadata, model, top_k=TOP_K, chapter_number=info["chapterNumber"])
    return sorted(results, key=lambda r: r["page"])


def build_prompt(info, text):
    n = info["chapterNumber"]
    return f"""
Create a Grade 5 EVS (Environmental Studies) lesson JSON using ONLY the retrieved textbook passages below.
The readers are about 10 years old and some find reading hard, so:
- use very simple, everyday words and short sentences (about 12 words or fewer)
- explain one idea at a time
- make stories about everyday Indian life (home, school, family, market)

CHAPTER NUMBER: {n}
CHAPTER TITLE: {info["title"]}

Return ONLY valid JSON, without Markdown fences or extra commentary.
Use this exact top-level structure:
{{
  "id": "class5-evs-chapter{n}",
  "class": 5,
  "subject": "EVS",
  "chapterNumber": {n},
  "title": "{info["title"]}",
  "source": {{"book": "Class 5 EVS - Our Wondrous World", "type": "textbook"}},
  "sections": [],
  "quiz": {{"enabled": true, "questionCount": 5, "generationMode": "rag"}}
}}

Create 6 meaningful sections in textbook order. Each section must have:
- a unique id beginning with "ch{n}-"
- a title
- "contentType": "concept"
- "content" with all six fields:
  "introduction" (one or two simple sentences),
  "explanation" (accurate, simple explanation for a 10-year-old),
  "keyPoints" (3 to 5 short points),
  "miniCheck" (one multiple-choice question),
  "story" (a short everyday example),
  "flowchart" (an array of 3 to 5 short steps).

Every miniCheck must contain:
"question", "options" (exactly 4 short strings),
"correctAnswer" (integer 0 to 3), and "explanation".
Make all six questions accurate, simple and distinct. The website uses the first five
miniChecks for its whole-chapter quiz, so at least five must be valid.
Do not invent textbook facts. Avoid repeating the same idea across sections.
Ignore page headers, activity numbering and teacher notes; teach the ideas.
Return only the JSON object.

RETRIEVED TEXTBOOK PASSAGES:
{text}
"""


def validate(chapter, info):
    n = info["chapterNumber"]
    if chapter.get("id") != f"class5-evs-chapter{n}":
        raise ValueError("Generated chapter ID is incorrect.")
    if chapter.get("class") != 5 or chapter.get("chapterNumber") != n:
        raise ValueError("Generated chapter class or number is incorrect.")
    if chapter.get("title") != info["title"]:
        raise ValueError("Generated chapter title does not match the book.")

    sections = chapter.get("sections")
    if not isinstance(sections, list) or len(sections) != 6:
        raise ValueError("Expected exactly 6 sections.")
    ids = [s.get("id", "") for s in sections]
    if len(set(ids)) != 6 or not all(i.startswith(f"ch{n}-") for i in ids):
        raise ValueError("Section IDs are missing, invalid or repeated.")

    for section in sections:
        content = section.get("content")
        if not isinstance(content, dict) or not REQUIRED_CONTENT.issubset(content):
            raise ValueError(f"Section content fields are missing: {section.get('title')}")
        if not isinstance(content["keyPoints"], list) or not isinstance(content["flowchart"], list):
            raise ValueError(f"keyPoints/flowchart must be lists: {section.get('title')}")
        check = content["miniCheck"]
        if (
            not isinstance(check, dict)
            or not isinstance(check.get("question"), str)
            or not isinstance(check.get("options"), list)
            or len(check["options"]) != 4
            or not isinstance(check.get("correctAnswer"), int)
            or not 0 <= check["correctAnswer"] <= 3
            or not isinstance(check.get("explanation"), str)
        ):
            raise ValueError(f"Invalid mini-check in section: {section.get('title')}")

    if chapter.get("quiz") != QUIZ:
        raise ValueError("Quiz configuration is incorrect.")


def generate(info, retriever, force):
    n = info["chapterNumber"]
    target = OUT_DIR / f"chapter-{n}.json"
    if target.exists() and not force:
        print(f"Chapter {n}: already exists, skipped.")
        return

    chunks = retrieve(info, retriever)
    if len(chunks) < 3:
        raise ValueError(f"Chapter {n}: too few passages retrieved. No file written.")
    text = "\n\n".join(f"[PAGE {c['page']}]\n{c['text']}" for c in chunks)

    response = generate_with_retry(model=MODEL, contents=build_prompt(info, text))
    raw = (getattr(response, "text", None) or "").strip()
    if not raw:
        raise ValueError(f"Chapter {n}: the model returned no text. No file written.")
    raw = re.sub(r"^```(?:json)?\s*", "", raw)
    raw = re.sub(r"\s*```$", "", raw)

    chapter = json.loads(raw)
    validate(chapter, info)
    # Record what was retrieved, so each lesson can be traced back to its textbook pages.
    chapter.setdefault("source", {"book": "Class 5 EVS - Our Wondrous World", "type": "textbook"})
    chapter["source"]["retrieval"] = {
        "method": "FAISS (all-MiniLM-L6-v2) + keyword hybrid, chapter-filtered",
        "query": f"{info['title']} {info['unitTitle']}",
        "chunksRetrieved": len(chunks),
        "pages": sorted({c["page"] for c in chunks}),
    }

    if target.exists() and not force:
        raise FileExistsError(f"{target} appeared during generation; refusing to overwrite.")
    OUT_DIR.mkdir(parents=True, exist_ok=True)
    target.write_text(json.dumps(chapter, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    validate(json.loads(target.read_text(encoding="utf-8")), info)
    print(f"Chapter {n}: created {target.name} from {len(chunks)} retrieved chunks  ({info['title']})")


def main():
    args = sys.argv[1:]
    force = "--force" in args
    wanted = {int(a) for a in args if a != "--force"}
    chapters = json.loads(CHAPTERS.read_text(encoding="utf-8"))
    retriever = load_retriever()
    failed = []
    for info in chapters:
        if wanted and info["chapterNumber"] not in wanted:
            continue
        try:
            generate(info, retriever, force)
        except Exception as exc:
            failed.append(info["chapterNumber"])
            print(f"Chapter {info['chapterNumber']}: FAILED - {exc}")
    if failed:
        print(f"\nFailed chapters: {failed}. Run again to retry only the missing ones.")
    else:
        print("\nAll requested Class 5 EVS lessons are ready.")


if __name__ == "__main__":
    main()
