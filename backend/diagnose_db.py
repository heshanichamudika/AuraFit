import json
import os

print("=== DATABASE DIAGNOSTIC ===")
print(f"Current directory: {os.getcwd()}")

# Check if file exists
if not os.path.exists('clothing_db.json'):
    print("❌ ERROR: clothing_db.json not found!")
    exit(1)

# Load and analyze
with open('clothing_db.json', 'r') as f:
    data = json.load(f)

print(f"✅ Database loaded")
print(f"Structure keys: {list(data.keys())}")

# Check items
items = data.get('items', {})
print(f"\n📊 Total items: {len(items)}")

# Analyze each item
print("\n=== ITEM ANALYSIS ===")
for item_id, item in items.items():
    print(f"\n📦 Item: {item_id}")
    
    # Required fields
    required = ['name', 'item_type', 'image_url', 'dominant_color']
    missing = [field for field in required if field not in item]
    
    if missing:
        print(f"  ❌ Missing fields: {missing}")
    else:
        print(f"  ✅ All fields present")
    
    # Show values
    print(f"  Name: {item.get('name', 'MISSING')}")
    print(f"  Type: {item.get('item_type', 'MISSING')}")
    print(f"  Image URL: {'PRESENT' if item.get('image_url') else 'MISSING'}")
    print(f"  Color: {item.get('dominant_color', 'MISSING')}")
