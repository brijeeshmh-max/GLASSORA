
from sqlalchemy import text

from app.database import engine
from app.embeddings import generate_embedding


question = "I want transparent protection around my balcony."

query_vector = generate_embedding(
    question,
    task_type="RETRIEVAL_QUERY",
)

with engine.connect() as connection:
    results = connection.execute(
        text("""
            SELECT topic, similarity
            FROM match_glassora_knowledge(
                CAST(:embedding AS vector),
                :match_count
            )
        """),
        {
            "embedding": str(query_vector),
            "match_count": 3,
        },
    ).fetchall()

print("\nCustomer question:", question)
print("\nRetrieved knowledge:")

for row in results:
    print(
        f"- {row.topic} | Similarity: {row.similarity:.4f}"
    )
