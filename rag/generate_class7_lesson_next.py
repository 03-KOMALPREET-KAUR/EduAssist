import json
import os
import re
import sys
import time
from pathlib import Path

from dotenv import load_dotenv
from google import genai
from google.genai import errors

ROOT = Path(__file__).resolve().parent.parent
TEXTBOOK = ROOT / "rag" / "documents" / "science-class7-fullbook.txt"
METADATA = ROOT / "rag" / "documents" / "science-class7-chapters.json"
OUTPUT_DIR = ROOT / "data" / "learning" / "class7" / "science"
MODEL = "gemini-3.5-flash"


def main():
    if len(sys.argv) != 2 or not sys.argv[1].isdigit():
        raise ValueError(
            "Provide one chapter number, for example: "
            "python .\\rag\\generate_class7_lesson_next.py 3"
        )

    number = int(sys.argv[1])
    if not 3 <= number <= 12:
        raise ValueError("This generator is only for Class 7 chapters 3 through 12.")

    target = OUTPUT_DIR / f"chapter-{number}.json"

    # Never spend an API call on a chapter already saved.
    if target.exists():
        print(f"SKIPPED: Chapter {number} is already saved at {target}")
        print("No API call was made and no file was changed.")
        return

    if not TEXTBOOK.is_file() or not METADATA.is_file():
        raise FileNotFoundError("Class 7 textbook or chapter metadata is missing.")

    chapters = json.loads(METADATA.read_text(encoding="utf-8"))
    info = next(
        (item for item in chapters if item.get("chapterNumber") == number),
        None
    )
    if not info:
        raise ValueError(f"Class 7 Chapter {number} metadata was not found.")

    # Find this chapter's text using its PDF start page and the next
    # chapter's start page. The textbook and metadata remain read-only.
    next_info = next(
        (item for item in chapters if item.get("chapterNumber") == number + 1),
        None
    )
    start_page = info["pdfStartPage"]
    end_page = next_info["pdfStartPage"] - 1 if next_info else 208

    text = TEXTBOOK.read_text(encoding="utf-8")
    pages = re.findall(
        r"--- PDF PAGE (\d+) ---\s*(.*?)(?=--- PDF PAGE \d+ ---|\Z)",
        text,
        flags=re.DOTALL
    )
    chapter_text = "\n".join(
        f"[PDF PAGE {page}]\n{content.strip()}"
        for page, content in pages
        if start_page <= int(page) <= end_page
    )

    if len(chapter_text.strip()) < 1500:
        raise ValueError(
            f"Chapter {number} text is unexpectedly short. No file written."
        )

    load_dotenv(ROOT / ".env")
    api_key = os.getenv("GEMINI_API_KEY")
    if not api_key:
        raise ValueError("GEMINI_API_KEY not found. No file written.")

    chapter_id = f"class7-science-chapter{number}"
    section_prefix = f"ch{number}-"

    prompt = f"""
Create an accurate Grade 7 Science lesson JSON using ONLY the textbook text below.

CHAPTER NUMBER: {number}
CHAPTER TITLE: {info["title"]}

Return only valid JSON, without Markdown fences. Use this structure:
{{
  "id": "{chapter_id}",
  "class": 7,
  "subject": "Science",
  "chapterNumber": {number},
  "title": {json.dumps(info["title"], ensure_ascii=False)},
  "source": {{"book": "Class 7 Science - Curiosity", "type": "textbook"}},
  "sections": [],
  "quiz": {{"enabled": true, "questionCount": 5, "generationMode": "rag"}}
}}

Create exactly 6 meaningful sections in textbook order. Each section must have:
- A unique id beginning with "{section_prefix}"
- title
- contentType: "concept"
- content containing introduction, explanation, keyPoints, miniCheck, story, flowchart
- keyPoints: 3 to 5 useful strings
- miniCheck: question, exactly 4 options, correctAnswer (integer 0 to 3),
  and explanation
- flowchart: 3 to 5 short steps

Make all six mini-check questions accurate and distinct.
The website uses the first five mini-checks for its whole-chapter quiz.
Use simple, age-appropriate language. Do not invent facts or repeat concepts
unnecessarily. Do not create a separate list of quiz questions.
The quiz configuration must be exactly:
{{"enabled": true, "questionCount": 5, "generationMode": "rag"}}

TEXTBOOK TEXT:
{chapter_text}
"""

    client = genai.Client(api_key=api_key)
    response = None

    for attempt in range(4):
        try:
            response = client.models.generate_content(
                model=MODEL,
                contents=prompt
            )
            break
        except errors.ServerError as exc:
            if attempt == 3 or "503" not in str(exc):
                raise
            wait = 10 * (attempt + 1)
            print(f"Gemini temporarily unavailable. Retrying in {wait} seconds...")
            time.sleep(wait)

    raw = getattr(response, "text", None)
    if not raw:
        raise ValueError("The model returned no text. No file written.")

    raw = raw.strip()
    if raw.startswith("```"):
        raw = re.sub(r"^```(?:json)?\s*", "", raw)
        raw = re.sub(r"\s*```$", "", raw)

    chapter = json.loads(raw)

    if (
        chapter.get("id") != chapter_id
        or chapter.get("class") != 7
        or chapter.get("chapterNumber") != number
        or chapter.get("subject") != "Science"
        or chapter.get("title") != info["title"]
    ):
        raise ValueError("Generated chapter identity does not match metadata.")

    sections = chapter.get("sections")
    if not isinstance(sections, list) or len(sections) != 6:
        raise ValueError("Expected exactly 6 sections.")

    required = {
        "introduction", "explanation", "keyPoints",
        "miniCheck", "story", "flowchart"
    }
    section_ids = set()

    for section in sections:
        sid = section.get("id", "")
        if not sid.startswith(section_prefix) or sid in section_ids:
            raise ValueError("A section ID is invalid or duplicated.")
        section_ids.add(sid)

        if section.get("contentType") != "concept":
            raise ValueError("A section has an invalid contentType.")

        content = section.get("content")
        if not isinstance(content, dict) or not required.issubset(content):
            raise ValueError(f"Required content fields are missing: {sid}")

        if (
            not isinstance(content["introduction"], str)
            or not isinstance(content["explanation"], str)
            or not isinstance(content["story"], str)
            or not isinstance(content["keyPoints"], list)
            or not 3 <= len(content["keyPoints"]) <= 5
            or not isinstance(content["flowchart"], list)
            or not 3 <= len(content["flowchart"]) <= 5
        ):
            raise ValueError(f"Invalid lesson content in section: {sid}")

        check = content["miniCheck"]
        if (
            not isinstance(check, dict)
            or not isinstance(check.get("question"), str)
            or not isinstance(check.get("options"), list)
            or len(check["options"]) != 4
            or not all(isinstance(option, str) for option in check["options"])
            or type(check.get("correctAnswer")) is not int
            or not 0 <= check["correctAnswer"] <= 3
            or not isinstance(check.get("explanation"), str)
        ):
            raise ValueError(f"Invalid mini-check in section: {sid}")

    if chapter.get("quiz") != {
        "enabled": True,
        "questionCount": 5,
        "generationMode": "rag"
    }:
        raise ValueError("Quiz configuration is incorrect.")

    # Exclusive creation prevents overwriting a file created meanwhile.
    OUTPUT_DIR.mkdir(parents=True, exist_ok=True)
    try:
        with target.open("x", encoding="utf-8", newline="\n") as file:
            json.dump(chapter, file, ensure_ascii=False, indent=2)
            file.write("\n")
    except FileExistsError:
        print(f"SKIPPED: {target} appeared during generation. It was not overwritten.")
        return

    saved = json.loads(target.read_text(encoding="utf-8"))
    if saved.get("id") != chapter_id or len(saved.get("sections", [])) != 6:
        target.unlink()
        raise ValueError("Saved file verification failed; incomplete output removed.")

    print(f"Created and validated: {target}")
    print(f"Chapter: {saved['title']}")
    print(f"Sections: {len(saved['sections'])}")
    print(f"Valid mini-checks: {len(saved['sections'])}")
    print("Whole Chapter Quiz: 5 questions")
    print("Lesson saved locally; future runs will skip this file.")


if __name__ == "__main__":
    main()
