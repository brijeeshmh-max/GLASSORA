
import logging
import uuid

from fastapi import APIRouter, Depends, File, Form, HTTPException, UploadFile, status
from sqlalchemy.orm import Session

from app.database import get_db
from app.models import Enquiry
from app.schemas import EnquiryResponse
from app.storage import supabase, BUCKET_NAME


logger = logging.getLogger(__name__)

router = APIRouter(
    prefix="/api/enquiries",
    tags=["Enquiries"],
)


# ---------- IMAGE VALIDATION ----------

MAX_IMAGES = 5
MAX_IMAGE_SIZE = 5 * 1024 * 1024  # 5 MB

ALLOWED_IMAGE_TYPES = {
    "image/jpeg": "jpg",
    "image/png": "png",
    "image/webp": "webp",
}


# ---------- CREATE ENQUIRY ----------

@router.post(
    "",
    response_model=EnquiryResponse,
    status_code=status.HTTP_201_CREATED,
)
async def create_enquiry(
    customer_name: str = Form(..., alias="customerName"),
    customer_phone: str = Form(..., alias="customerPhone"),
    project_location: str = Form(..., alias="projectLocation"),
    services: list[str] = Form(..., alias="inquiryServices"),
    description: str = Form(..., alias="projectDescription"),
    images: list[UploadFile] | None = File(
        default=None,
        alias="projectImages",
    ),
    db: Session = Depends(get_db),
):
    # ---------- VALIDATE CUSTOMER DETAILS ----------

    customer_name = customer_name.strip()
    customer_phone = customer_phone.strip()
    project_location = project_location.strip()
    description = description.strip()

    if not 2 <= len(customer_name) <= 80:
        raise HTTPException(
            status_code=400,
            detail="Customer name must contain 2 to 80 characters.",
        )

    if not 7 <= len(customer_phone) <= 20:
        raise HTTPException(
            status_code=400,
            detail="Please provide a valid phone number.",
        )

    if not 2 <= len(project_location) <= 150:
        raise HTTPException(
            status_code=400,
            detail="Project location must contain 2 to 150 characters.",
        )

    if not 5 <= len(description) <= 1500:
        raise HTTPException(
            status_code=400,
            detail="Project description must contain 5 to 1500 characters.",
        )

    allowed_services = {
        "Glass Railings & Handrails",
        "Shower Enclosures",
        "Glass Doors",
        "Glass Partitions",
        "Glass Installation",
        "Custom Glass Work",
    }

    services = list(dict.fromkeys(
        service.strip() for service in services
    ))

    if not services or any(
        service not in allowed_services for service in services
    ):
        raise HTTPException(
            status_code=400,
            detail="Please select valid project services.",
        )

    # ---------- VALIDATE REFERENCE IMAGES ----------

    images = images or []

    if len(images) > MAX_IMAGES:
        raise HTTPException(
            status_code=400,
            detail=f"You can upload a maximum of {MAX_IMAGES} images.",
        )

    prepared_files = []

    for image in images:
        content_type = image.content_type

        if content_type not in ALLOWED_IMAGE_TYPES:
            raise HTTPException(
                status_code=400,
                detail="Only JPEG, PNG and WebP images are allowed.",
            )

        file_content = await image.read(MAX_IMAGE_SIZE + 1)

        if not file_content:
            raise HTTPException(
                status_code=400,
                detail="Uploaded images cannot be empty.",
            )

        if len(file_content) > MAX_IMAGE_SIZE:
            raise HTTPException(
                status_code=400,
                detail="Each image must be 5 MB or smaller.",
            )

        prepared_files.append({
            "content": file_content,
            "content_type": content_type,
            "extension": ALLOWED_IMAGE_TYPES[content_type],
        })

    # ---------- SAVE ENQUIRY AND UPLOAD IMAGES ----------

    uploaded_paths = []

    try:
        new_enquiry = Enquiry(
            customer_name=customer_name,
            customer_phone=customer_phone,
            project_location=project_location,
            services=services,
            description=description,
            image_paths=[],
        )

        db.add(new_enquiry)
        db.flush()

        for file in prepared_files:
            object_path = (
                f"enquiries/{uuid.uuid4().hex}.{file['extension']}"
            )

            supabase.storage.from_(BUCKET_NAME).upload(
                object_path,
                file["content"],
                file_options={
                    "content-type": file["content_type"],
                    "upsert": "false",
                },
            )

            uploaded_paths.append(object_path)

        new_enquiry.image_paths = uploaded_paths

        db.commit()
        db.refresh(new_enquiry)

        return new_enquiry

    except Exception:
        db.rollback()

        # Remove uploaded images if the database operation fails.
        if uploaded_paths:
            try:
                supabase.storage.from_(BUCKET_NAME).remove(
                    uploaded_paths
                )
            except Exception:
                logger.exception(
                    "Could not clean up uploaded enquiry images."
                )

        logger.exception("Failed to create GLASSORA enquiry.")

        raise HTTPException(
            status_code=500,
            detail="We could not submit your enquiry. Please try again.",
        )
