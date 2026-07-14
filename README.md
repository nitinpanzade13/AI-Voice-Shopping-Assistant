# 🛒 AI Voice Shopping Assistant

An AI-powered shopping assistant that enables users to manage shopping lists using voice commands and natural language. The application leverages Google Gemini AI for intelligent command understanding, FastAPI for backend services, and React for an interactive frontend experience.

---

## 🚀 Features

### 🎤 Voice Command Support
- Add items using voice commands
- Remove items using voice commands
- Multi-item command processing
- Browser Speech Recognition API integration

### 🤖 Gemini AI Integration
Supports natural language commands such as:

```text
Add milk, bread and 2 apples
Add two bottles of milk and one bread
Remove milk and bread
```

Gemini converts commands into structured JSON:

```json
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
```

### 📋 Shopping List Management
- Add shopping items
- Delete shopping items
- Quantity tracking
- Automatic category assignment

### 📜 Shopping History
- Stores all add/remove actions
- Maintains purchase history
- Used for recommendation generation

### 💡 Recommendation Engine
Generates recommendations based on previous shopping behavior using purchase frequency analysis.

### 🎨 Modern Responsive UI
- React + Vite
- Tailwind CSS
- Framer Motion animations
- Real-time updates

---

## 🏗️ Tech Stack

### Frontend
- React
- Vite
- Axios
- Tailwind CSS
- Framer Motion
- Web Speech API

### Backend
- FastAPI
- SQLAlchemy
- Pydantic
- SQLite

### AI
- Google Gemini AI

---

## 📂 Project Structure

```text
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
```

---

## ⚙️ Installation

### Clone Repository

```bash
git clone https://github.com/<your-username>/voice-shopping-assistant.git
cd voice-shopping-assistant
```

### Backend Setup

```bash
python -m venv venv
```

Activate virtual environment:

Windows

```bash
venv\Scripts\activate
```

Linux / Mac

```bash
source venv/bin/activate
```

Install dependencies:

```bash
pip install -r requirements.txt
```

Create `.env` file:

```env
GEMINI_API_KEY=your_gemini_api_key
```

Run backend:

```bash
uvicorn app.main:app --reload
```

Backend URL:

```text
http://127.0.0.1:8000
```

Swagger Documentation:

```text
http://127.0.0.1:8000/docs
```

---

### Frontend Setup

```bash
cd frontend
npm install
npm run dev
```

Frontend URL:

```text
http://localhost:5173
```

---

## 🔌 API Endpoints

| Method | Endpoint | Description |
|----------|------------|-------------|
| GET | `/api/items` | Get shopping items |
| POST | `/api/items` | Add item |
| DELETE | `/api/items/{id}` | Delete item |
| POST | `/api/voice` | Process voice command |
| GET | `/api/recommendations` | Get recommendations |
| GET | `/api/history` | Get command history |

---

## 📈 Sample Workflow

### Voice Input

```text
Add milk, bread and 2 apples
```

### Gemini Processing

```json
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
```

### Shopping List Updated

```text
Milk x1
Bread x1
Apple x2
```

### Recommendations

```text
Milk
Bread
Apple
```

---

## 🔮 Future Enhancements

- Multi-language support (Hindi, Marathi)
- Analytics Dashboard
- Smart Shopping Reminders
- Personalized Recommendations
- Cloud Deployment (Render + Vercel)
- E-commerce Integration

---

## 👨‍💻 Author

**Nitin Balwant Panzade**

B.Tech – Computer Science & Engineering (AI)  
Vishwakarma Institute of Information Technology (VIIT), Pune

GitHub: [https://github.com/<your-username>](https://github.com/nitinpanzade13/AI-Voice-Shopping-Assistant.git)

---

## 📄 License

This project is developed for educational, learning, and placement purposes.
