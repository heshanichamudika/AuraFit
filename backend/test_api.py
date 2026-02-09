import requests
import json

print("=== TESTING RECOMMENDATION API ===")

url = "http://localhost:5000/api/recommendation/similar"
payload = {"color": [224, 224, 224], "limit": 3}
headers = {"Content-Type": "application/json"}

try:
    response = requests.post(url, json=payload, headers=headers)
    print(f"Status Code: {response.status_code}")
    print(f"Response: {response.text}")
    
    if response.status_code == 200:
        data = response.json()
        if data.get('success'):
            print(f"\n✅ Found {len(data.get('recommendations', []))} recommendations")
            for item in data.get('recommendations', []):
                print(f"  - {item.get('name')}: {item.get('similarity', 0)}% match")
        else:
            print(f"❌ Error: {data.get('error', 'Unknown error')}")
    else:
        print(f"❌ HTTP Error: {response.status_code}")
        
except Exception as e:
    print(f"❌ Request failed: {e}")
