
from sqlalchemy import text

from app.database import engine
from app.embeddings import generate_embedding
from app.knowledge_base import KNOWLEDGE_BASE


def seed_knowledge():
    print("Starting GLASSORA knowledge embedding...")

    with engine.begin() as connection:
        for entry in KNOWLEDGE_BASE:
            print(f"Embedding: {entry['topic']}")

            embedding = generate_embedding(
                entry["topic"] + "\n" + entry["content"],
                task_type="RETRIEVAL_DOCUMENT",
            )

            connection.execute(
                text("""
                    INSERT INTO glassora_knowledge
                        (topic, content, embedding)
                    VALUES
                        (:topic, :content, CAST(:embedding AS vector))
                    ON CONFLICT (topic)
                    DO UPDATE SET
                        content = EXCLUDED.content,
                        embedding = EXCLUDED.embedding;
                """),
                {
                    "topic": entry["topic"],
                    "content": entry["content"],
                    "embedding": str(embedding),
                },
            )

            print("Saved successfully.")

    print("\nGLASSORA knowledge base seeded successfully!")


if __name__ == "__main__":
    seed_knowledge()
