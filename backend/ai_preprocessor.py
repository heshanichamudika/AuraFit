import requests
from PIL import Image, ImageOps
import io
import base64
import os
from dotenv import load_dotenv

# Load environment variables
load_dotenv()

class AIImagePreprocessor:
    """Preprocess images to meet AI model requirements"""
    
    def __init__(self):
        # Get API key from environment variable
        self.IMGBB_API_KEY = os.getenv('IMGBB_API_KEY')
        
        if not self.IMGBB_API_KEY:
            print("⚠️ WARNING: IMGBB_API_KEY not found in environment variables!")
            print("⚠️ Image uploads to ImgBB will fail!")
            print("✅ Add IMGBB_API_KEY to your .env file")
    
    @staticmethod
    def preprocess_person_image(image_url):
        """Fix person image: convert to JPEG, resize to portrait, ensure RGB"""
        try:
            print(f"🔧 Preprocessing person image: {image_url}")
            
            # Download image
            response = requests.get(image_url, timeout=10)
            
            # Open and convert
            img = Image.open(io.BytesIO(response.content))
            
            # 1. Convert to RGB if needed
            if img.mode != 'RGB':
                print(f"   Converting from {img.mode} to RGB")
                img = img.convert('RGB')
            
            # 2. Target size for AI model (portrait aspect)
            target_width = 400
            target_height = 600  # Portrait aspect ratio
            
            # 3. Resize maintaining aspect ratio
            img.thumbnail((target_width, target_height), Image.Resampling.LANCZOS)
            
            # 4. Create new image with white background
            new_img = Image.new('RGB', (target_width, target_height), (255, 255, 255))
            
            # 5. Calculate position to center
            left = (target_width - img.size[0]) // 2
            top = (target_height - img.size[1]) // 2
            
            # 6. Paste image on white background
            new_img.paste(img, (left, top))
            
            # 7. Convert to JPEG bytes
            img_byte_arr = io.BytesIO()
            new_img.save(img_byte_arr, format='JPEG', quality=95, optimize=True)
            img_byte_arr.seek(0)
            
            print(f"   Original: {img.size}, Processed: {new_img.size}")
            print(f"   Original mode: {img.mode}, Processed mode: {new_img.mode}")
            
            return img_byte_arr
            
        except Exception as e:
            print(f"❌ Person image preprocessing error: {e}")
            return None
    
    @staticmethod
    def preprocess_clothing_image(image_url):
        """Fix clothing image: ensure square, white background, proper format"""
        try:
            print(f"🔧 Preprocessing clothing image: {image_url}")
            
            # Download image
            response = requests.get(image_url, timeout=10)
            
            # Open and convert
            img = Image.open(io.BytesIO(response.content))
            
            # 1. Convert to RGB if needed
            if img.mode != 'RGB':
                print(f"   Converting from {img.mode} to RGB")
                img = img.convert('RGB')
            
            # 2. Target size for clothing (square)
            target_size = 400
            
            # 3. Resize maintaining aspect ratio
            img.thumbnail((target_size, target_size), Image.Resampling.LANCZOS)
            
            # 4. Create new image with white background
            new_img = Image.new('RGB', (target_size, target_size), (255, 255, 255))
            
            # 5. Calculate position to center
            left = (target_size - img.size[0]) // 2
            top = (target_size - img.size[1]) // 2
            
            # 6. Paste image on white background
            new_img.paste(img, (left, top))
            
            # 7. Convert to JPEG bytes
            img_byte_arr = io.BytesIO()
            new_img.save(img_byte_arr, format='JPEG', quality=95, optimize=True)
            img_byte_arr.seek(0)
            
            print(f"   Original: {img.size}, Processed: {new_img.size}")
            
            return img_byte_arr
            
        except Exception as e:
            print(f"❌ Clothing image preprocessing error: {e}")
            return None
    
    def upload_to_imgbb(self, image_bytes):
        """Upload processed image to ImgBB and return URL"""
        try:
            # Check if API key is available
            if not self.IMGBB_API_KEY:
                print("❌ Cannot upload: IMGBB_API_KEY not set")
                return None
            
            # Encode to base64
            encoded = base64.b64encode(image_bytes.read()).decode('utf-8')
            
            print(f"📤 Uploading to ImgBB (API key: {self.IMGBB_API_KEY[:10]}...)")
            
            # Upload to ImgBB
            response = requests.post(
                "https://api.imgbb.com/1/upload",
                params={"key": self.IMGBB_API_KEY},
                data={"image": encoded}
            )
            
            print(f"📤 ImgBB Response Status: {response.status_code}")
            
            if response.status_code == 200:
                url = response.json()["data"]["url"]
                print(f"✅ Uploaded to: {url}")
                return url
            else:
                print(f"❌ ImgBB upload failed: {response.status_code}")
                print(f"❌ Response: {response.text}")
                return None
                
        except Exception as e:
            print(f"❌ Upload error: {e}")
            return None

# Test the preprocessor
if __name__ == "__main__":
    print("🧪 TESTING IMAGE PREPROCESSOR")
    print("=" * 50)
    
    # Create instance
    preprocessor = AIImagePreprocessor()
    
    # Test with current problematic images
    current_person = "https://i.ibb.co/chGHDPDN/person-test-person-jpg.jpg"
    current_shirt = "https://i.ibb.co/pvH5wwcC/clothing-test-shirt-jpg.jpg"
    
    # Check API key
    if preprocessor.IMGBB_API_KEY:
        print(f"✅ IMGBB_API_KEY loaded: {preprocessor.IMGBB_API_KEY[:10]}...")
    else:
        print("❌ IMGBB_API_KEY not loaded!")
    
    # Process person
    print("\n🔧 Processing person image...")
    person_bytes = AIImagePreprocessor.preprocess_person_image(current_person)
    if person_bytes:
        print("📤 Uploading person image...")
        person_url = preprocessor.upload_to_imgbb(person_bytes)
        if person_url:
            print(f"✅ Processed Person URL: {person_url}")
        else:
            print("❌ Failed to upload person image")
    else:
        print("❌ Failed to process person image")
    
    print("\n" + "-" * 50 + "\n")
    
    # Process clothing
    print("🔧 Processing clothing image...")
    shirt_bytes = AIImagePreprocessor.preprocess_clothing_image(current_shirt)
    if shirt_bytes:
        print("📤 Uploading clothing image...")
        shirt_url = preprocessor.upload_to_imgbb(shirt_bytes)
        if shirt_url:
            print(f"✅ Processed Shirt URL: {shirt_url}")
        else:
            print("❌ Failed to upload clothing image")
    else:
        print("❌ Failed to process clothing image")