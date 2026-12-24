import json
import os
import re
from pathlib import Path

from dotenv import load_dotenv
from google import genai

ROOT = Path.cwd()
CHAPTER_NUMBER = 2
TARGET = ROOT / "data" / "learning" / "class7" / "science" / "chapter-2.json"
TEXTBOOK = ROOT / "rag" / "documents" / "science-class7-fullbook.txt"
METADATA = ROOT / "rag" / "documents" / "science-class7-chapters.json"

def main():
    if TARGET.exists():
        raise FileExistsError(f"Refusing to overwrite existing file: {TARGET}")

    if not TEXTBOOK.exists() or not METADATA.exists():
        raise FileNotFoundError("Required Class 7 textbook or metadata file is missing.")

    chapters = json.loads(METADATA.read_text(encoding="utf-8"))
    info = next(
        (item for item in chapters if item["chapterNumber"] == CHAPTER_NUMBER),
        None
    )
    if not info:
        raise ValueError("Chapter 2 metadata was not found.")

    text = TEXTBOOK.read_text(encoding="utf-8")
    pages = re.findall(
        r"--- PDF PAGE (\d+) ---\s*(.*?)(?=--- PDF PAGE \d+ ---|\Z)",
        text,
        flags=re.DOTALL
    )
    chapter_text = "\n".join(
        f"[PDF PAGE {number}]\n{content.strip()}"
        for number, content in pages
        if 29 <= int(number) <= 44
    )

    if len(chapter_text.strip()) < 3000:
        raise ValueError("Extracted Chapter 2 text is unexpectedly short. No file written.")

    load_dotenv(ROOT / ".env")
    api_key = os.getenv("GEMINI_API_KEY")
    if not api_key:
        raise ValueError("GEMINI_API_KEY not found. No file written.")

    prompt = f"""
Create a Grade 7 Science lesson JSON using ONLY the textbook text below.

CHAPTER NUMBER: 2
CHAPTER TITLE: {info["title"]}

Return ONLY valid JSON, without Markdown fences or extra commentary.
Use this exact top-level structure:
{{
  "id": "class7-science-chapter2",
  "class": 7,
  "subject": "Science",
  "chapterNumber": 2,
  "title": "{info["title"]}",
  "source": {{"book": "Class 7 Science - Curiosity", "type": "textbook"}},
  "sections": [],
  "quiz": {{"enabled": true, "questionCount": 5, "generationMode": "rag"}}
}}

Create 6 meaningful sections in textbook order. Each section must have:
- a unique id beginning with "ch2-"
- a title
- "contentType": "concept"
- "content" with all six fields:
  "introduction" (simple and concise),
  "explanation" (accurate, age-appropriate explanation),
  "keyPoints" (3 to 5 useful points),
  "miniCheck" (one multiple-choice question),
  "story" (a short everyday example),
  "flowchart" (an array of 3 to 5 short steps).

Every miniCheck must contain:
"question", "options" (exactly 4 strings),
"correctAnswer" (integer 0 to 3), and "explanation".
Make all six questions accurate and distinct. The website uses the first five miniChecks for its whole-chapter quiz, so at least five must be valid.
Do not invent textbook facts. Avoid repeating the same concept across sections.
Do not include a separate list of quiz questions; use the required quiz configuration.
Return only the JSON object.

TEXTBOOK TEXT:
{chapter_text}
"""

    client = genai.Client(api_key=api_key)
    import time
    from google.genai import errors

    response = None
    for attempt in range(4):
        try:
            response = client.models.generate_content(
                model="gemini-3.5-flash",
                contents=prompt
            )
            break
        except errors.ServerError as exc:
            if attempt == 3 or "503" not in str(exc):
                raise
            wait_seconds = 10 * (attempt + 1)
            print(f"Gemini temporarily unavailable. Retrying in {wait_seconds} seconds...")
            time.sleep(wait_seconds)
    raw = getattr(response, "text", None)
    if not raw:
        raise ValueError("The model returned no text. No file written.")

    raw = raw.strip()
    if raw.startswith("```"):
        raw = re.sub(r"^```(?:json)?\s*", "", raw)
        raw = re.sub(r"\s*```$", "", raw)

    chapter = json.loads(raw)

    if chapter.get("id") != "class7-science-chapter2":
        raise ValueError("Generated chapter ID is incorrect.")
    if chapter.get("class") != 7 or chapter.get("chapterNumber") != 2:
        raise ValueError("Generated chapter class or number is incorrect.")
    if chapter.get("title") != info["title"]:
        raise ValueError("Generated chapter title does not match metadata.")

    sections = chapter.get("sections")
    if not isinstance(sections, list) or len(sections) != 6:
        raise ValueError("Expected exactly 6 sections.")

    required_content = {
        "introduction", "explanation", "keyPoints",
        "miniCheck", "story", "flowchart"
    }
    for section in sections:
        if not section.get("id", "").startswith("ch2-"):
            raise ValueError("A section ID is missing or invalid.")
        content = section.get("content")
        if not isinstance(content, dict) or not required_content.issubset(content):
            raise ValueError(f"Section content fields are missing: {section.get('title')}")
        check = content["miniCheck"]
        if (
            not isinstance(check.get("question"), str)
            or len(check.get("options", [])) != 4
            or not isinstance(check.get("correctAnswer"), int)
            or not 0 <= check["correctAnswer"] <= 3
            or not isinstance(check.get("explanation"), str)
        ):
            raise ValueError(f"Invalid mini-check in section: {section.get('title')}")

    quiz = chapter.get("quiz", {})
    if quiz != {
        "enabled": True,
        "questionCount": 5,
        "generationMode": "rag"
    }:
        raise ValueError("Quiz configuration is incorrect.")

    if TARGET.exists():
        raise FileExistsError("Target appeared during generation; refusing to overwrite.")

    TARGET.parent.mkdir(parents=True, exist_ok=True)
    TARGET.write_text(
        json.dumps(chapter, ensure_ascii=False, indent=2) + "\n",
        encoding="utf-8"
    )

    # Read back the saved file to verify that it is valid JSON.
    saved = json.loads(TARGET.read_text(encoding="utf-8"))
    print(f"Created and validated: {TARGET}")
    print(f"Chapter: {saved['title']}")
    print(f"Sections: {len(saved['sections'])}")
    print(f"Valid mini-checks: {sum(1 for s in saved['sections'] if s['content']['miniCheck'])}")
    print("Quiz configuration: 5 questions")
    print("Existing chapter files were not modified.")

if __name__ == "__main__":
    main()




