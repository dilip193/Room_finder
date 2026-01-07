from pydantic import BaseModel, EmailStr
from typing import List, Optional
from datetime import datetime

class UserCreate(BaseModel):
    email: EmailStr
    password: str
    phone: str

class UserResponse(BaseModel):
    id: int
    email: str
    phone: str
    
    class Config:
        from_attributes = True

class Token(BaseModel):
    access_token: str
    token_type: str

class RoomImageResponse(BaseModel):
    id: int
    image_path: str
    
    class Config:
        from_attributes = True

class RoomCreate(BaseModel):
    title: str
    location: str
    rent_price: float
    property_type: str
    tenant_preference: str
    contact_number: str
    description: Optional[str] = None

class RoomUpdate(BaseModel):
    title: Optional[str] = None
    location: Optional[str] = None
    rent_price: Optional[float] = None
    property_type: Optional[str] = None
    tenant_preference: Optional[str] = None
    contact_number: Optional[str] = None
    description: Optional[str] = None

class RoomResponse(BaseModel):
    id: int
    title: str
    location: str
    rent_price: float
    property_type: str
    tenant_preference: str
    contact_number: str
    description: Optional[str]
    owner_id: int
    created_at: datetime
    images: List[RoomImageResponse] = []
    
    class Config:
        from_attributes = True
