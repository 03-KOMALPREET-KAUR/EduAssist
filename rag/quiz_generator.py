from .generator import client
from .retriever import load_retriever, search


def generate_quiz(context, question_count=5):

    prompt = f"""
You are an educational quiz generator for Class 8 students.

Create exactly {question_count} multiple-choice questions using ONLY
the textbook context provided below.

Rules:

- Each question must have exactly 4 options.
- Only one option must be correct.
- Use simple English suitable for Class 8 students.
- Questions should be clear and easy to read for neurodivergent learners.
- Keep question wording short and direct.
- Do not use information outside the textbook context.
- Do not mention RAG, FAISS, embeddings, Gemini, or the AI system.
- Return ONLY valid JSON.
- Do not use markdown or code fences.

SECTION COVERAGE RULE:

- The textbook context contains multiple sections from one complete chapter.
- Identify the major concepts covered across the different sections before creating questions.
- Spread the questions across different sections or major concepts whenever possible.
- Do not create several questions that test the same small idea.
- With {question_count} questions, prioritize broad chapter coverage.
- Prefer questions from different parts of the chapter rather than repeatedly testing one section.
- If some sections contain more important concepts than others, prioritize the important concepts while still maintaining variety.
- Do not force a question from every section when there are more sections than questions.
- Each question should test a meaningfully different concept, fact, process, example, or relationship when supported by the textbook.

QUESTION QUALITY:

- Use only concepts explicitly supported by the textbook context.
- Avoid trivial repetition.
- Mix different question types where the textbook allows:
  definitions, concepts, examples, effects, processes, comparisons, and applications.
- Do not make every question a simple definition question.
- Keep the difficulty appropriate for Class 8.
- Make distractors plausible but clearly incorrect based on the textbook.

JSON format:

[
  {{
    "question": "Question here",
    "options": [
      "Option A",
      "Option B",
      "Option C",
      "Option D"
    ],
    "correctAnswer": 0
  }}
]

correctAnswer must be the option number:
0 = first option
1 = second option
2 = third option
3 = fourth option

TEXTBOOK CONTEXT:
{context}
"""

    response = client.models.generate_content(
        model="gemini-3.6-flash",
        contents=prompt
    )

    return response.text


def main():

    print("Loading RAG system...")

    index, metadata, model = load_retriever()

    print("\nRAG Quiz Generator")
    print("=" * 60)

    question = input("\nEnter a topic/question: ")

    results = search(
        question,
        index,
        metadata,
        model,
        top_k=5
    )

    context_parts = []

    for result in results:
        context_parts.append(
            f"Page {result['page']}:\n{result['text']}"
        )

    context = "\n\n".join(context_parts)

    print("\nGenerating quiz...")

    quiz = generate_quiz(context)

    print("\nGenerated Quiz")
    print("=" * 60)
    print(quiz)

    print("\nSources")
    print("=" * 60)

    for result in results:
        print(f"Page {result['page']}")


if __name__ == "__main__":
    main()



