import json
import re
import os

import google.generativeai as genai
from dotenv import load_dotenv

load_dotenv()

genai.configure(
    api_key=os.getenv("GEMINI_API_KEY")
)

model = genai.GenerativeModel(
    "gemini-2.5-flash"
)


def parse_command_with_gemini(command):

    prompt = f"""
You are a shopping assistant.

Convert the user's shopping command into JSON.

Rules:
1. Return ONLY JSON.
2. No markdown.
3. No explanations.
4. Support multiple items.
5. Quantity must be integer.

Examples:

Input:
Add milk

Output:
{{
  "action": "add",
  "items": [
    {{
      "name": "milk",
      "quantity": 1
    }}
  ]
}}

Input:
Add milk, bread and 2 apples

Output:
{{
  "action": "add",
  "items": [
    {{
      "name": "milk",
      "quantity": 1
    }},
    {{
      "name": "bread",
      "quantity": 1
    }},
    {{
      "name": "apple",
      "quantity": 2
    }}
  ]
}}

Input:
Remove milk

Output:
{{
  "action": "remove",
  "items": [
    {{
      "name": "milk",
      "quantity": 1
    }}
  ]
}}

User Command:
{command}
"""

    response = model.generate_content(prompt)

    text = response.text.strip()

    # Remove markdown code blocks if Gemini adds them
    text = re.sub(r"^```json", "", text)
    text = re.sub(r"^```", "", text)
    text = re.sub(r"```$", "", text)
    text = text.strip()

    try:
        return json.loads(text)

    except Exception as e:
        print("Gemini Response:")
        print(text)

        return {
            "action": "unknown",
            "item": "",
            "quantity": 0,
            "error": str(e)
        }