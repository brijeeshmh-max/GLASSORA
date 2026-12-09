
from app.storage import supabase, BUCKET_NAME
from fastapi import APIRouter, Depends, HTTPException, status
from fastapi.security import OAuth2PasswordRequestForm
from sqlalchemy.orm import Session

from app.auth import (
    verify_admin_password,
    create_access_token,
    get_current_admin,
)
from app.database import settings, get_db
from app.models import Enquiry, Review
from app.schemas import (
    EnquiryResponse,
    EnquiryStatusUpdate,
    ReviewResponse,
    ReviewStatusUpdate,
)


router = APIRouter(
    prefix="/api/admin",
    tags=["Admin"],
)


# ---------- ADMIN LOGIN ----------

@router.post("/login")
def admin_login(
    form_data: OAuth2PasswordRequestForm = Depends(),
):
    if form_data.username != settings.admin_username:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Incorrect username or password.",
        )

    if not verify_admin_password(form_data.password):
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Incorrect username or password.",
        )

    access_token = create_access_token(
        form_data.username
    )

    return {
        "access_token": access_token,
        "token_type": "bearer",
        "expires_in": 3600,
    }


# ---------- VIEW ALL ENQUIRIES ----------

@router.get(
    "/enquiries",
    response_model=list[EnquiryResponse],
)
def get_all_enquiries(
    db: Session = Depends(get_db),
    current_admin: str = Depends(get_current_admin),

):

    return (
        db.query(Enquiry)
        .order_by(Enquiry.created_at.desc())
        .all()
    )
# ---------- UPDATE ENQUIRY STATUS ----------

@router.patch("/enquiries/{enquiry_id}/status")
def update_enquiry_status(
    enquiry_id: str,
    status_data: EnquiryStatusUpdate,
    db: Session = Depends(get_db),
    current_admin: str = Depends(get_current_admin),
):
    enquiry = (
        db.query(Enquiry)
        .filter(Enquiry.enquiry_id == enquiry_id)
        .first()
    )

    if not enquiry:
        raise HTTPException(
            status_code=404,
            detail="Enquiry not found.",
        )

    enquiry.status = status_data.status

    try:
        db.commit()
        db.refresh(enquiry)

        return {
            "message": "Enquiry status updated successfully.",
            "enquiry_id": enquiry.enquiry_id,
            "status": enquiry.status,
        }

    except Exception:
        db.rollback()

        raise HTTPException(
            status_code=500,
            detail="Could not update enquiry status.",
        )

# ---------- VIEW ALL CUSTOMER REVIEWS ----------

@router.get(
    "/reviews",
    response_model=list[ReviewResponse],
)
def get_all_reviews(
    db: Session = Depends(get_db),
    current_admin: str = Depends(get_current_admin),
):
    return (
        db.query(Review)
        .order_by(Review.created_at.desc())
        .all()
    )

# ---------- UPDATE REVIEW STATUS ----------

@router.patch("/reviews/{review_id}/status")
def update_review_status(
    review_id: str,
    status_data: ReviewStatusUpdate,
    db: Session = Depends(get_db),
    current_admin: str = Depends(get_current_admin),
):
    review = (
        db.query(Review)
        .filter(Review.review_id == review_id)
        .first()
    )

    if not review:
        raise HTTPException(
            status_code=404,
            detail="Review not found.",
        )

    review.status = status_data.status

    try:
        db.commit()
        db.refresh(review)

        return {
            "message": "Review status updated successfully.",
            "review_id": review.review_id,
            "status": review.status,
        }

    except Exception:
        db.rollback()

        raise HTTPException(
            status_code=500,
            detail="Could not update review status.",
        )

# ---------- GENERATE PRIVATE IMAGE URL ----------

@router.get("/enquiries/{enquiry_id}/images")
def get_enquiry_images(
    enquiry_id: str,
    db: Session = Depends(get_db),
    current_admin: str = Depends(get_current_admin),
):
    enquiry = (
        db.query(Enquiry)
        .filter(Enquiry.enquiry_id == enquiry_id)
        .first()
    )

    if not enquiry:
        raise HTTPException(
            status_code=404,
            detail="Enquiry not found.",
        )

    signed_images = []

    for image_path in enquiry.image_paths:
        try:
            result = supabase.storage.from_(
                BUCKET_NAME
            ).create_signed_url(
                image_path,
                3600,
            )

            signed_images.append(result["signedURL"])

        except Exception:
            raise HTTPException(
                status_code=500,
                detail="Could not generate image access URL.",
            )

    return {
        "enquiry_id": enquiry.enquiry_id,
        "images": signed_images,
        "expires_in": 3600,
    }
