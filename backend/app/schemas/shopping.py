from pydantic import BaseModel

class ShoppingItemCreate(BaseModel):
    item_name: str
    quantity: int
    category: str


class ShoppingItemResponse(BaseModel):
    id: int
    item_name: str
    quantity: int
    category: str

    class Config:
        from_attributes = True