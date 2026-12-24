# EduAssist

### An AI-Powered RAG-Based Academic Learning Platform

EduAssist is an interactive academic learning platform that uses Retrieval-Augmented Generation (RAG) to make educational content more accessible, engaging and easier to understand.

The platform enables students to explore structured lessons, understand concepts through visual explanations, assess their knowledge through quizzes and receive context-aware academic assistance.

---

## Key Features

- **RAG-Based Learning Assistant** — Retrieves relevant information from textbook-based knowledge sources to provide context-aware academic responses.
- **Interactive Learning Modules** — Organises academic content into chapters and smaller learning sections.
- **Visual Learning** — Uses illustrations, diagrams, and interactive graphics to explain complex concepts.
- **Simplified Explanations** — Presents academic concepts in an accessible and structured manner.
- **Interactive Quizzes** — Helps students evaluate their understanding of individual chapters.
- **Read-Aloud Support** — Supports learning through spoken explanations.

---

## Academic Coverage

| Class   | Subject               |
| ------- | --------------------- |
| Class 5 | Environmental Studies |
| Class 6 | Social Science        |
| Class 7 | Science               |
| Class 8 | Science               |

The application contains learning routes for Classes 5–8. 

---

## System Architecture

EduAssist follows a modular architecture that integrates a Next.js frontend with a Python-based RAG backend.

```mermaid
flowchart TD
    A[Student] --> B[Next.js Learning Interface]
    B --> C[Python API Backend]
    C --> D[Query Processing]
    D --> E[Query Embedding]
    E --> F[FAISS Similarity Search]
    G[Textbook Knowledge Base] --> H[Text Extraction and Chunking]
    H --> I[Vector Embeddings]
    I --> F
    F --> J[Relevant Context Retrieval]
    J --> K[Response Generation]
    K --> L[Structured Academic Response]
    L --> B
```

---

## How the RAG Pipeline Works

1. Academic documents are processed to extract relevant textual content.
2. Extracted content is divided into smaller, meaningful chunks.
3. Text chunks are converted into vector embeddings.
4. Embeddings are stored in a FAISS similarity-search index.
5. Student queries are processed and converted into embeddings.
6. Relevant academic passages are retrieved through similarity search.
7. Retrieved context is used for response generation.
8. The generated response is presented through the learning interface.

This approach is designed to improve contextual relevance and reduce unsupported responses by grounding academic assistance in retrieved learning material.

---

## Technology Stack

| Layer               | Technologies                   |
| ------------------- | ------------------------------ |
| Frontend            | Next.js, React, TypeScript     |
| Styling             | Tailwind CSS                   |
| Backend             | Python, Flask                  |
| AI Architecture     | Retrieval-Augmented Generation |
| Vector Search       | FAISS                          |
| Response Generation | Google Gemini API              |
| Data Processing     | Python, JSON                   |
| Version Control     | Git and GitHub                 |

---

## Project Structure

```text
EduAssist/
│
├── app/                  # Application pages and API routes
│   ├── api/              # Learning API routes
│   ├── child/learn/      # Academic learning modules
│   ├── globals.css      # Global styling
│   └── page.tsx         # Landing page
│
├── components/
│   ├── learning/        # Interactive learning components
│   └── sst-journal/     # Journal-based learning interface
│
├── data/
│   └── learning/        # Learning data types and local content
│
├── lib/                 # Application utility functions
│
├── rag/                 # RAG backend
│   ├── api.py
│   ├── ingest.py
│   ├── chunker.py
│   ├── embeddings.py
│   ├── retriever.py
│   ├── generator.py
│   └── requirements.txt
│
├── package.json
├── .gitignore
└── README.md
```

---


## Future Enhancements

- Expansion to additional classes and subjects
- Multilingual academic assistance
- Personalised learning recommendations
- Adaptive difficulty levels
- Improved retrieval and response evaluation
- Enhanced accessibility features

---

## Educational Content and Copyright

EduAssist is an academic project developed for educational and
demonstration purposes.

NCERT textbooks serve as a reference source for the local academic
knowledge base. Rights to the original textbook content remain with
the respective copyright holders.

Textbook source documents, extracted passages and generated knowledge
base artifacts have been excluded from the public repository pending
redistribution permissions.

Official educational resources:

https://ncert.nic.in/textbook.php

---
