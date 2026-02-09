import requests
import os

print("Testing extract endpoint...")
url = "http://localhost:5000/api/recommendation/extract"

# Use a proper test image
test_image = "uploads/test_extract.jpg"
if os.path.exists(test_image):
    print(f"Test image found: {test_image}")
    files = {"image": open(test_image, "rb")}
    data = {"item_type": "top"}
    
    try:
        response = requests.post(url, files=files, data=data)
        print(f"Status: {response.status_code}")
        if response.status_code == 200:
            result = response.json()
            print("✅ SUCCESS!")
            print(f"Dominant Color: {result.get('features', {}).get('dominant_color', 'N/A')}")
            print(f"Color Category: {result.get('features', {}).get('color_category', 'N/A')}")
        else:
            print(f"❌ Error: {response.text[:200]}")
    except Exception as e:
        print(f"Request error: {e}")
        import traceback
        traceback.print_exc()
else:
    print(f"Test image not found: {test_image}")
