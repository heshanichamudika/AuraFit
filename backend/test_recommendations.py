import requests
import json

# Test getting similar items
test_data = {'color': [100, 150, 200], 'limit': 3}
response = requests.post('http://localhost:5000/api/recommendation/similar', 
                         json=test_data)

print(f'Status: {response.status_code}')
data = response.json()
print(f'Success: {data.get("success")}')
print(f'Count: {data.get("count")}')

if data.get('success') and data.get('recommendations'):
    print('\nRecommendations found:')
    for i, item in enumerate(data['recommendations']):
        print(f'{i+1}. {item.get("name")}')
        print(f'   Type: {item.get("type")}')
        print(f'   Similarity: {item.get("similarity")}%')
        print(f'   Color Category: {item.get("color_category")}')
        print(f'   Has image_url: {"image_url" in item}')
        print(f'   Image URL: {item.get("image_url", "No image URL")}')
        print()
else:
    print(f'Error: {data.get("error")}')
