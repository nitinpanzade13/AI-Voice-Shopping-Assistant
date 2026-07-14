from fastapi import APIRouter
from fastapi import Depends
from sqlalchemy.orm import Session

from app.database import get_db
from app.models.shopping_item import ShoppingItem
from app.schemas.shopping import (
    ShoppingItemCreate,
    ShoppingItemResponse
)

router = APIRouter(
    prefix="/api/items",
    tags=["Shopping"]
)

@router.post(
    "/",
    response_model=ShoppingItemResponse
)
def create_item(
    item: ShoppingItemCreate,
    db: Session = Depends(get_db)
):

    new_item = ShoppingItem(
        item_name=item.item_name,
        quantity=item.quantity,
        category=item.category
    )

    db.add(new_item)
    db.commit()
    db.refresh(new_item)

    return new_item

@router.get(
    "/",
    response_model=list[ShoppingItemResponse]
)
def get_items(
    db: Session = Depends(get_db)
):

    items = db.query(ShoppingItem).all()

    return items

@router.delete("/{item_id}")
def delete_item(
    item_id: int,
    db: Session = Depends(get_db)
):

    item = (
        db.query(ShoppingItem)
        .filter(ShoppingItem.id == item_id)
        .first()
    )

    if not item:
        return {
            "message": "Item not found"
        }

    db.delete(item)
    db.commit()

    return {
        "message": "Item deleted"
    }

