
from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session

from app.database import get_db
from app.models import Review
from app.schemas import ReviewCreate, ReviewResponse


router = APIRouter(
    prefix="/api/reviews",
    tags=["Reviews"],
)


# ---------- SUBMIT A REVIEW ----------

@router.post(
    "",
    response_model=ReviewResponse,
    status_code=status.HTTP_201_CREATED,
)
def create_review(
    review_data: ReviewCreate,
    db: Session = Depends(get_db),
):
    customer_name = review_data.customer_name.strip()
    message = review_data.message.strip()

    if len(customer_name) < 2:
        raise HTTPException(
            status_code=400,
            detail="Please enter a valid name.",
        )

    if len(message) < 5:
        raise HTTPException(
            status_code=400,
            detail="Your review must contain at least 5 characters.",
        )

    new_review = Review(
        customer_name=customer_name,
        rating=review_data.rating,
        message=message,
        status="pending",
    )

    try:
        db.add(new_review)
        db.commit()
        db.refresh(new_review)

        return new_review

    except Exception:
        db.rollback()

        raise HTTPException(
            status_code=500,
            detail="We could not submit your review. Please try again.",
        )


# ---------- GET APPROVED REVIEWS ----------

@router.get("", response_model=list[ReviewResponse])
def get_approved_reviews(
    db: Session = Depends(get_db),
):
    return (
        db.query(Review)
        .filter(Review.status == "approved")
        .order_by(Review.created_at.desc())
        .all()
    )
