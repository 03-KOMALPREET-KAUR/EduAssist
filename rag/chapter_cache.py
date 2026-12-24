import json
from pathlib import Path

CACHE_DIR = Path(__file__).resolve().parent / "cache" / "chapters"


def _cache_path(chapter_number: int) -> Path:
    return CACHE_DIR / f"chapter-{chapter_number}.json"


def load_chapter_cache(chapter_number: int):
    path = _cache_path(chapter_number)

    if not path.exists():
        return None

    try:
        with path.open("r", encoding="utf-8") as f:
            return json.load(f)
    except (OSError, json.JSONDecodeError):
        return None


def save_chapter_cache(chapter_number: int, data: dict):
    CACHE_DIR.mkdir(parents=True, exist_ok=True)

    path = _cache_path(chapter_number)

    temp_path = path.with_suffix(".tmp")

    with temp_path.open("w", encoding="utf-8") as f:
        json.dump(data, f, ensure_ascii=False, indent=2)

    temp_path.replace(path)
