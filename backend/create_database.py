import json
import os
from datetime import datetime

# Create database structure
clothing_db = {
    'items': {
        'gray_hoodie': {
            'item_id': 'gray_hoodie',
            'item_type': 'top',
            'name': 'Gray Hoodie',
            'dominant_color': [150, 150, 150],
            'color_category': 'neutral',
            'brightness': 150,
            'timestamp': datetime.now().isoformat(),
            'image_url': 'https://images.unsplash.com/photo-1523381210434-271e8be1f52b?w=400&h=400&fit=crop'
        },
        'blue_dress_shirt': {
            'item_id': 'blue_dress_shirt',
            'item_type': 'top',
            'name': 'Blue Dress Shirt',
            'dominant_color': [100, 150, 200],
            'color_category': 'blue_tones',
            'brightness': 150,
            'timestamp': datetime.now().isoformat(),
            'image_url': 'https://images.unsplash.com/photo-1598032895397-b9472444bf93?w=400&h=400&fit=crop'
        },
        'white_tshirt': {
            'item_id': 'white_tshirt',
            'item_type': 'top',
            'name': 'White T-Shirt',
            'dominant_color': [240, 240, 240],
            'color_category': 'light',
            'brightness': 240,
            'timestamp': datetime.now().isoformat(),
            'image_url': 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400&h=400&fit=crop'
        },
        'black_jacket': {
            'item_id': 'black_jacket',
            'item_type': 'outerwear',
            'name': 'Black Jacket',
            'dominant_color': [30, 30, 30],
            'color_category': 'dark',
            'brightness': 30,
            'timestamp': datetime.now().isoformat(),
            'image_url': 'https://images.unsplash.com/photo-1551028719-00167b16eac5?w=400&h=400&fit=crop'
        },
        'red_sweater': {
            'item_id': 'red_sweater',
            'item_type': 'top',
            'name': 'Red Sweater',
            'dominant_color': [200, 50, 50],
            'color_category': 'red_tones',
            'brightness': 100,
            'timestamp': datetime.now().isoformat(),
            'image_url': 'https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=400&h=400&fit=crop'
        },
        'green_dress': {
            'item_id': 'green_dress',
            'item_type': 'dress',
            'name': 'Green Dress',
            'dominant_color': [50, 150, 50],
            'color_category': 'green_tones',
            'brightness': 83,
            'timestamp': datetime.now().isoformat(),
            'image_url': 'https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=400&h=400&fit=crop'
        },
        'khaki_pants': {
            'item_id': 'khaki_pants',
            'item_type': 'bottom',
            'name': 'Khaki Pants',
            'dominant_color': [195, 176, 145],
            'color_category': 'neutral',
            'brightness': 172,
            'timestamp': datetime.now().isoformat(),
            'image_url': 'https://images.unsplash.com/photo-1544441893-675973e31985?w=400&h=400&fit=crop'
        },
        'purple_blouse': {
            'item_id': 'purple_blouse',
            'item_type': 'top',
            'name': 'Purple Blouse',
            'dominant_color': [180, 100, 220],
            'color_category': 'mixed',
            'brightness': 167,
            'timestamp': datetime.now().isoformat(),
            'image_url': 'https://images.unsplash.com/photo-1586790170083-2f9ceadc732d?w=400&h=400&fit=crop'
        },
        'yellow_top': {
            'item_id': 'yellow_top',
            'item_type': 'top',
            'name': 'Yellow Top',
            'dominant_color': [220, 220, 100],
            'color_category': 'light',
            'brightness': 180,
            'timestamp': datetime.now().isoformat(),
            'image_url': 'https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=400&h=400&fit=crop'
        }
    },
    'metadata': {
        'total_items': 9,
        'last_updated': datetime.now().isoformat(),
        'version': '1.0'
    }
}

# Save to file
with open('recommendation/clothing_db.json', 'w') as f:
    json.dump(clothing_db, f, indent=2)

print('Created clothing_db.json with 9 sample items')
print(f'Items: {len(clothing_db["items"])}')
print('Sample items created:')
for item_id in list(clothing_db['items'].keys())[:3]:
    print(f'  - {item_id}: {clothing_db["items"][item_id]["name"]}')
