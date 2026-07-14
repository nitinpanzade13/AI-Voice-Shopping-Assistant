from fastapi import APIRouter
from fastapi import Depends
from sqlalchemy.orm import Session

from app.database import get_db
from app.models.shopping_history import ShoppingHistory

from app.services.recommendation_engine import (
    generate_recommendations
)

router = APIRouter(
    prefix="/api/recommendations",
    tags=["Recommendations"]
)

@router.get("/")
def get_recommendations(
    db: Session = Depends(get_db)
):

    history = db.query(
        ShoppingHistory
    ).all()

    items = [
        record.item_name
        for record in history
    ]

    recommendations = (
        generate_recommendations(items)
    )

    return {
        "recommendations": recommendations
    }

@router.get("/history")
def get_history(db: Session = Depends(get_db)):
    history = db.query(ShoppingHistory).all()

    return [
        {
            "id": h.id,
            "item_name": h.item_name,
            "action": h.action
        }
        for h in history
    ]