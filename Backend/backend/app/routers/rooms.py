from fastapi import APIRouter, Depends, HTTPException, UploadFile, File, Form
from sqlalchemy.orm import Session
from typing import List, Optional
import shutil
import os
from pathlib import Path
from ..database import get_db
from ..models import Room, RoomImage, User
from ..schemas import RoomResponse, RoomCreate, RoomUpdate
from ..auth import get_current_user

router = APIRouter(prefix="/rooms", tags=["Rooms"])

UPLOAD_DIR = Path("uploads")
UPLOAD_DIR.mkdir(exist_ok=True)

@router.post("/", response_model=RoomResponse)
async def create_room(
    title: str = Form(...),
    location: str = Form(...),
    rent_price: float = Form(...),
    property_type: str = Form(...),
    tenant_preference: str = Form(...),
    contact_number: str = Form(...),
    description: Optional[str] = Form(None),
    images: List[UploadFile] = File(...),
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    # Create room
    room = Room(
        title=title,
        location=location,
        rent_price=rent_price,
        property_type=property_type,
        tenant_preference=tenant_preference,
        contact_number=contact_number,
        description=description,
        owner_id=current_user.id
    )
    db.add(room)
    db.commit()
    db.refresh(room)
    
    # Save images
    for image in images:
        file_path = UPLOAD_DIR / f"{room.id}_{image.filename}"
        with open(file_path, "wb") as buffer:
            shutil.copyfileobj(image.file, buffer)
        
        room_image = RoomImage(room_id=room.id, image_path=str(file_path))
        db.add(room_image)
    
    db.commit()
    db.refresh(room)
    return room

@router.get("/", response_model=List[RoomResponse])
def get_rooms(
    location: Optional[str] = None,
    min_price: Optional[float] = None,
    max_price: Optional[float] = None,
    property_type: Optional[str] = None,
    tenant_preference: Optional[str] = None,
    db: Session = Depends(get_db)
):
    query = db.query(Room)
    
    if location:
        query = query.filter(Room.location.contains(location))
    if min_price:
        query = query.filter(Room.rent_price >= min_price)
    if max_price:
        query = query.filter(Room.rent_price <= max_price)
    if property_type:
        query = query.filter(Room.property_type == property_type)
    if tenant_preference:
        query = query.filter(Room.tenant_preference == tenant_preference)
    
    return query.all()

@router.get("/my-rooms", response_model=List[RoomResponse])
def get_my_rooms(
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    return db.query(Room).filter(Room.owner_id == current_user.id).all()
@router.get("/", response_model=List[RoomResponse])
def get_rooms(
    location: Optional[str] = None,
    min_price: Optional[float] = None,
    max_price: Optional[float] = None,
    property_type: Optional[str] = None,
    tenant_preference: Optional[str] = None,
    db: Session = Depends(get_db)
):
    query = db.query(Room)
    
    if location and location.strip():
        query = query.filter(Room.location.contains(location))
    if min_price is not None and min_price > 0:
        query = query.filter(Room.rent_price >= min_price)
    if max_price is not None and max_price > 0:
        query = query.filter(Room.rent_price <= max_price)
    if property_type and property_type.strip():
        query = query.filter(Room.property_type == property_type)
    if tenant_preference and tenant_preference.strip():
        query = query.filter(Room.tenant_preference == tenant_preference)
    
    return query.all()

    
    # Update fields
    if title: room.title = title
    if location: room.location = location
    if rent_price: room.rent_price = rent_price
    if property_type: room.property_type = property_type
    if tenant_preference: room.tenant_preference = tenant_preference
    if contact_number: room.contact_number = contact_number
    if description: room.description = description
    
    # Add new images if provided
    if images:
        for image in images:
            file_path = UPLOAD_DIR / f"{room.id}_{image.filename}"
            with open(file_path, "wb") as buffer:
                shutil.copyfileobj(image.file, buffer)
            
            room_image = RoomImage(room_id=room.id, image_path=str(file_path))
            db.add(room_image)
    
    db.commit()
    db.refresh(room)
    return room

@router.delete("/{room_id}")
def delete_room(
    room_id: int,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    room = db.query(Room).filter(Room.id == room_id).first()
    if not room:
        raise HTTPException(status_code=404, detail="Room not found")
    
    if room.owner_id != current_user.id:
        raise HTTPException(status_code=403, detail="Not authorized")
    
    # Delete images from filesystem
    for image in room.images:
        if os.path.exists(image.image_path):
            os.remove(image.image_path)
    
    db.delete(room)
    db.commit()
    return {"message": "Room deleted successfully"}