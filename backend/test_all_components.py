import traceback
import requests
from PIL import Image, ImageOps
import io
import base64
import replicate
import os

# Set API token
os.environ["REPLICATE_API_TOKEN"] = "r8_CAswVoFES9xuEQhNiMX0SRjtuqA0wpC3PVZtr"

print("=== TESTING VIRTUAL TRY-ON COMPONENTS ===")

# Test 1: Image download and conversion
def test_image_conversion(url):
    print(f"Testing image: {url}")
    try:
        response = requests.get(url, timeout=10)
        response.raise_for_status()
        
        img = Image.open(io.BytesIO(response.content))
        print(f"  ✓ Downloaded: {img.format}, {img.mode}, {img.size}")
        
        if img.mode != 'RGB':
            img = img.convert('RGB')
        
        jpeg_bytes = io.BytesIO()
        img.save(jpeg_bytes, format='JPEG', quality=95)
        return jpeg_bytes.getvalue()
    except Exception as e:
        print(f"  ✗ Failed: {e}")
        return None

# Test 2: ImgBB upload
def test_imgbb_upload(image_bytes, name):
    print(f"Uploading to ImgBB: {name}")
    try:
        encoded = base64.b64encode(image_bytes).decode('utf-8')
        response = requests.post(
            "https://api.imgbb.com/1/upload",
            params={"key": "bf5d743d30841ec45e016d83abdac50f"},
            data={
                "image": encoded,
                "name": name,
                "expiration": "300"
            },
            timeout=10
        )
        
        if response.status_code == 200:
            url = response.json()["data"]["url"]
            print(f"  ✓ Uploaded: {url}")
            return url
        else:
            print(f"  ✗ ImgBB error: {response.status_code} - {response.text}")
            return None
    except Exception as e:
        print(f"  ✗ Upload failed: {e}")
        return None

# Test 3: Replicate AI
def test_replicate(person_url, clothing_url):
    print("Testing Replicate AI...")
    try:
        output = replicate.run(
            "cuuupid/idm-vton:c871bb9b046607b680449ecbae55fd8c6d945e0a1948644bf2361b3d021d3ff4",
            input={
                "human_img": person_url,
                "garm_img": clothing_url,
                "category": "upper_body",
                "crop": False,
                "steps": 30,
                "seed": 42
            }
        )
        print(f"  ✓ AI success: {output}")
        return output
    except Exception as e:
        print(f"  ✗ AI failed: {e}")
        return None

# Run full test
print("\\n1. Testing with sample images...")
person_url = "https://i.ibb.co/tMnDR93L/test-person-jpg.jpg"
clothing_url = "https://i.ibb.co/pj2YbbMs/test-shirt-jpg.jpg"

print("\\n2. Converting images...")
person_jpeg = test_image_conversion(person_url)
clothing_jpeg = test_image_conversion(clothing_url)

if person_jpeg and clothing_jpeg:
    print("\\n3. Uploading to ImgBB...")
    person_imgbb = test_imgbb_upload(person_jpeg, "test_person.jpg")
    clothing_imgbb = test_imgbb_upload(clothing_jpeg, "test_clothing.jpg")
    
    if person_imgbb and clothing_imgbb:
        print("\\n4. Testing AI...")
        test_replicate(person_imgbb, clothing_imgbb)
    else:
        print("\\n⚠️ ImgBB upload failed - testing with original URLs")
        test_replicate(person_url, clothing_url)
else:
    print("\\n❌ Image conversion failed")

print("\\n=== TEST COMPLETE ===")
