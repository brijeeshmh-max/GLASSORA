
"""
GLASSORA — Vector Embedding Generator

Converts text into normalized numerical vectors
using Google's Gemini embedding model.
"""

import math

from google import genai
from google.genai import types

from app.database import settings


EMBEDDING_MODEL = "gemini-embedding-001"
EMBEDDING_DIMENSIONS = 768


client = (
    genai.Client(api_key=settings.gemini_api_key)
    if settings.gemini_api_key
    else None
)


def generate_embedding(
    text: str,
    task_type: str = "RETRIEVAL_DOCUMENT",
) -> list[float]:

    if client is None:
        raise RuntimeError("Gemini API key is not configured.")

    if not text.strip():
        raise ValueError("Cannot generate an embedding for empty text.")

    response = client.models.embed_content(
        model=EMBEDDING_MODEL,
        contents=text,
        config=types.EmbedContentConfig(
            task_type=task_type,
            output_dimensionality=EMBEDDING_DIMENSIONS,
        ),
    )

    vector = response.embeddings[0].values

    # Normalize the vector to unit length.
    norm = math.sqrt(sum(value * value for value in vector))

    if norm == 0:
        raise ValueError("Generated embedding has zero magnitude.")

    normalized_vector = [
        value / norm for value in vector
    ]

    return normalized_vector
