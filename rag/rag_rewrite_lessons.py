"""
Rewrite the Class 6 SST or Class 7 Science lessons with Retrieval-Augmented
Generation, keeping every chapter's sections exactly as they are now.

The hand-drawn visuals are matched to sections by id, title or position
(Class6SSTVisuals.tsx, Class7ChapterNVisuals.tsx), so the section ids, titles,
order and contentType never change. Only each section's content is rewritten:

  1. Retrieve: for every section, search that chapter in the class's FAISS index
     with the section title (+ its key points) and keep the top PER_SECTION chunks.
  2. Augment: give Gemini each section's own retrieved passages.
  3. Generate: Gemini rewrites introduction, explanation, keyPoints, miniCheck,
     story and flowchart from those passages only (one request per chapter).
     For Class 6 it also rewrites the 5 saved whole-chapter quiz questions.

Correct answers are spread evenly over A-D, and the retrieved pages are recorded
in source.retrieval. The lesson files are tracked by git, so the previous
version can always be restored with:  git checkout -- data/learning/class6 (or class7)

Run from the NeuroConnect folder (needs GEMINI_API_KEY in .env):
    python -m rag.rag_rewrite_lessons 7 --dry-run        # retrieval only, no Gemini, no writes
    python -m rag.rag_rewrite_lessons 7                  # all Class 7 chapters
    python -m rag.rag_rewrite_lessons 6 3 4              # only Class 6 chapters 3 and 4
    python -m rag.rag_rewrite_lessons 6 --model gemini-3.5-flash   # use another model's daily quota
"""

import json
import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
MODEL = "gemini-3.6-flash"
PER_SECTION = 4

CLASSES = {
    6: {
        "folder": ROOT / "data" / "learning" / "class6" / "sst",
        "chapters": range(1, 15),
        "retriever": "retriever_class6_sst",
        "label": "Grade 6 Social Science",
    },
    7: {
        "folder": ROOT / "data" / "learning" / "class7" / "science",
        "chapters": range(1, 13),
        "retriever": "retriever_class7",
        "label": "Grade 7 Science",
    },
}
CONTENT_FIELDS = ("introduction", "explanation", "keyPoints", "miniCheck", "story", "flowchart")


def retrieve(chapter, retriever, search):
    """Each section's own top passages, so every section is written from its matching text."""
    index, metadata, model = retriever
    per_section = {}
    for section in chapter["sections"]:
        key_points = " ".join(section.get("content", {}).get("keyPoints", [])[:3])
        query = f"{section['title']}. {key_points}"
        per_section[section["id"]] = search(
            query, index, metadata, model, top_k=PER_SECTION, chapter_number=chapter["chapterNumber"]
        )
    return per_section


def build_prompt(chapter, per_section, label, with_quiz):
    blocks = []
    for section in chapter["sections"]:
        passages = "\n\n".join(
            f"[{'PAGE ' + str(r['page']) if r.get('page') else 'PASSAGE'}]\n{r['text']}" for r in per_section[section["id"]]
        )
        blocks.append(f'### SECTION id="{section["id"]}" title="{section["title"]}"\n{passages}')
    quiz_rule = (
        '\nAlso return "quizQuestions": exactly 5 whole-chapter questions (same miniCheck format), '
        "each answerable from the passages above, different from the section questions."
        if with_quiz else ""
    )
    return f"""
You are rewriting a {label} lesson for children; some are neurodivergent.
Use ONLY the retrieved textbook passages given under each section. Never add facts that are not in that section's passages.
Keep the language simple, with short clear sentences.

CHAPTER {chapter["chapterNumber"]}: {chapter["title"]}

For EVERY section below, keep its id and title exactly and write new "content" with:
  "introduction" (1-2 simple sentences),
  "explanation" (accurate, simple explanation),
  "keyPoints" (3-5 short points),
  "miniCheck" ({{"question", "options": exactly 4 distinct strings, "correctAnswer": 0-3, "explanation"}}),
  "story" (a short everyday example),
  "flowchart" (3-5 short steps).
The section's content must match its title, because a picture for that title is shown beside it.{quiz_rule}

Return ONLY valid JSON:
{{"sections": [{{"id": "...", "content": {{...}}}}]{', "quizQuestions": [...]' if with_quiz else ''}}}

RETRIEVED PASSAGES:
{chr(10).join(blocks)}
"""


class QuotaExhausted(Exception):
    pass


def generate_patiently(model_name, prompt, tries=3, wait=60):
    """Gemini call that waits a minute between "high demand" retries (quick retries also use up the daily quota)."""
    import time
    from .generator_class7 import client

    for attempt in range(1, tries + 1):
        try:
            return client.models.generate_content(model=model_name, contents=prompt)
        except Exception as exc:
            text = str(exc)
            if "429" in text or "RESOURCE_EXHAUSTED" in text:
                raise QuotaExhausted(text) from exc
            if ("503" not in text and "UNAVAILABLE" not in text) or attempt == tries:
                raise
            print(f"  Gemini is busy; waiting {wait} seconds (try {attempt}/{tries})...", flush=True)
            time.sleep(wait)


