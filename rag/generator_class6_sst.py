from .answer_format import ANSWER_FORMAT_RULES, clean_answer
from .generator_class7 import (
    FALLBACK_MODELS,
    generate_with_retry,
)


def generate_answer(question, context):
    prompt = f"""
You are a friendly learning assistant for Class 6 Social Science students.

Answer the student's question using only the textbook context provided.

Rules:
- Use simple, age-appropriate English.
- Explain the idea; do not copy page headings, page numbers or activity questions.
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

    print(f"All Gemini models exhausted ({last_error}). Using textbook sentence selector.")
    return None
