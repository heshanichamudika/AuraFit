import json

print("=== FIXING DATABASE ===")

# Load current database
with open('clothing_db.json', 'r') as f:
    data = json.load(f)

items = data.get('items', {})

# Add Unsplash image URLs to replace image_path
unsplash_images = {
    "blue_shirt": "https://images.unsplash.com/photo-1596755094514-f87e34085b2c",
    "red_dress": "https://images.unsplash.com/photo-1539008835657-9e8e9680c956",
    "black_pants": "https://images.unsplash.com/photo-1542272604-787c3835535d",
    "white_tshirt": "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab",
    "green_jacket": "https://images.unsplash.com/photo-1551028719-00167b16eac5",
    "gray_hoodie": "https://images.unsplash.com/photo-1556821840-3a63f95609a7"
}

# Fix each item
for item_id, item in items.items():
    print(f"Fixing: {item_id}")
    
    # 1. Rename image_path to image_url and add proper URL
    if 'image_path' in item:
        # For sample items, use Unsplash URLs
        if item_id in unsplash_images:
            item['image_url'] = unsplash_images[item_id]
        else:
            # For uploaded items, create placeholder
            item['image_url'] = f"https://via.placeholder.com/300/CCCCCC/808080?text={item.get('name', 'Clothing')}"
        del item['image_path']
    
    # 2. Add missing names for uploaded items
    if 'name' not in item:
        # Create a name based on color and type
        color_cat = item.get('color_category', 'unknown')
        item_type = item.get('item_type', 'clothing')
        item['name'] = f"{color_cat.replace('_', ' ').title()} {item_type.title()}"
        
    # 3. Ensure dominant_color is a list (not System.Object[])
    if 'dominant_color' in item and not isinstance(item['dominant_color'], list):
        # Use the brightness to create a gray color
        brightness = item.get('brightness', 192)
        item['dominant_color'] = [brightness, brightness, brightness]

# Save fixed database
with open('clothing_db.json', 'w') as f:
    json.dump(data, f, indent=2)

print(f"\n✅ Fixed {len(items)} items")
print("Database now has proper image_url and name fields")
