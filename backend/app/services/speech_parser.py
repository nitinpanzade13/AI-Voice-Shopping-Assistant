import re

def parse_command(text: str):
    text = text.lower()

    # Add command
    if "add" in text:

        quantity_match = re.search(r"\d+", text)

        quantity = (
            int(quantity_match.group())
            if quantity_match
            else 1
        )

        words = text.split()

        ignore_words = {
            "add",
            "of",
            "bottle",
            "bottles",
            "packet",
            "packets"
        }

        item_words = [
            word
            for word in words
            if word not in ignore_words
            and not word.isdigit()
        ]

        item = " ".join(item_words)

        return {
            "action": "add",
            "item": item,
            "quantity": quantity
        }

    # Remove command
    if "remove" in text:

        item = (
            text.replace("remove", "")
            .strip()
        )

        return {
            "action": "remove",
            "item": item
        }

    return {
        "action": "unknown"
    }