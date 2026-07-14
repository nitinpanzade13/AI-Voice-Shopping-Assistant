🛒 Voice Shopping Assistant

An AI-powered shopping assistant that allows users to manage their shopping list using voice commands and natural language processing. The application uses Gemini AI to understand user commands, supports multi-item additions/removals, provides shopping recommendations, and offers an interactive React frontend.

🚀 Features
🎤 Voice Command Support
Add items using voice
Remove items using voice
Browser Speech Recognition API

Examples:

Add milk
Add 2 bottles of milk
Remove bread
Add milk, bread and 2 apples
Remove milk and bread
🤖 Gemini AI Integration

Uses Google's Gemini API for Natural Language Understanding.

Examples:

Please add two bottles of milk and one bread
I need apples and bananas
Can you remove milk from my shopping list?

Gemini converts commands into structured JSON.

Example:

{
  "action": "add",
  "items": [
    {
      "name": "milk",
      "quantity": 2
    },
    {
      "name": "bread",
      "quantity": 1
    }
  ]
}
📋 Shopping List Management
Add items
Delete items
Store quantity
Automatic category assignment

Categories:

Dairy
Fruits
Bakery
Snacks
Groceries
📜 Command History

Tracks all voice commands.

Example:

Add milk
Add bread
Remove milk

Stored in SQLite database.

💡 Recommendation Engine

Provides recommendations based on shopping history.

Example:

Shopping History:
milk
milk
bread
milk

Recommendations:

milk
bread
🎨 Modern UI

Built with:

React
Vite
Tailwind CSS
Framer Motion

Features:

Smooth animations
Responsive design
Real-time updates
Interactive voice controls
🏗️ Tech Stack
Frontend
React
Vite
Axios
Tailwind CSS
Framer Motion
Web Speech API
Backend
FastAPI
SQLAlchemy
Pydantic
SQLite
AI
Google Gemini AI
📂 Project Structure
voice-shopping-assistant/
│
├── backend/
│   ├── app/
│   │   ├── models/
│   │   │   ├── shopping_item.py
│   │   │   └── shopping_history.py
│   │   │
│   │   ├── routers/
│   │   │   ├── shopping.py
│   │   │   ├── voice.py
│   │   │   ├── recommendation.py
│   │   │   └── history.py
│   │   │
│   │   ├── schemas/
│   │   │   ├── shopping.py
│   │   │   └── voice.py
│   │   │
│   │   ├── services/
│   │   │   ├── speech_parser.py
│   │   │   ├── gemini_parser.py
│   │   │   ├── categorizer.py
│   │   │   └── recommendation_engine.py
│   │   │
│   │   ├── database.py
│   │   └── main.py
│   │
│   ├── requirements.txt
│   └── .env
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── ShoppingList.jsx
│   │   │   ├── VoiceInput.jsx
│   │   │   ├── Recommendations.jsx
│   │   │   └── CommandHistory.jsx
│   │   │
│   │   ├── services/
│   │   │   └── api.js
│   │   │
│   │   ├── App.jsx
│   │   └── main.jsx
│
└── README.md
⚙️ Installation
Clone Repository
git clone <your-repository-url>
cd voice-shopping-assistant
Backend Setup
Create Virtual Environment
python -m venv venv
Activate

Windows:

venv\Scripts\activate

Linux/Mac:

source venv/bin/activate
Install Dependencies
pip install -r requirements.txt
Gemini API Setup

Create .env

GEMINI_API_KEY=your_gemini_api_key_here

Get API Key from:

Google AI Studio

Run Backend
uvicorn app.main:app --reload

Backend URL:

http://127.0.0.1:8000

Swagger Docs:

http://127.0.0.1:8000/docs
Frontend Setup

Navigate to frontend:

cd frontend

Install dependencies:

npm install

Run:

npm run dev

Frontend URL:

http://localhost:5173
API Endpoints
Shopping Items
Get Items
GET /api/items
Add Item
POST /api/items
Delete Item
DELETE /api/items/{id}
Voice Commands
POST /api/voice

Request:

{
  "text": "Add milk, bread and 2 apples"
}
Recommendations
GET /api/recommendations
History
GET /api/history
Sample Workflow
Voice Input
Add milk, bread and 2 apples
Gemini Output
{
  "action": "add",
  "items": [
    {
      "name": "milk",
      "quantity": 1
    },
    {
      "name": "bread",
      "quantity": 1
    },
    {
      "name": "apple",
      "quantity": 2
    }
  ]
}
Database
Milk x1
Bread x1
Apple x2
Recommendation Engine
Milk
Bread
Apple
Future Enhancements
🌍 Multi-language support (Hindi, Marathi)
📊 Analytics Dashboard
☁️ Cloud Deployment (Render + Vercel)
🔔 Smart Shopping Reminders
🧠 Personalized Recommendations
📱 Mobile Responsive Design
🛒 E-commerce Integration
Author

Nitin Balwant Panzade

B.Tech CSE (AI)
Vishwakarma Institute of Information Technology (VIIT), Pune

GitHub: Add your GitHub profile link here.

License

This project is developed for educational, learning, and placement purposes.