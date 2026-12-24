from flask import Flask, request, jsonify
from flask_cors import CORS

from .generator import extract_context_fallback, generate_answer, generate_chapter_content
from .visual_planner import plan_visual
from .quiz_generator import generate_quiz
from .retriever import load_retriever, search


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
print("Loading RAG system...")

index, metadata, model = load_retriever()

print("RAG system ready!")


@app.route("/ask", methods=["POST"])
def ask():

    data = request.get_json()

    question = data.get("question", "").strip()

    if not question:
        return jsonify({
            "error": "Question is required"
        }), 400

    # Retrieve relevant textbook content
    results = search(
        question,
        index,
        metadata,
        model,
        top_k=5
    )

    # Build context
    context_parts = []

    for result in results:
        context_parts.append(
            f"Page {result['page']}:\n{result['text']}"
        )

    context = "\n\n".join(context_parts)

    # Generate answer using Gemini (with automatic model fallback and context extraction)
    try:
        answer = generate_answer(
            question,
            context
        )
    except Exception:
        app.logger.exception("Class 8 answer generation failed; using extractive context fallback")
        answer = extract_context_fallback(question, context)

    # Return answer + sources
    sources = [
        result["page"]
        for result in results
    ]

    return jsonify({
        "answer": answer,
        "sources": sources
    })
@app.route("/generate-chapter/<int:chapter_number>", methods=["POST"])
def generate_chapter(chapter_number):

    import json
    import os

    chapter_titles = {
        1: "Crop Production and Management",
        2: "Microorganisms: Friend and Foe",
        3: "Synthetic Fibres and Plastics",
        4: "Materials: Metals and Non-Metals",
        5: "Coal and Petroleum",
        6: "Combustion and Flame",
        7: "Conservation of Plants and Animals",
        8: "Cell — Structure and Functions",
        9: "Reproduction in Animals",
        10: "Reaching the Age of Adolescence",
        11: "Force and Pressure",
        12: "Friction",
        13: "Sound",
        14: "Chemical Effects of Electric Current",
        15: "Some Natural Phenomena",
        16: "Light",
        17: "Stars and the Solar System",
        18: "Pollution of Air and Water",
    }

    chapter_title = chapter_titles.get(
        chapter_number,
        f"Chapter {chapter_number}"
    )

    # Retrieve only chunks belonging to this chapter.
    results = search(
        chapter_title,
        index,
        metadata,
        model,
        top_k=30,
        chapter_number=chapter_number
    )

    if not results:
        return jsonify({
            "error": "No textbook content found for this chapter."
        }), 404

    # Use a smaller context to avoid oversized Gemini requests.
    context_parts = []

    for result in results:
        context_parts.append(
            f"Page {result['page']}:\n{result['text']}"
        )

    context = "\n\n".join(context_parts)

    try:
        chapter_text = generate_chapter_content(
            chapter_title,
            context
        )

        chapter_data = json.loads(chapter_text)

        # Ask Llama to choose the best visual for every section.
        for section in chapter_data.get("sections", []):
            try:
                visual_result = plan_visual(
                    section.get("title", ""),
                    section.get("story", ""),
                    section.get("example", ""),
                    section.get("keyPoints", [])
                )

                section["visualType"] = visual_result.get(
                    "visualType",
                    "ai_illustration"
                )

                section["visualPlan"] = visual_result.get(
                    "visualPlan",
                    {}
                )

            except Exception as e:
                print(
                    f"Visual planning failed for "
                    f"{section.get('title', 'Unknown section')}: {e}"
                )

                section["visualType"] = "ai_illustration"
                section["visualPlan"] = {}

    except json.JSONDecodeError:
        return jsonify({
            "error": "Chapter generation returned invalid JSON.",
            "raw": chapter_text
        }), 500

    except Exception as e:
        return jsonify({
            "error": "Chapter generation failed.",
            "details": str(e)
        }), 500

    chapter_data["chapterNumber"] = chapter_number
    chapter_data["chapterTitle"] = chapter_title

    cache_dir = os.path.join(
        os.path.dirname(__file__),
        "chapter_cache"
    )

    os.makedirs(cache_dir, exist_ok=True)

    cache_file = os.path.join(
        cache_dir,
        f"chapter-{chapter_number}.json"
    )

    with open(cache_file, "w", encoding="utf-8") as file:
        json.dump(
            chapter_data,
            file,
            ensure_ascii=False,
            indent=2
        )

    return jsonify({
        "chapterNumber": chapter_number,
        "chapterTitle": chapter_title,
        "cached": False,
        "message": "Chapter generated and cached successfully."
    })
@app.route("/chapter/<int:chapter_number>", methods=["GET"])
def chapter(chapter_number):
    # CACHE_CHECK_FOR_CHAPTER
    

    import json
    import os

    cache_file = os.path.join(
        os.path.dirname(__file__),
        "chapter_cache",
        f"chapter-{chapter_number}.json"
    )

    if not os.path.exists(cache_file):
        return jsonify({
            "error": "Chapter cache not found",
            "message": "Generate the chapter content first."
        }), 404

    try:
        with open(cache_file, "r", encoding="utf-8") as file:
            chapter_data = json.load(file)
    except (json.JSONDecodeError, OSError):
        return jsonify({
            "error": "Could not read chapter cache"
        }), 500

    return jsonify({
        "chapterNumber": chapter_number,
        "chapterTitle": chapter_data.get("chapterTitle", f"Chapter {chapter_number}"),
        "content": chapter_data
    })

@app.route("/quiz", methods=["POST"])
def quiz():

    data = request.get_json()

    topic = data.get("topic", "").strip()

    if not topic:
        return jsonify({
            "error": "Topic is required"
        }), 400

    # Retrieve relevant textbook content
    results = search(
        topic,
        index,
        metadata,
        model,
        top_k=5
    )

    # Build context
    context_parts = []

    for result in results:
        context_parts.append(
            f"Page {result['page']}:\n{result['text']}"
        )

    context = "\n\n".join(context_parts)

    # Generate quiz using Gemini
    quiz_text = generate_quiz(
        context,
        question_count=5
    )

    # Convert Gemini JSON text into Python object
    import json

    try:
        quiz_data = json.loads(quiz_text)
    except json.JSONDecodeError:
        return jsonify({
            "error": "Quiz generation returned invalid JSON",
            "raw": quiz_text
        }), 500

    sources = [
        result["page"]
        for result in results
    ]

    return jsonify({
        "quiz": quiz_data,
        "sources": sources
    })

@app.route("/health", methods=["GET"])
def health():

    return jsonify({
        "status": "ok",
        "message": "NeuroConnect RAG API is running"
    })


if __name__ == "__main__":
    app.run(
        host="127.0.0.1",
        port=5000,
        debug=True
    )
