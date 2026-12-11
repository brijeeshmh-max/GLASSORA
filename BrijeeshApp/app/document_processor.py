
from pathlib import Path
import re


DOCUMENT_PATH = (
    Path(__file__).resolve().parent.parent
    / "documents"
    / "knowledge.txt"
)


def read_document() -> str:
    """Read the GLASSORA knowledge document."""

    if not DOCUMENT_PATH.exists():
        raise FileNotFoundError(
            f"Document not found: {DOCUMENT_PATH}"
        )

    content = DOCUMENT_PATH.read_text(encoding="utf-8")

    if not content.strip():
        raise ValueError("The document is empty.")

    return content


def split_into_chunks(
    text: str,
    max_chunk_size: int = 900,
) -> list[str]:
    """Split the document while keeping headings with their content."""

    lines = text.splitlines()
    sections = []
    current_section = []

    for line in lines:
        stripped = line.strip()

        # Ignore decorative separator lines.
        if re.fullmatch(r"={5,}", stripped):
            continue

        # Ignore document title and ending marker.
        if stripped.startswith("GLASSORA —"):
            continue

        if stripped.startswith("V-LLEC OFFICIAL"):
            continue

        if stripped.startswith("END OF GLASSORA"):
            continue

        # Start a new section when a numbered heading appears.
        if re.match(r"^\d+\.\s+", stripped):
            if current_section:
                sections.append("\n".join(current_section).strip())

            current_section = [stripped]

        elif stripped:
            current_section.append(stripped)

    if current_section:
        sections.append("\n".join(current_section).strip())

    chunks = []

    for section in sections:
        if len(section) <= max_chunk_size:
            chunks.append(section)
        else:
            paragraphs = section.split("\n\n")
            current_chunk = ""

            for paragraph in paragraphs:
                if (
                    current_chunk
                    and len(current_chunk) + len(paragraph) + 2
                    > max_chunk_size
                ):
                    chunks.append(current_chunk)
                    current_chunk = paragraph
                else:
                    current_chunk = (
                        current_chunk + "\n\n" + paragraph
                        if current_chunk
                        else paragraph
                    )

            if current_chunk:
                chunks.append(current_chunk)

    return chunks


if __name__ == "__main__":
    document = read_document()
    chunks = split_into_chunks(document)

    print("GLASSORA DOCUMENT PROCESSING")
    print("----------------------------")
    print(f"Document: {DOCUMENT_PATH.name}")
    print(f"Total characters: {len(document)}")
    print(f"Total chunks: {len(chunks)}")

    for index, chunk in enumerate(chunks, start=1):
        print(f"\nCHUNK {index}")
        print("-" * 40)
        print(chunk)
