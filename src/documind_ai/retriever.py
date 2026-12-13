from documind_ai.vector_store import vector_store
from qdrant_client.models import Filter, FieldCondition, MatchValue


def retrieve_documents(query: str, document_id: str, k: int = 3):

    results = vector_store.similarity_search(
        query=query,
        k=k,#Top relevant chunks retrieve karna
        filter=Filter(#Search ko specific document tak restrict karna
            must=[
                FieldCondition(
                    key="metadata.document_id",
                    match=MatchValue(value=document_id)
                )
            ]
        )
    )

    return results