from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from app.database import get_db
from app.models.shopping_history import ShoppingHistory

router = APIRouter(
    prefix="/api/history",
    tags=["History"]
)

@router.get("/")
def get_history(
    db: Session = Depends(get_db)
):

    history = (
        db.query(ShoppingHistory)
        .order_by(ShoppingHistory.id.desc())
        .limit(10)
        .all()
    )

    return [
        {
            "id": item.id,
            "item_name": item.item_name,
            "action": item.action
        }
        for item in history
    ]