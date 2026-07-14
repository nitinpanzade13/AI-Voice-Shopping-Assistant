from pydantic import BaseModel

class VoiceCommandRequest(BaseModel):
    text: str