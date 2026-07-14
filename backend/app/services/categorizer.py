CATEGORY_MAP = {
    "milk": "Dairy",
    "cheese": "Dairy",
    "butter": "Dairy",

    "apple": "Fruits",
    "banana": "Fruits",
    "orange": "Fruits",
    "mango": "Fruits",

    "bread": "Bakery",
    "cake": "Bakery",

    "chips": "Snacks",
    "cookies": "Snacks",

    "rice": "Groceries",
    "sugar": "Groceries"
}

def get_category(item_name: str):
    item_name = item_name.lower()

    for item, category in CATEGORY_MAP.items():
        if item in item_name:
            return category

    return "General"