import re
import unicodedata

MAX_POINTS = 5
MAX_WORDS_PER_POINT = 30

ANSWER_FORMAT_RULES = """
Answer format (follow exactly):
- Give 2 to 5 short points. Each point is one short, simple sentence.
- Start every point on a new line with "- " (a dash and a space).
- Use plain text only. Do not use Markdown, asterisks (*), bold, italics, headings or emojis.
- Do not greet the student and do not add an introduction like "Based on the textbook".
- Answer the question directly. Keep the whole answer under 70 words.
""".strip()

GREETING = re.compile(r"^(hello|hi|hey|dear student|great question|good question)\b[^.!?:]*[.!?:]?\s*", re.IGNORECASE)
INTRO = re.compile(
    r"^(based on|according to|from) (the|your) (textbook|text|context|chapter)[^:]*:?\s*$"
    r"|^here (is|are) [^:]*:\s*$",
    re.IGNORECASE,
)
BULLET = re.compile(r"^\s*(?:[-*•●▪‣·Æ]|\d+[.)])\s+")
STRAY_SYMBOLS = re.compile(r"\s[ÆØÞ•●▪]\s")


def _strip_markdown(text):
    text = text.replace("**", "").replace("__", "")
    text = re.sub(r"(?<!\w)\*(?!\s)(.+?)(?<!\s)\*(?!\w)", r"\1", text)  # *italic*
    text = re.sub(r"^#{1,6}\s*", "", text, flags=re.MULTILINE)
    text = text.replace("`", "")
    return text


def _sentences(text):
    return [s.strip() for s in re.split(r"(?<=[.!?])\s+", text) if s.strip()]


def _shorten(point):
    words = point.split()
    if len(words) <= MAX_WORDS_PER_POINT:
        return point
    first = _sentences(point)[0]
    if len(first.split()) <= MAX_WORDS_PER_POINT:
        return first
    return " ".join(words[:MAX_WORDS_PER_POINT]).rstrip(",;:") + "..."


def _tidy(point):
    point = point.strip().strip("()").strip()
    point = re.sub(r"\s+", " ", point)
    point = point.lstrip("-:;,. ")
    if point and point[0].islower():
        point = point[0].upper() + point[1:]
    if point and point[-1] not in ".!?":
        point += "."
    return point


def answer_points(text):
    """Turn any answer text into a short list of plain-text points."""
    text = unicodedata.normalize("NFKC", text or "")
    text = STRAY_SYMBOLS.sub(" ", " " + text + " ").strip()
    text = _strip_markdown(text)

    lines = [line.strip() for line in text.splitlines() if line.strip()]
    points = []
    heading = ""

    for index, line in enumerate(lines):
        line = GREETING.sub("", line).strip()
        if not line or INTRO.match(line):
            continue

        is_bullet = bool(BULLET.match(line))
        line = BULLET.sub("", line).replace("*", "").strip()

        if line.endswith(":") and len(line.split()) <= 4:
            heading = line[:-1].strip()
            continue
        if line.endswith(":") and index == 0:
            continue

        if is_bullet and heading and not line.lower().startswith(heading.lower()):
            line = f"{heading}: {re.sub(r'^[^:]{1,25}:\s+', '', line)}"
        elif not is_bullet:
            heading = ""

        if is_bullet or len(lines) > 1:
            points.append(line)
        else:
            points.extend(_sentences(line))

    if len(points) == 1:
        points = _sentences(points[0]) or points

    cleaned = []
    for point in points:
        if len(points) > 1:
            point = (_sentences(point) or [point])[0]
        point = _tidy(_shorten(point))
        if len(point) > 3 and point.lower() not in (p.lower() for p in cleaned):
            cleaned.append(point)

    return cleaned[:MAX_POINTS]


def clean_answer(text):
    """Plain-text answer with one "- " point per line, and no asterisks."""
    points = answer_points(text)
    if not points:
        return (text or "").replace("*", "").strip()
    return "\n".join(f"- {point}" for point in points)


_FALLBACK_STOP_WORDS = {
    "what", "where", "when", "which", "who", "why", "how", "is", "are",
    "was", "were", "do", "does", "did", "the", "a", "an", "and", "or",
    "in", "on", "at", "to", "for", "of", "with", "by", "from", "about",
    "can", "could", "should", "would", "tell", "explain", "describe", "me",
    "please", "define", "give", "list", "name", "write", "mention",
}

