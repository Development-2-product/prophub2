from datetime import datetime
from typing import Literal

from pydantic import BaseModel, ConfigDict, EmailStr, Field, field_validator

Role = Literal['admin', 'employee', 'owner', 'user']
AccountStatus = Literal['pending', 'approved', 'rejected']


def validate_password_strength(value: str) -> str:
    if not any(character.isalpha() for character in value) or not any(character.isdigit() for character in value):
        raise ValueError('Password must contain at least one letter and one number')
    return value


class RegisterRequest(BaseModel):
    email: EmailStr
    password: str = Field(min_length=8, max_length=128)
    _password_strength = field_validator('password')(validate_password_strength)


class EmployeeCreateRequest(BaseModel):
    full_name: str = Field(min_length=2, max_length=150)
    email: EmailStr
    employee_id: str = Field(min_length=2, max_length=50)
    phone: str | None = Field(default=None, max_length=30)
    department: str | None = Field(default=None, max_length=100)
    designation: str | None = Field(default=None, max_length=100)
    state: str | None = Field(default=None, max_length=100)
    city: str | None = Field(default=None, max_length=100)
    work_location: str | None = Field(default=None, max_length=255)


class LoginRequest(BaseModel):
    email: EmailStr
    password: str = Field(min_length=1, max_length=128)


