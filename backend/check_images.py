import json
import os

# Load database
db_path = 'recommendation/clothing_db.json'
if os.path.exists(db_path):
    with open(db_path, 'r') as f:
        db = json.load(f)

    print("=== IMAGE URL CHECK ===")
    print(f"Total items: {len(db['items'])}")
    print("\nImage URLs:")

    for i, (item_id, item) in enumerate(db['items'].items()):
        print(f"\n{i+1}. {item['name']}:")
        print(f"   URL: {item['image_url']}")
        print(f"   Type: {item['item_type']}")
        print(f"   Color: {item['dominant_color']}")
        
    print("\n✅ All items have image URLs")
else:
    print(f"❌ File not found: {db_path}")
    print("Current directory:", os.getcwd())
    print("Files in recommendation folder:", os.listdir('recommendation') if os.path.exists('recommendation') else "Folder not found")
