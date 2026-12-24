"""
Class 5 EVS "Ask the guide" service (port 5003).

Run from the NeuroConnect folder:
    python -m rag.api_class5_evs
"""

from flask import Flask, jsonify, request
from flask_cors import CORS

from .generator_class5_evs import generate_answer
from .retriever_class5_evs import load_retriever, search

app = Flask(__name__)
CORS(app, resources={r"/*": {"origins": ["http://localhost:3000", "http://127.0.0.1:3000"]}})

print("Loading Class 5 EVS RAG system...")
index, metadata, model = load_retriever()
print("Class 5 EVS RAG system ready!")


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
        if not any(c.get("chapterNumber") == chapter_number for c in metadata):
            return jsonify({"error": "Class 5 EVS chapter not found"}), 404

    results = search(question.strip(), index, metadata, model, top_k=3, chapter_number=chapter_number)
    if not results:
        return jsonify({"answer": "I could not find relevant information in the textbook.", "sources": []})

    context = "\n\n".join(f"Page {r['page']}:\n{r['text']}" for r in results)
    try:
        answer = generate_answer(question.strip(), context)
    except Exception:
        app.logger.exception("Class 5 EVS answer generation failed")
        return jsonify({"error": "The answer could not be generated right now. Please try again."}), 502

    return jsonify({
        "answer": answer,
        "sources": [
            {"page": r["page"], "chapterNumber": r["chapterNumber"], "chapterTitle": r["chapterTitle"]}
            for r in results
        ],
    })


@app.route("/health", methods=["GET"])
def health():
    return jsonify({"status": "ok", "message": "NeuroConnect Class 5 EVS RAG API is running"})


if __name__ == "__main__":
    app.run(host="127.0.0.1", port=5003, debug=False)
