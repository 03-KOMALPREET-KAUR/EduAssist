from flask import Flask, request, jsonify
from flask_cors import CORS

from .generator_class7 import extract_context_fallback, generate_answer
from .retriever_class7 import load_retriever, search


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

print("Loading Class 7 RAG system...")
index, metadata, model = load_retriever()
print("Class 7 RAG system ready!")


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
            chunk.get("class") == 7
            and chunk.get("chapterNumber") == chapter_number
            for chunk in metadata
        ):
            return jsonify({"error": "Class 7 chapter not found"}), 404

    results = search(
        question.strip(),
        index,
        metadata,
        model,
        top_k=5,
        chapter_number=chapter_number
    )

    if not results:
        return jsonify({
            "answer": "I could not find relevant information in the textbook.",
            "sources": []
        })

    context = "\n\n".join(
        f"Page {result['page']}:\n{result['text']}"
        for result in results
    )

    try:
        answer = generate_answer(question.strip(), context)
    except Exception:
        app.logger.exception("Class 7 answer generation failed, falling back to textbook context extraction")
        answer = extract_context_fallback(question.strip(), context)

    return jsonify({
        "answer": answer,
        "sources": [
            {
                "page": result["page"],
                "chapterNumber": result["chapterNumber"],
                "chapterTitle": result["chapterTitle"]
            }
            for result in results
        ]
    })


@app.route("/health", methods=["GET"])
def health():
    return jsonify({
        "status": "ok",
        "message": "NeuroConnect Class 7 RAG API is running"
    })


if __name__ == "__main__":
    app.run(
        host="127.0.0.1",
        port=5001,
        debug=False
    )
