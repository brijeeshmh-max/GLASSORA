
from datetime import datetime
from pydantic import BaseModel, Field, ConfigDict


# ---------- ENQUIRY SCHEMAS ----------

class EnquiryResponse(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    enquiry_id: str
    customer_name: str
    customer_phone: str
    project_location: str
    services: list[str]
    description: str
    image_paths: list[str]
    status: str
    created_at: datetime


# ---------- REVIEW SCHEMAS ----------

class ReviewCreate(BaseModel):
    customer_name: str = Field(
        min_length=2,
        max_length=50,
    )

    rating: int = Field(
        ge=1,
        le=5,
    )

    message: str = Field(
        min_length=5,
        max_length=500,
    )


class ReviewResponse(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    review_id: str
    customer_name: str
    rating: int
    message: str
    status: str
    created_at: datetime


class ReviewStatusUpdate(BaseModel):
    status: str = Field(
        pattern="^(approved|rejected)$"
    )
# ---------- ENQUIRY STATUS UPDATE ----------

class EnquiryStatusUpdate(BaseModel):
    status: str = Field(
        pattern="^(new|contacted|completed|cancelled)$"
    )