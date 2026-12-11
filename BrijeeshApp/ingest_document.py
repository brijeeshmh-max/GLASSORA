
from sqlalchemy import text, bindparam

from app.database import engine
from app.embeddings import generate_embedding
from app.document_processor import read_document, split_into_chunks


OLD_TOPICS = [
    "Glass railings and handrails",
    "Shower enclosures",
    "Glass doors and partitions",
    "Toughened glass and specialised works",
    "Business limitations",
    "Project enquiries",
]


def ingest_document():
    print("Starting GLASSORA document ingestion...")

    # 1. Read the TXT document.
    document = read_document()

    # 2. Split it into meaningful chunks.
    chunks = split_into_chunks(document)

    if not chunks:
        raise ValueError("No document chunks were generated.")

    print(f"Total chunks found: {len(chunks)}")

    # 3. Generate embeddings before modifying the database.
    prepared_chunks = []

    for index, chunk in enumerate(chunks, start=1):
        topic = f"GLASSORA_DOCUMENT_CHUNK_{index:03d}"

        print(f"Generating embedding: {topic}")

        embedding = generate_embedding(
            chunk,
            task_type="RETRIEVAL_DOCUMENT",
        )

        prepared_chunks.append({
            "topic": topic,
            "content": chunk,
            "embedding": str(embedding),
        })

    # 4. Replace old records inside one transaction.
    delete_query = text("""
        DELETE FROM glassora_knowledge
        WHERE topic IN :old_topics
           OR topic ~ '^GLASSORA_DOCUMENT_CHUNK_[0-9]{3}$'
    """).bindparams(
        bindparam("old_topics", expanding=True)
    )

    with engine.begin() as connection:

        connection.execute(
            delete_query,
            {"old_topics": OLD_TOPICS},
        )

        # 5. Insert the new document chunks.
        for item in prepared_chunks:
            connection.execute(
                text("""
                    INSERT INTO glassora_knowledge
                        (topic, content, embedding)
                    VALUES
                        (:topic, :content, CAST(:embedding AS vector))
                """),
                item,
            )

            print(f"Saved: {item['topic']}")

    print("\nGLASSORA document ingestion completed successfully!")


if __name__ == "__main__":
    ingest_document()
