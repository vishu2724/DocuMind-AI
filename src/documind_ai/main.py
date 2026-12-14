from fastapi import FastAPI, UploadFile, File, HTTPException
from pathlib import Path
import shutil
from uuid import uuid4
from pydantic import BaseModel
import re
from documind_ai.vector_store import store_documents
from documind_ai.document_loader import load_pdf
from documind_ai.text_splitter import split_documents
from documind_ai.retriever import retrieve_documents
from documind_ai.rag import generate_answer
from fastapi.middleware.cors import CORSMiddleware


app = FastAPI(title="DocuMind AI")
app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",
        "https://documind-ai-ochre-chi.vercel.app/",
    ],
    allow_credentials=False,
    allow_methods=["*"],
    allow_headers=["*"],
)


# Upload directory
UPLOAD_DIR = Path("uploads")
UPLOAD_DIR.mkdir(exist_ok=True)


# Request models
class RetrieveRequest(BaseModel):
    query: str
    document_id: str


class ChatRequest(BaseModel):
    question: str
    document_id: str


# Home endpoint
@app.get("/")
def home():
    return {"message": "Welcome to DocuMind AI"}


# Health endpoint
@app.get("/health")
def health_check():
    return {"status": "healthy"}


# PDF upload endpoint
@app.post("/upload")
def upload_pdf(file: UploadFile = File(...)):

    if not file.filename or not file.filename.lower().endswith(".pdf"):
        raise HTTPException(
            status_code=400,
            detail="Only PDF files are allowed"
        )

    # Generate unique document ID
    document_id = str(uuid4())
    file_path = UPLOAD_DIR / f"{document_id}.pdf"

    # Save uploaded PDF
    with open(file_path, "wb") as buffer:
        shutil.copyfileobj(file.file, buffer)

    # Load PDF
    documents = load_pdf(str(file_path))

    # Split documents into chunks
    chunks = split_documents(documents)

    # Add metadata
    for chunk in chunks:
        chunk.metadata["document_id"] = document_id
        chunk.metadata["filename"] = file.filename

    # Store chunks in Qdrant
    ids = store_documents(chunks)

    return {
        "message": "PDF processed and stored successfully",
        "document_id": document_id,
        "filename": file.filename,
        "total_pages": len(documents),
        "total_chunks": len(chunks),
        "stored_chunks": len(ids)
    }


# Retrieval endpoint
@app.post("/retrieve")
def retrieve(request: RetrieveRequest):

    results = retrieve_documents(
        query=request.query,
        document_id=request.document_id
    )

    return {
        "query": request.query,
        "total_results": len(results),
        "results": [
            {
                "content": doc.page_content,
                "metadata": doc.metadata
            }
            for doc in results
        ]
    }


# Chat endpoint
@app.post("/chat")
def chat(request: ChatRequest):

    result = generate_answer(
        question=request.question,
        document_id=request.document_id
    )

    return {
        "question": request.question,
        "document_id": request.document_id,
        "answer": result["answer"],
        "sources": result["sources"]
    }