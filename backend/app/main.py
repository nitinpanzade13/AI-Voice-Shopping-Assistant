from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
import os
from app.database import Base
from app.database import engine

from app.routers.shopping import router as shopping_router

from app.routers import history

from app.models.shopping_item import ShoppingItem

from app.routers.voice import router as voice_router

from app.models.shopping_history import ShoppingHistory

from app.routers.recommendation import (
    router as recommendation_router
)

Base.metadata.create_all(bind=engine)

print("Database path:")
print(os.path.abspath("shopping.db"))

app = FastAPI(
    title="Voice Shopping Assistant"
)

app.include_router(shopping_router)
app.include_router(voice_router)
app.include_router(
    recommendation_router
)
app.include_router(history.router)
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/")
def home():
    return {
        "message": "Voice Shopping Assistant Running"
    }