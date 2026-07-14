from sqlalchemy import Column, Integer, String, DateTime
from datetime import datetime

from app.database import Base

class ShoppingHistory(Base):
    __tablename__ = "shopping_history"

    id = Column(Integer, primary_key=True, index=True)

    item_name = Column(String, nullable=False)

    action = Column(String, nullable=False)

    created_at = Column(
        DateTime,
        default=datetime.utcnow
    )