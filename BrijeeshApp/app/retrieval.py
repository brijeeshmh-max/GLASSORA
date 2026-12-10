
"""
GLASSORA — Vector Retrieval System

Finds relevant business knowledge using
Gemini embeddings and Supabase pgvector.
"""

from sqlalchemy import text

from app.database import engine
from app.embeddings import generate_embedding


def retrieve_knowledge(
    question: str,
    top_k: int = 3,
) -> str:

    if not question.strip():
        return (
            "No question was provided. Ask the customer "
            "to clarify their requirements."
        )

    query_embedding = generate_embedding(
        question,
        task_type="RETRIEVAL_QUERY",
    )

    with engine.connect() as connection:
        results = connection.execute(
            text("""
                SELECT topic, content, similarity
                FROM match_glassora_knowledge(
                    CAST(:embedding AS vector),
                    :match_count
                )
                ORDER BY similarity DESC
            """),
            {
                "embedding": str(query_embedding),
                "match_count": top_k,
            },
        ).fetchall()

    if not results:
        return (
            "No relevant information was found in the "
            "GLASSORA knowledge base. Do not invent an answer. "
            "Ask the customer to contact the GLASSORA team."
        )

    # Reject weak or ambiguous matches.
    best_score = results[0].similarity

    second_score = (
        results[1].similarity if len(results) > 1 else 0
    )

    if best_score < 0.70 or (
        len(results) > 1
        and best_score - second_score < 0.03
    ):
        return (
            "No sufficiently relevant information was found. "
            "The service availability is unconfirmed. "
            "Ask the customer to contact the GLASSORA team."
        )

    results = [
        result for result in results
        if result.similarity >= best_score - 0.05
    ]

    # Prepare the retrieved knowledge for Gemini.
    knowledge_parts = []

    for result in results:
        knowledge_parts.append(
            f"TOPIC: {result.topic}\n"
            f"SIMILARITY: {result.similarity:.4f}\n"
            f"INFORMATION:\n{result.content}"
        )

    return "\n\n".join(knowledge_parts)
