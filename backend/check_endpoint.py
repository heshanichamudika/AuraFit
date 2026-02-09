# Let's check and fix the recommendation endpoint
import re

with open('app.py', 'r') as f:
    content = f.read()

# Find the similar items endpoint
pattern = r"(@app\.route\(['\"]/api/recommendation/similar['\"].*?def get_similar_items\(\):.*?return jsonify\(.*?\))"
match = re.search(pattern, content, re.DOTALL)

if match:
    print("Found endpoint. Checking if image_url is included...")
    
    # Check if image_url is in the response
    if 'image_url' not in match.group(1):
        print("❌ image_url is missing from response!")
        print("\nCurrent response format lines:")
        lines = match.group(1).split('\n')
        for i, line in enumerate(lines):
            if 'recommendations.append' in line or '"name"' in line:
                print(f"{i}: {line}")
    else:
        print("✅ image_url is already included")
else:
    print("❌ Could not find endpoint")
