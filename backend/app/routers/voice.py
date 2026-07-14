from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from app.schemas.voice import VoiceCommandRequest
from app.database import get_db

from app.models.shopping_item import ShoppingItem
from app.models.shopping_history import ShoppingHistory

from app.services.categorizer import get_category
from app.services.speech_parser import parse_command
from app.services.gemini_parser import parse_command_with_gemini

router = APIRouter(
    prefix="/api/voice",
    tags=["Voice Commands"]
)


@router.post("/")
def process_voice(
    request: VoiceCommandRequest,
    db: Session = Depends(get_db)
):

    try:
        result = parse_command_with_gemini(
            request.text
        )

        print("Gemini Result:", result)

    except Exception as e:

        print(
            "Gemini Failed. Using Regex Parser:",
            str(e)
        )

        result = parse_command(
            request.text
        )

    action = result["action"]
    items = result["items"]

    # ADD ITEMS
    if action == "add":

        added_items = []

        for entry in items:

            item_name = entry["name"]
            quantity = entry["quantity"]

            history = ShoppingHistory(
                item_name=item_name,
                action="add"
            )

            db.add(history)

            item = ShoppingItem(
                item_name=item_name,
                quantity=quantity,
                category=get_category(
                    item_name
                )
            )

            db.add(item)

            added_items.append({
                "item": item_name,
                "quantity": quantity
            })

        db.commit()

        return {
            "message": "Items added successfully",
            "items": added_items
        }

    # REMOVE ITEMS
    elif action == "remove":

        removed_items = []

        for entry in items:

            item_name = entry["name"]

            history = ShoppingHistory(
                item_name=item_name,
                action="remove"
            )

            db.add(history)

            item = (
                db.query(ShoppingItem)
                .filter(
                    ShoppingItem.item_name ==
                    item_name
                )
                .first()
            )

            if item:
                db.delete(item)

                removed_items.append(
                    item_name
                )

        db.commit()

        return {
            "message": "Items removed successfully",
            "items": removed_items
        }

    return {
        "message": "Unknown command",
        "data": result
    }