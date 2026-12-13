from qdrant_client import QdrantClient
from qdrant_client.models import Distance, VectorParams
from langchain_qdrant import QdrantVectorStore
from documind_ai.embeddings import embedding_model
client = QdrantClient(url="http://localhost:6333")

COLLECTION_NAME = "documind_documents"

if not client.collection_exists(COLLECTION_NAME):#backend restart hone par existing collection ko dobara create na karein

    client.create_collection(
        collection_name=COLLECTION_NAME,
        vectors_config=VectorParams(
            size=384,#BGE embedding model 384-dimensional vectors generate karta hai
            distance=Distance.COSINE#Cosine similarity vectors ki direction compare karti hai
        )
    )

vector_store = QdrantVectorStore(
    client=client,
    collection_name=COLLECTION_NAME,
    embedding=embedding_model
)


def store_documents(chunks):
    ids = vector_store.add_documents(chunks)
    return ids    