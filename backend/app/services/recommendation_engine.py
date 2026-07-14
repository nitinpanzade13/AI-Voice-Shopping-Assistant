from collections import Counter

def generate_recommendations(history_items):

    counter = Counter(history_items)

    recommendations = [
        item
        for item, count
        in counter.most_common(5)
    ]

    return recommendations