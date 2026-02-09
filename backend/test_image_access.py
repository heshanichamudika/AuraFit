import requests

print("=== TESTING UNSPLASH ACCESS ===")

test_urls = [
    'https://source.unsplash.com/featured/300x300/?shirt',
    'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab',
    'http://source.unsplash.com/featured/300x300/?shirt',  # HTTP
    'https://picsum.photos/300/300',  # Alternative
    'https://placehold.co/300x300/FF0000/FFFFFF'  # Another alternative
]

for url in test_urls:
    try:
        print(f"\nTesting: {url}")
        response = requests.head(url, timeout=5, allow_redirects=True)
        print(f"  Status: {response.status_code}")
        print(f"  Content-Type: {response.headers.get('content-type')}")
        
        if response.status_code == 200:
            print("  ✅ ACCESSIBLE")
        else:
            print("  ⚠️  Accessible but with status:", response.status_code)
    except requests.exceptions.SSLError:
        print("  ❌ SSL Error - Try HTTP instead")
    except requests.exceptions.ConnectionError:
        print("  ❌ Connection Error - Blocked by firewall")
    except Exception as e:
        print(f"  ❌ Error: {e}")

print("\n=== RECOMMENDATION ===")
print("If all fail: Use Data URLs or local images")
print("If some work: Use the working domain")