def valid_check(q):
    return (
        isinstance(q, dict)
        and isinstance(q.get("question"), str) and q["question"].strip()
        and isinstance(q.get("options"), list) and len(q["options"]) == 4
        and len({str(o).strip().lower() for o in q["options"]}) == 4
        and isinstance(q.get("correctAnswer"), int) and 0 <= q["correctAnswer"] <= 3
        and isinstance(q.get("explanation"), str)
    )


def merge(chapter, reply, with_quiz):
    """New content into the existing sections; ids, titles, order and other fields stay as they are."""
    by_id = {s.get("id"): s for s in reply.get("sections", []) if isinstance(s, dict)}
    for section in chapter["sections"]:
        content = by_id.get(section["id"], {}).get("content")
        if not isinstance(content, dict) or not all(f in content for f in CONTENT_FIELDS):
            raise ValueError(f"Missing content for section {section['id']}")
        if not isinstance(content["keyPoints"], list) or not isinstance(content["flowchart"], list):
            raise ValueError(f"keyPoints/flowchart must be lists in {section['id']}")
        if not valid_check(content["miniCheck"]):
            raise ValueError(f"Invalid quick check in {section['id']}")
        section["content"] = {**section.get("content", {}), **{f: content[f] for f in CONTENT_FIELDS}}
    if with_quiz:
        questions = reply.get("quizQuestions")
        if not isinstance(questions, list) or len(questions) != 5 or not all(valid_check(q) for q in questions):
            raise ValueError("Expected exactly 5 valid quiz questions")
        chapter["quiz"]["questions"] = questions


def spread_answers(questions, start=0):
    """Move each correct answer to position start, start+1, ... (mod 4) so no letter is favoured."""
    for k, q in enumerate(questions):
        target = (start + k) % 4
        o = q["options"]
        o[q["correctAnswer"]], o[target] = o[target], o[q["correctAnswer"]]
        q["correctAnswer"] = target


def main():
    args = sys.argv[1:]
    dry = "--dry-run" in args
    model_name = MODEL
    if "--model" in args:
        i = args.index("--model")
        model_name = args[i + 1]
        del args[i:i + 2]
    numbers = [int(a) for a in args if a != "--dry-run"]
    if not numbers or numbers[0] not in CLASSES:
        raise SystemExit("Usage: python -m rag.rag_rewrite_lessons {6|7} [chapter ...] [--dry-run]")
    class_level, wanted = numbers[0], set(numbers[1:])
    cfg = CLASSES[class_level]

    import importlib
    retr = importlib.import_module(f"rag.{cfg['retriever']}")
    retriever = retr.load_retriever()

    failed = []
    for n in cfg["chapters"]:
        if wanted and n not in wanted:
            continue
        path = cfg["folder"] / f"chapter-{n}.json"
        if not path.is_file():
            continue
        chapter = json.loads(path.read_text(encoding="utf-8"))
        with_quiz = class_level == 6 and isinstance(chapter.get("quiz", {}).get("questions"), list)
        per_section = retrieve(chapter, retriever, retr.search)
        counts = [len(v) for v in per_section.values()]
        if min(counts) == 0:
            print(f"Chapter {n}: a section retrieved no passages, skipped")
            failed.append(n)
            continue
        if dry:
            print(f"Chapter {n}: {len(counts)} sections, passages per section {counts}")
            continue
        try:
            response = generate_patiently(model_name, build_prompt(chapter, per_section, cfg["label"], with_quiz))
            raw = re.sub(r"^```(?:json)?\s*|\s*```$", "", (getattr(response, "text", None) or "").strip())
            merge(chapter, json.loads(raw), with_quiz)
        except QuotaExhausted:
            rest = [m for m in cfg["chapters"] if m >= n and (not wanted or m in wanted)]
            print(f"Chapter {n}: daily Gemini quota reached, stopping. Files not changed.")
            failed.extend(rest)
            break
        except Exception as exc:
            print(f"Chapter {n}: FAILED, file not changed: {str(exc)[:160]}")
            failed.append(n)
            continue
        # start each chapter on a different letter, so across chapters A-D come up equally often
        spread_answers([s["content"]["miniCheck"] for s in chapter["sections"]], start=n)
        if with_quiz:
            spread_answers(chapter["quiz"]["questions"], start=n + 2)
            chapter["quiz"]["generationMode"] = "rag"
        # Class 6 files store the book name as plain text; keep it as "book".
        if not isinstance(chapter.get("source"), dict):
            chapter["source"] = {"book": chapter["source"]} if chapter.get("source") else {}
        chapter["source"]["retrieval"] = {
            "method": "FAISS (all-MiniLM-L6-v2), chapter-filtered, per-section query",
            "chunksPerSection": PER_SECTION,
            "pages": {sid: sorted({r["page"] for r in rs if r.get("page")}) for sid, rs in per_section.items()},
        }
        path.write_text(json.dumps(chapter, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
        print(f"Chapter {n}: rewritten from retrieved passages ({chapter['title']})")

    if failed:
        print(f"\nNot done: chapters {failed}. Run again with just those numbers.")


if __name__ == "__main__":
    main()
