
import uuid

from datetime import datetime, timezone

from sqlalchemy import (
    CheckConstraint,
    DateTime,
    Integer,
    JSON,
    String,
    Text,
)
from sqlalchemy.orm import Mapped, mapped_column

from app.database import Base


def generate_public_id(prefix: str) -> str:
    """Generate a unique public ID for enquiries and reviews."""
    return f"{prefix}-{uuid.uuid4().hex[:12].upper()}"


class Enquiry(Base):
    __tablename__ = "enquiries"

    __table_args__ = (
        CheckConstraint(
            "status IN ('new', 'contacted', 'completed', 'cancelled')",
            name="check_enquiry_status",
        ),
    )

    id: Mapped[int] = mapped_column(
        Integer,
        primary_key=True,
        index=True,
    )

    enquiry_id: Mapped[str] = mapped_column(
        String(20),
        unique=True,
        index=True,
        default=lambda: generate_public_id("ENQ"),
    )

    customer_name: Mapped[str] = mapped_column(
        String(80),
        nullable=False,
    )

    customer_phone: Mapped[str] = mapped_column(
        String(20),
        nullable=False,
    )

    project_location: Mapped[str] = mapped_column(
        String(150),
        nullable=False,
    )

    services: Mapped[list] = mapped_column(
        JSON,
        nullable=False,
    )

    description: Mapped[str] = mapped_column(
        Text,
        nullable=False,
    )

    image_paths: Mapped[list] = mapped_column(
        JSON,
        nullable=False,
        default=list,
    )

    status: Mapped[str] = mapped_column(
        String(20),
        nullable=False,
        default="new",
    )

    created_at: Mapped[datetime] = mapped_column(
        DateTime(timezone=True),
        nullable=False,
        default=lambda: datetime.now(timezone.utc),
    )


class Review(Base):
    __tablename__ = "reviews"

    __table_args__ = (
        CheckConstraint(
            "rating >= 1 AND rating <= 5",
            name="check_review_rating",
        ),
        CheckConstraint(
            "status IN ('pending', 'approved', 'rejected')",
            name="check_review_status",
        ),
    )

    id: Mapped[int] = mapped_column(
        Integer,
        primary_key=True,
        index=True,
    )

    review_id: Mapped[str] = mapped_column(
        String(20),
        unique=True,
        index=True,
        default=lambda: generate_public_id("REV"),
    )

    customer_name: Mapped[str] = mapped_column(
        String(50),
        nullable=False,
    )

    rating: Mapped[int] = mapped_column(
        Integer,
        nullable=False,
    )

    message: Mapped[str] = mapped_column(
        String(500),
        nullable=False,
    )

    status: Mapped[str] = mapped_column(
        String(20),
        nullable=False,
        default="pending",
    )

    created_at: Mapped[datetime] = mapped_column(
        DateTime(timezone=True),
        nullable=False,
        default=lambda: datetime.now(timezone.utc),
    )
