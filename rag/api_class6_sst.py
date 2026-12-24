from flask import Flask, request, jsonify
from flask_cors import CORS

from .retriever_class6_sst import load_retriever, search
from .answer_selector_class6_sst import select_answer
from .answer_format import clean_answer

# Gemini writes the answer from the retrieved pages, like Classes 7 and 8.
# If it is unavailable (no API key, quota), the textbook sentence picker is used.
try:
    from .generator_class6_sst import generate_answer
except Exception as error:  # e.g. GEMINI_API_KEY missing
    print(f"Class 6 answers will use textbook sentences only: {error}")
    generate_answer = None

app = Flask(__name__)

CORS(
    app,
    resources={
        r"/*": {
            "origins": [
                "http://localhost:3000",
                "http://127.0.0.1:3000"
            ]
        }
    }
)

print("Loading Class 6 SST retrieval system...")
index, metadata, model = load_retriever()
print("Class 6 SST retrieval system ready!")


@app.route("/ask", methods=["POST"])
def ask():
    data = request.get_json(silent=True) or {}
    question = data.get("question", "")

    if not isinstance(question, str) or not question.strip():
        return jsonify({"error": "Question is required"}), 400

    chapter_number = data.get("chapterNumber")

    if chapter_number is not None:
        try:
            chapter_number = int(chapter_number)
        except (TypeError, ValueError):
            return jsonify({"error": "chapterNumber must be an integer"}), 400

        if not any(
            chunk.get("class") == 6
            and chunk.get("chapterNumber") == chapter_number
            for chunk in metadata
        ):
            return jsonify({"error": "Class 6 SST chapter not found"}), 404

    results = search(
        question.strip(),
        index,
        metadata,
        model,
        top_k=5,
        chapter_number=chapter_number
    )

    selected = select_answer(question.strip(), results)
    answer = None

    if generate_answer and results and not selected.get("direct", False):
        context = "\n\n".join(
            f"Page {result['page']}:\n{result['text']}"
            for result in results
        )
        try:
            answer = generate_answer(question.strip(), context)
        except Exception:
            app.logger.exception("Class 6 answer generation failed; using textbook sentences")

    sources = selected["sources"] or [
        {
            "chapterNumber": result["chapterNumber"],
            "chapterTitle": result["chapterTitle"],
            "page": result["page"]
        }
        for result in results
    ]

    return jsonify({
        # Short plain-text points, the same format as the other assistants.
        "answer": answer or clean_answer(selected["answer"]),
        "sources": sources if answer else selected["sources"],
        "results": [
            {
                "text": result["text"],
                "page": result["page"],
                "chapterNumber": result["chapterNumber"],
                "chapterTitle": result["chapterTitle"],
                "score": result["score"]
            }
            for result in results
        ]
    })


@app.route("/health", methods=["GET"])
def health():
    return jsonify({
        "status": "ok",
        "message": "NeuroConnect Class 6 SST retrieval API is running"
    })


if __name__ == "__main__":
    app.run(host="127.0.0.1", port=5002, debug=False)
