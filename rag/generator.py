import os
import re
import time
from pathlib import Path

from dotenv import load_dotenv
from google import genai

from .retriever import load_retriever, search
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
    """
    Generate Gemini content with automatic retry for temporary 503 errors.
    """
    delays = [2, 4, 8]

    for attempt in range(max_retries):
        try:
            return client.models.generate_content(
                model=model,
                contents=contents,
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
You are an educational assistant for Class 8 students.

Answer the student's question using ONLY the textbook context provided below.

Rules:
- Use simple and easy English.
- Keep the answer clear and understandable.
- Do not add information that is not present in the context.
- If the answer cannot be found in the context, say:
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

    print(f"All Gemini models exhausted ({last_error}). Using textbook context fallback.")
    return extract_context_fallback(question, context)


def generate_chapter_content(chapter_title, context):
    prompt = f"""
You are an educational assistant for Class 8 students.

Create detailed learning content for the textbook chapter given below.

CHAPTER:
{chapter_title}

Use ONLY the textbook context provided below.

Generate valid JSON in exactly this structure:

{{
  "overview": "A simple introduction to the chapter.",

  "sections": [
    {{
      "title": "Section title",

      "story": "A short relatable story or everyday situation that introduces the topic.",

      "mainIdea": "The main idea explained in very simple language.",

      "theoryPoints": [
        "Short theory point 1.",
        "Short theory point 2.",
        "Short theory point 3.",
        "Short theory point 4.",
        "Short theory point 5.",
        "Short theory point 6."
      ],

      "flowchart": [
        "First step or idea",
        "Second step or idea",
        "Third step or idea",
        "Fourth step or idea"
      ],

      "importantTerms": [
        {{
          "term": "Important term",
          "meaning": "Simple meaning."
        }}
      ],

      "example": "A simple example supported by the textbook.",

      "imagePrompt": "A simple educational illustration showing the main concept of this section.",

      "keyPoints": [
        "Important point 1",
        "Important point 2",
        "Important point 3",
        "Important point 4"
      ],

      "miniCheck": {{
        "question": "A simple question about this section.",
        "options": [
          "Option 1",
          "Option 2",
          "Option 3",
          "Option 4"
        ],
        "correctAnswer": 0,
        "explanation": "Short explanation of the answer."
      }}
    }}
  ]
}}

Rules:

- Use simple Class 8 English suitable for neurodivergent learners.
- Keep sentences short, clear, and predictable.
- Break information into small chunks.
- Do not use long textbook-style paragraphs.
- Explain the important theory without removing important concepts.
- Create 5 to 7 theoryPoints for every section.
- Each theory point should be 1 or 2 short sentences.
- Create a flowchart with 4 to 7 short sequential steps whenever the topic involves a process, relationship, or sequence.
- The flowchart must be easy to follow from beginning to end.
- Create importantTerms only for genuinely important textbook terms.
- Include a simple example when one is supported by the textbook.
- Create an imagePrompt that visually explains the main concept.
- The imagePrompt must be based only on information present in the textbook.
- Use ONLY the textbook context.
- Do not invent facts, examples, definitions, processes, or relationships.
- Preserve important textbook terminology.
- Create exactly 4 keyPoints for each section.
- Create exactly one miniCheck for every section.
- Each miniCheck must contain exactly 4 options.
- correctAnswer must be the zero-based index of the correct option.
- Return ONLY valid JSON.
- Do not use Markdown code fences.
- Do not mention RAG, FAISS, embeddings, Gemini, or AI.

TEXTBOOK CONTEXT:
{context}
"""

    last_error = None
    for model_name in FALLBACK_MODELS:
        try:
            response = generate_with_retry(
                model=model_name,
                contents=prompt
            )
            return response.text
        except Exception as e:
            last_error = e
            print(f"Model {model_name} failed: {e}. Trying fallback model...")
            continue

    raise RuntimeError(f"Failed to generate chapter content with any Gemini model: {last_error}")


def main():
    print("Loading RAG system...")
    index, metadata, model = load_retriever()

    print("\nRAG + Gemini Generator")
    print("=" * 60)

    while True:
        question = input("\nAsk a question (type 'exit' to stop): ")
        if question.lower() == "exit":
            break

        results = search(
            question,
            index,
            metadata,
            model,
            top_k=3
        )

        context_parts = []
        for result in results:
            context_parts.append(
                f"Page {result['page']}:\n{result['text']}"
            )

        context = "\n\n".join(context_parts)
        answer = generate_answer(question, context)

        print("\nAI Answer")
        print("=" * 60)
        print(answer)

        print("\nSources")
        print("=" * 60)
        for result in results:
            print(f"Page {result['page']}")


if __name__ == "__main__":
    main()