class UserResponse(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    id: int
    email: EmailStr
    role: Role
    account_status: AccountStatus
    is_active: bool


class EmployeeResponse(UserResponse):
    full_name: str
    employee_id: str
    phone: str | None = None
    department: str | None = None
    designation: str | None = None
    state: str | None = None
    city: str | None = None
    work_location: str | None = None


class TokenResponse(BaseModel):
    access_token: str
    token_type: Literal['bearer'] = 'bearer'
    expires_in: int
    user: UserResponse


class ProfileUpdateRequest(BaseModel):
    email: EmailStr | None = None
    password: str | None = Field(default=None, min_length=8, max_length=128)
    _password_strength = field_validator('password')(validate_password_strength)


class PropertyCreateRequest(BaseModel):
    title: str = Field(min_length=2, max_length=255)
    description: str = Field(min_length=10)
    listing_type: Literal['sale', 'rent', 'lease']
    property_type: str = Field(min_length=2, max_length=100)
    price: float = Field(gt=0)
    is_negotiable: bool = False
    negotiable_price: float | None = Field(default=None, gt=0)
    rent_advance_months: int | None = Field(default=None, ge=0, le=60)
    currency: str = Field(default='INR', min_length=3, max_length=3)
    location: str = Field(min_length=2, max_length=255)
    city: str = Field(min_length=2, max_length=100)
    state: str | None = Field(default=None, max_length=100)
    country: str = Field(min_length=2, max_length=100)
    bedrooms: int = Field(default=0, ge=0)
    bathrooms: int = Field(default=0, ge=0)
    area: float = Field(gt=0)
    area_unit: str = Field(default='sqft', max_length=20)
    furnished: Literal['Yes', 'No'] = 'No'
    parking: int = Field(default=0, ge=0)
    year_built: int | None = Field(default=None, ge=1800, le=2100)
    amenities: list[str] = Field(default_factory=list)
    images: list[str] = Field(default_factory=list)


class PropertyDraftRequest(BaseModel):
    title: str = Field(min_length=2, max_length=255)
    description: str = Field(min_length=10)
    listing_type: Literal['sale', 'rent', 'lease']
    property_type: str = Field(min_length=2, max_length=100)


class PropertyDraftUpdateRequest(BaseModel):
    title: str | None = Field(default=None, min_length=2, max_length=255)
    description: str | None = Field(default=None, min_length=10)
    listing_type: Literal['sale', 'rent', 'lease'] | None = None
    property_type: str | None = Field(default=None, min_length=2, max_length=100)
    price: float | None = Field(default=None, gt=0)
    is_negotiable: bool | None = None
    negotiable_price: float | None = Field(default=None, gt=0)
    rent_advance_months: int | None = Field(default=None, ge=0, le=60)
    currency: str | None = Field(default=None, min_length=3, max_length=3)
    location: str | None = Field(default=None, min_length=2, max_length=255)
    city: str | None = Field(default=None, min_length=2, max_length=100)
    state: str | None = Field(default=None, max_length=100)
    country: str | None = Field(default=None, min_length=2, max_length=100)
    bedrooms: int | None = Field(default=None, ge=0)
    bathrooms: int | None = Field(default=None, ge=0)
    area: float | None = Field(default=None, gt=0)
    area_unit: str | None = Field(default=None, max_length=20)
    furnished: Literal['Yes', 'No'] | None = None
    parking: int | None = Field(default=None, ge=0)
    year_built: int | None = Field(default=None, ge=1800, le=2100)
    amenities: list[str] | None = None
    images: list[str] | None = None


class PropertyResponse(PropertyCreateRequest):
    model_config = ConfigDict(from_attributes=True)

    id: int
    owner_id: int
    status: str
    review_notes: str | None = None
    video_path: str | None = None
    map_location: str | None = None


class EmployeePropertyOwnerRequest(BaseModel):
    owner_name: str = Field(min_length=2, max_length=150)
    occupation: str = Field(min_length=2, max_length=120)
    email: EmailStr
    phone: str = Field(min_length=7, max_length=30)
    alternate_phone: str | None = Field(default=None, max_length=30)
    address: str | None = Field(default=None, max_length=1000)


class EmployeePropertyOwnerResponse(EmployeePropertyOwnerRequest):
    model_config = ConfigDict(from_attributes=True)

    property_id: int


class PropertyCategoryResponse(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    id: int
    name: str
    slug: str
    is_active: bool


class AmenityResponse(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    id: int
    name: str
    slug: str
    is_active: bool


class LocationResponse(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    id: int
    state_name: str
    state_code: str | None
    city_name: str | None
    locality_name: str | None
    slug: str
    is_active: bool


class PropertyReviewRequest(BaseModel):
    notes: str | None = Field(default=None, max_length=2000)


class PropertyReviewResponse(BaseModel):
    id: int
    property_id: int
    reviewer_id: int
    decision: str
    notes: str | None


class ListingPlanResponse(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    code: str
    name: str
    property_limit: int
    amount_paise: int


class ListingOrderRequest(BaseModel):
    plan_code: Literal['single', 'five', 'ten']


class ListingOrderResponse(BaseModel):
    order_id: str
    key_id: str
    amount_paise: int
    currency: Literal['INR'] = 'INR'
    plan_code: str
    property_limit: int


class ListingPaymentVerifyRequest(BaseModel):
    razorpay_order_id: str = Field(min_length=5, max_length=100)
    razorpay_payment_id: str = Field(min_length=5, max_length=100)
    razorpay_signature: str = Field(min_length=20, max_length=200)


class ListingPaymentResponse(BaseModel):
    status: Literal['paid']
    plan_code: str
    properties_added: int
    remaining_properties: int


class AdminPlanSalesResponse(BaseModel):
    plan_code: str
    plan_name: str
    successful_payments: int
    amount_paise: int
    properties_purchased: int


class AdminListingPaymentSummaryResponse(BaseModel):
    total_transactions: int
    successful_payments: int
    pending_payments: int
    total_amount_paise: int
    properties_purchased: int
    remaining_properties: int
    plan_sales: list[AdminPlanSalesResponse]


class AdminListingPaymentResponse(BaseModel):
    id: int
    user_email: EmailStr
    plan_code: str
    plan_name: str
    amount_paise: int
    total_slots: int
    remaining_slots: int
    status: str
    razorpay_order_id: str
    razorpay_payment_id: str | None
    created_at: datetime
    paid_at: datetime | None


class WishlistResponse(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    id: int
    property_id: int
    created_at: datetime
