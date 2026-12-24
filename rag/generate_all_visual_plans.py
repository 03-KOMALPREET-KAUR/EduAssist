import json
import os
from pathlib import Path

from visual_planner import plan_visual


BASE_DIR = Path(__file__).resolve().parent
CACHE_DIR = BASE_DIR / "chapter_cache"


def generate_for_chapter(chapter_number):
    chapter_file = CACHE_DIR / f"chapter-{chapter_number}.json"

    if not chapter_file.exists():
        print(f"[SKIP] Chapter {chapter_number}: cache file not found")
        return

    with open(chapter_file, "r", encoding="utf-8") as f:
        chapter = json.load(f)

    sections = chapter.get("sections", [])

    if not sections:
        print(f"[SKIP] Chapter {chapter_number}: no sections")
        return

    print(f"\nChapter {chapter_number}: {len(sections)} sections")

    for i, section in enumerate(sections):
        title = section.get("title", f"Section {i + 1}")
        story = section.get("story", "")
        example = section.get("example", "")
        key_points = section.get("keyPoints", [])

        print(f"  [{i + 1}/{len(sections)}] {title}")

        try:
            result = plan_visual(
                section_title=title,
                story=story,
                example=example,
                key_points=key_points,
            )

            section["visualType"] = result["visualType"]
            section["visualPlan"] = result["visualPlan"]

            print(f"       -> {result['visualType']}")

        except Exception as e:
            print(f"       ERROR: {e}")

    with open(chapter_file, "w", encoding="utf-8") as f:
        json.dump(chapter, f, ensure_ascii=False, indent=2)

    print(f"  [SAVED] {chapter_file}")


def main():
    print("=" * 60)
    print("NeuroConnect - Generate Visual Plans")
    print("=" * 60)

    for chapter_number in range(1, 19):
        generate_for_chapter(chapter_number)

    print("\n" + "=" * 60)
    print("Visual plan generation completed.")
    print("=" * 60)


if __name__ == "__main__":
    main()