_FALLBACK_NOISE_PATTERNS = (
    r"\blet['’]?s explore\b",
    r"\bas a class activity\b",
    r"\bactivity\s*\d*\b",
    r"\bexercise\b",
    r"\bform groups of\b",
    r"\bdiscuss with\b",
    r"\btry this\b",
    r"\bthink and answer\b",
    r"\bdo you know\b",
    r"\bfind out\b",
    r"\bexploring society\b",
    r"\[pdf page",
)


def _normalize_term(word):
    word = word.lower()
    if len(word) > 4 and word.endswith("ies"):
        return word[:-3] + "y"
    if len(word) > 4 and word.endswith("es") and not word.endswith(("ses", "xes", "zes", "ches", "shes")):
        return word[:-2]
    if len(word) > 4 and word.endswith("s") and not word.endswith("ss"):
        return word[:-1]
    return word


def select_fallback_sentences(question, context, max_sentences=3):
    """Select the most relevant, clean textbook sentences when Gemini is unavailable."""
    if not context or not context.strip():
        return "I could not find this information in the textbook."

    cleaned = unicodedata.normalize("NFKC", context)
    cleaned = re.sub(r"Page \d+:", " ", cleaned)
    cleaned = re.sub(r"\[PDF page\s*\d+\]", " ", cleaned, flags=re.IGNORECASE)
    cleaned = re.sub(r"(\w)-\s+(\w)", r"\1\2", cleaned)
    cleaned = STRAY_SYMBOLS.sub(" ", f" {cleaned} ")
    cleaned = re.sub(r"\s+", " ", cleaned).strip()

    q_lower = (question or "").lower()
    q_terms = {
        _normalize_term(w)
        for w in re.findall(r"[a-z0-9]+", q_lower)
        if len(w) > 2 and w not in _FALLBACK_STOP_WORDS
    }
    is_definition_q = bool(
        re.match(r"^\s*(what\s+(is|are)|define|meaning\s+of|explain)\b", q_lower)
    )

    raw_sentences = re.split(r"(?<=[.!?])\s+", cleaned)
    candidates = []
    seen = set()

    for sentence in raw_sentences:
        s = sentence.strip(" \t-•")
        if len(s) < 25 or len(s.split()) > 60:
            continue
        if s.endswith("?") or not s[0].isupper():
            continue
        if re.search(r"[—:-]\s*\.?$", s):
            continue

        s_lower = s.lower()
        if any(re.search(pat, s_lower) for pat in _FALLBACK_NOISE_PATTERNS):
            continue
        if s_lower in seen:
            continue
        seen.add(s_lower)

        s_terms = {_normalize_term(w) for w in re.findall(r"[a-z0-9]+", s_lower)}
        overlap = q_terms & s_terms
        if not overlap:
            continue

        coverage = len(overlap) / max(len(q_terms), 1)
        density = len(overlap) / max(len(s_terms), 1)

        def_boost = 0.0
        if is_definition_q:
            if any(
                re.search(rf"\b{re.escape(term)}s?\s+(is|are|means|refers to|is called)\b", s_lower)
                for term in q_terms
            ):
                def_boost = 0.5
            elif re.search(r"\b(is a|are a|is the|means|refers to|is called)\b", s_lower):
                def_boost = 0.2

        score = coverage * 0.75 + density * 0.25 + def_boost
        candidates.append((coverage, score, len(overlap), s))

    if candidates:
        candidates.sort(key=lambda item: (item[0], item[1], item[2]), reverse=True)
        top_sentences = [item[3] for item in candidates[:max_sentences]]
        return clean_answer("\n".join(f"- {st}" for st in top_sentences))

    readable = [
        s.strip()
        for s in raw_sentences
        if 25 <= len(s.strip()) <= 220
        and s.strip()[0].isupper()
        and not s.strip().endswith("?")
        and not any(re.search(pat, s.lower()) for pat in _FALLBACK_NOISE_PATTERNS)
    ][:2]
    if readable:
        return clean_answer("\n".join(f"- {st}" for st in readable))

    return "I could not find this information in the textbook."
