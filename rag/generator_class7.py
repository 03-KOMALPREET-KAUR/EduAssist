import os
import re
import time
from pathlib import Path

from dotenv import load_dotenv
from google import genai

from .answer_format import ANSWER_FORMAT_RULES, clean_answer, select_fallback_sentences


# Load environment variables (supports Next.js .env.local as well as .env)
root_dir = Path(__file__).resolve().parent.parent
load_dotenv(root_dir / ".env.local")
load_dotenv(root_dir / ".env")
load_dotenv()

API_KEY = os.getenv("GEMINI_API_KEY") or os.getenv("NEXT_PUBLIC_GEMINI_API_KEY")

if not API_KEY:
    raise ValueError("GEMINI_API_KEY not found in .env or .env.local file")

client = genai.Client(api_key=API_KEY)

FALLBACK_MODELS = [
    "gemini-2.5-flash",
    "gemini-2.0-flash",
    "gemini-1.5-flash",
    "gemini-2.5-flash-lite",
    "gemini-1.5-flash-8b",
]

STOP_WORDS = {
    "what", "where", "when", "which", "who", "why", "how", "is", "are",
    "was", "were", "do", "does", "did", "the", "a", "an", "and", "or",
    "in", "on", "at", "to", "for", "of", "with", "by", "from", "about",
    "can", "could", "should", "would", "tell", "explain", "describe", "me"
}


def extract_context_fallback(question, context):
    """
    Extractive fallback that retrieves relevant sentences from textbook context
    when AI API quotas are exceeded or network is unreachable.
    """
    return select_fallback_sentences(question, context)


def generate_with_retry(model, contents, max_retries=3):
    delays = [2, 4, 8]

    for attempt in range(max_retries):
        try:
            return client.models.generate_content(
                model=model,
                contents=contents
            )
        except Exception as e:
            error_text = str(e)
            if "429" in error_text:
                raise

            is_temporary = (
                "503" in error_text
                or "UNAVAILABLE" in error_text
                or "high demand" in error_text.lower()
                or "temporarily unavailable" in error_text.lower()
            )

            if not is_temporary or attempt == max_retries - 1:
                raise

            delay = delays[min(attempt, len(delays) - 1)]
            print(
                f"Gemini {model} temporarily unavailable. Retrying in {delay} seconds "
                f"(attempt {attempt + 1}/{max_retries})..."
            )
            time.sleep(delay)


def generate_answer(question, context):
    prompt = f"""
You are a friendly educational assistant for Grade 7 students.

Answer the student's question using only the textbook context provided.

Rules:
- Use simple, age-appropriate English.
- Keep sentences short and clear.
- Explain ideas step by step when helpful.
- Do not add facts that are not supported by the context.
- If the context does not contain the answer, say:
  "I could not find this information in the textbook."
- Do not mention RAG, FAISS, embeddings, Gemini, or the AI system.

{ANSWER_FORMAT_RULES}

TEXTBOOK CONTEXT:
{context}

STUDENT QUESTION:
{question}

ANSWER:
"""

    last_error = None
    for model_name in FALLBACK_MODELS:
        try:
            response = generate_with_retry(
                model=model_name,
                contents=prompt
            )
            answer = getattr(response, "text", None)
            if answer and answer.strip():
                return clean_answer(answer)
        except Exception as e:
            last_error = e
            print(f"Model {model_name} failed: {e}. Trying fallback model...")
            continue

    # If all models failed or hit rate limits (429), fall back to extractive textbook context
    print(f"All Gemini models exhausted ({last_error}). Using textbook context fallback.")
    return extract_context_fallback(question, context)
