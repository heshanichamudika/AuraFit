import requests
import json

print("=== COMPREHENSIVE DEBUG ===\n")

# 1. Test API
print("1. Testing API endpoint...")
r = requests.post('http://localhost:5000/api/recommendation/similar', 
                  json={'color':[224,224,224],'limit':3},
                  headers={'Content-Type': 'application/json'})
print(f"   Status: {r.status_code}")
data = r.json()
print(f"   Success: {data.get('success')}")
print(f"   Items returned: {len(data.get('recommendations', []))}")

if data.get('recommendations'):
    item = data['recommendations'][0]
    print(f"\n2. First item analysis:")
    print(f"   Has image_url: {'image_url' in item}")
    print(f"   image_url value: {item.get('image_url', 'MISSING')}")
    print(f"   All keys: {list(item.keys())}")
    
    # Test image URL
    image_url = item.get('image_url')
    if image_url:
        print(f"\n3. Testing image URL: {image_url[:50]}...")
        try:
            img_test = requests.head(image_url, timeout=5, allow_redirects=True)
            print(f"   Image status: {img_test.status_code}")
            print(f"   Content-type: {img_test.headers.get('content-type', 'unknown')}")
        except Exception as e:
            print(f"   ❌ Image error: {e}")
    else:
        print("\n3. ❌ No image_url found in item")

print(f"\n4. Full first item JSON:")
print(json.dumps(item, indent=2))
