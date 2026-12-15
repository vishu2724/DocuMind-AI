# 🧠 DocuMind AI — Intelligent Document Research Assistant

DocuMind AI is a full-stack, AI-powered document research assistant built using Retrieval-Augmented Generation (RAG). It enables users to upload PDF documents, ask natural language questions, and receive context-aware answers supported by source citations and page references.

The application combines semantic search, cloud-based vector storage, and large language models to make document exploration more efficient and reliable.

## 🔗 Live Demo

- **Frontend:** [Live Application](https://documind-ai-ochre-chi.vercel.app/)
- **Backend:** [FastAPI Swagger Documentation](https://documind-ai-backend-gfqm.onrender.com/docs)

> The backend is hosted on Render's free tier. The initial request may take longer due to cold starts.

## ✨ Features

- **PDF Document Processing:** Upload and process PDF documents using PyMuPDF.
- **Intelligent Chunking:** Split documents into overlapping chunks to preserve contextual information.
- **Semantic Search:** Generate 384-dimensional embeddings using the Gemini Embedding API.
- **Cloud Vector Storage:** Store and retrieve document embeddings using Upstash Vector.
- **Document-Specific Retrieval:** Use metadata filtering to retrieve information from the active document.
- **RAG-Based Question Answering:** Generate context-aware answers using LangChain and Groq.
- **Source Citations:** Display referenced document names and page numbers alongside AI-generated answers.
- **Citation Validation:** Validate generated source IDs against retrieved sources.
- **Context-Aware Responses:** Instruct the LLM to avoid unsupported answers when sufficient document context is unavailable.
- **Interactive Chat Interface:** Modern dark-themed interface with Markdown rendering, loading indicators, and error handling.
- **Cloud Deployment:** Independently deployed frontend, backend, and vector database.

## 🏗️ System Architecture

```mermaid
flowchart TD
    U[User] --> F[React Frontend - Vercel]
    F --> API[FastAPI Backend - Render]

    API --> UP[PDF Upload]
    UP --> P[PyMuPDF Document Loader]
    P --> C[Recursive Text Splitter]
    C --> E[Gemini Embedding API]
    E --> V[(Upstash Vector Database)]

    API --> Q[User Question]
    Q --> QE[Gemini Query Embeddings]
    QE --> R[Semantic Search and Metadata Filtering]
    V --> R
    R --> CT[Retrieved Document Context]
    CT --> L[LangChain RAG Pipeline]
    L --> G[Groq LLM]
    G --> CV[Citation Validation]
    CV --> F
```

## ⚙️ How It Works

### 1. Document Ingestion Pipeline

1. The user uploads a PDF document through the React interface.
2. FastAPI receives the document and assigns a unique document ID.
3. PyMuPDF extracts text and page-level metadata.
4. RecursiveCharacterTextSplitter divides the text into chunks of 1,000 characters with an overlap of 200 characters.
5. Gemini generates 384-dimensional vector embeddings for each chunk.
6. Embeddings, document IDs, filenames, and page metadata are stored in Upstash Vector.

### 2. Retrieval and Generation Pipeline

1. The user submits a question about the uploaded document.
2. The question is converted into a vector embedding.
3. Upstash performs semantic similarity search using cosine similarity.
4. Metadata filtering restricts retrieval to the active document.
5. The top three relevant chunks are retrieved.
6. LangChain constructs a prompt containing the question, retrieved context, and generation instructions.
7. The Groq-hosted LLM generates an answer with source citations.
8. Citation validation checks the referenced source IDs.
9. The frontend renders the answer and its referenced sources.

## 🛠️ Tech Stack

| Layer               | Technologies                   |
| ------------------- | ------------------------------ |
| Frontend            | React.js, Vite, Tailwind CSS   |
| UI Components       | Lucide React, React Markdown   |
| API Communication   | Axios                          |
| Backend             | Python, FastAPI, Uvicorn       |
| RAG Framework       | LangChain                      |
| Document Processing | PyMuPDF                        |
| Text Chunking       | RecursiveCharacterTextSplitter |
| Embedding Model     | Gemini Embedding API           |
| Vector Database     | Upstash Vector                 |
| LLM                 | GPT-OSS-120B via Groq          |
| Package Management  | uv, npm                        |
| Frontend Deployment | Vercel                         |
| Backend Deployment  | Render                         |
| Version Control     | Git, GitHub                    |

## 📂 Project Structure

```text
DocuMind-AI/
│
├── src/
│   └── documind_ai/
│       ├── __init__.py
│       ├── main.py
│       ├── document_loader.py
│       ├── text_splitter.py
│       ├── embeddings.py
│       ├── vector_store.py
│       ├── retriever.py
│       └── rag.py
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── Sidebar.jsx
│   │   │   ├── ChatWindow.jsx
│   │   │   ├── ChatInput.jsx
│   │   │   ├── Message.jsx
│   │   │   └── SourceCard.jsx
│   │   ├── services/
│   │   │   └── api.js
│   │   ├── App.jsx
│   │   ├── index.css
│   │   └── main.jsx
│   ├── package.json
│   └── vite.config.js
│
├── uploads/
├── .env.example
├── .gitignore
├── .python-version
├── pyproject.toml
├── uv.lock
└── README.md
```

## 🚀 Getting Started

### Prerequisites

- Python 3.12
- Node.js and npm
- uv package manager
- Groq API key
- Gemini API key
- Upstash Vector account

### 1. Clone the Repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
cd DocuMind-AI
```

### 2. Backend Setup

Install Python dependencies:

```bash
uv sync
```

Create a `.env` file in the project root:

```env
GROQ_API_KEY=your_groq_api_key
GOOGLE_API_KEY=your_gemini_api_key
UPSTASH_VECTOR_REST_URL=your_upstash_url
UPSTASH_VECTOR_REST_TOKEN=your_upstash_token
```

Create an Upstash Vector index with the following configuration:

| Parameter         | Value                   |
| ----------------- | ----------------------- |
| Index Type        | Dense                   |
| Dimensions        | 384                     |
| Similarity Metric | Cosine                  |
| Embeddings        | Custom / Bring Your Own |

Start the FastAPI server:

```bash
uv run uvicorn documind_ai.main:app --reload --app-dir src
```

The backend will be available at:

```text
http://127.0.0.1:8000
```

Interactive API documentation:

```text
http://127.0.0.1:8000/docs
```

### 3. Frontend Setup

Navigate to the frontend directory:

```bash
cd frontend
npm install
```

Create a `.env` file inside the frontend directory:

```env
VITE_API_URL=http://127.0.0.1:8000
```

Start the development server:

```bash
npm run dev
```

Open:

```text
http://localhost:5173
```

## 📡 API Endpoints

| Method | Endpoint    | Description                          |
| ------ | ----------- | ------------------------------------ |
| GET    | `/`         | Welcome endpoint                     |
| GET    | `/health`   | Backend health check                 |
| POST   | `/upload`   | Upload and process a PDF             |
| POST   | `/retrieve` | Retrieve relevant document chunks    |
| POST   | `/chat`     | Generate an AI answer with citations |

### Upload a Document

**POST `/upload`**

Content-Type: `multipart/form-data`

```bash
curl -X POST http://127.0.0.1:8000/upload \
  -F "file=@document.pdf"
```

Example response:

```json
{
  "message": "PDF processed and stored successfully",
  "document_id": "unique-document-id",
  "filename": "document.pdf",
  "total_pages": 11,
  "total_chunks": 53,
  "stored_chunks": 53
}
```

### Ask a Question

**POST `/chat`**

Request:

```json
{
  "question": "What is multi-head attention?",
  "document_id": "unique-document-id"
}
```

Illustrative response:

```json
{
  "question": "What is multi-head attention?",
  "document_id": "unique-document-id",
  "answer": "Multi-head attention allows the model to attend to information from different representation subspaces [1].",
  "sources": [
    {
      "source_id": 1,
      "filename": "document.pdf",
      "page": 4
    }
  ]
}
```

## 🧩 Key Engineering Decisions

### Modular RAG Architecture

Document loading, chunking, embedding generation, vector storage, retrieval, and response generation are implemented as independent modules. This separation makes individual components easier to maintain and replace.

### Metadata-Based Retrieval

Every document is assigned a unique ID. Vector search uses metadata filtering to restrict retrieved chunks to the selected document.

### Citation Validation

Generated citation IDs are checked against the retrieved source IDs. Invalid references trigger a retry mechanism, helping reduce fabricated source references.

This validation checks citation identifiers rather than guaranteeing the factual correctness of every generated claim.

### Cloud-Based Embeddings

The project initially used local BGE embeddings and a Docker-hosted Qdrant database. It was later migrated to Gemini embeddings and Upstash Vector to reduce backend resource requirements and simplify cloud deployment.

### Independent Deployment

The frontend and backend are deployed independently, while document embeddings are persisted in a managed cloud vector database.


## 👨‍💻 Author

**Vishu Bhardwaj**

B.Tech — Computer Science and Engineering (Artificial Intelligence)

Interested in Generative AI, Retrieval-Augmented Generation, AI agents, and full-stack development.

---

⭐ If you find this project useful, consider giving the repository a star.
