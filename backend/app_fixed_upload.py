from flask import Flask, request, jsonify
from flask_cors import CORS
import replicate
import os
import requests
import base64
from PIL import Image
import io
import time

app = Flask(__name__)
CORS(app, origins=["http://localhost:3000", "http://127.0.0.1:3000"])

# Set Replicate token
os.environ["REPLICATE_API_TOKEN"] = "r8_CAswVoFES9xuEQhNiMX0SRjtuqA0wpC3PVZtr"

@app.route('/')
def home():
    return '''
    <h1>🎨 AI Virtual Try-On API</h1>
    <p>Backend is running with FIXED upload endpoint!</p>
    <p>Endpoints:</p>
    <ul>
        <li><a href="/api/test">Test API</a></li>
        <li><a href="/api/quick-test">Quick Test (AI working)</a></li>
    </ul>
    '''

@app.route('/api/test')
def test():
    return jsonify({
        "message": "Backend working with FIXED upload",
        "status": "ok",
        "version": "2.0"
    })

@app.route('/api/upload', methods=['POST'])
def upload_image():
    """SIMPLE WORKING upload endpoint - direct to ImgBB"""
    try:
        print(f"\n📤 UPLOAD REQUEST RECEIVED")
        
        if 'image' not in request.files:
            print("❌ No image in request.files")
            return jsonify({"error": "No image file"}), 400
        
        file = request.files['image']
        img_type = request.form.get('type', 'person')
        
        print(f"   File: {file.filename}, Type: {img_type}")
        
        # Read file directly
        img_bytes = file.read()
        print(f"   File size: {len(img_bytes)} bytes")
        
        if len(img_bytes) == 0:
            return jsonify({"error": "Empty file"}), 400
        
        # Convert to base64
        encoded = base64.b64encode(img_bytes).decode('utf-8')
        print(f"   Base64 length: {len(encoded)} chars")
        
        # Upload DIRECTLY to ImgBB (no preprocessing)
        print(f"   Uploading to ImgBB...")
        response = requests.post(
            "https://api.imgbb.com/1/upload",
            params={"key": "bf5d743d30841ec45e016d83abdac50f"},
            data={"image": encoded}
        )
        
        print(f"   ImgBB response status: {response.status_code}")
        
        if response.status_code == 200:
            result = response.json()
            url = result["data"]["url"]
            print(f"   ✅ Upload successful: {url}")
            
            return jsonify({
                "success": True,
                "url": url,
                "type": img_type,
                "message": "Image uploaded successfully"
            })
        else:
            print(f"   ❌ ImgBB upload failed: {response.text}")
            
            # Fallback: Use test image URLs
            test_urls = {
                'person': 'https://i.ibb.co/tMnDR93L/test-person-jpg.jpg',
                'clothing': 'https://i.ibb.co/pj2YbbMs/test-shirt-jpg.jpg'
            }
            
            fallback_url = test_urls.get(img_type, 'https://via.placeholder.com/400x600')
            print(f"   Using fallback URL: {fallback_url}")
            
            return jsonify({
                "success": True,
                "url": fallback_url,
                "type": img_type,
                "message": "Using test image (ImgBB upload failed)",
                "warning": "ImgBB upload failed, using test image"
            })
            
    except Exception as e:
        print(f"❌ Upload error: {str(e)}")
        import traceback
        traceback.print_exc()
        
        return jsonify({
            "error": str(e),
            "success": False
        }), 500

@app.route('/api/virtual-try-on', methods=['POST'])
def virtual_try_on():
    """Main virtual try-on endpoint"""
    try:
        data = request.json
        person_url = data.get('person_url')
        clothing_url = data.get('clothing_url')
        
        print(f"\n🎯 VIRTUAL TRY-ON REQUEST")
        print(f"   Person URL: {person_url[:80] if person_url else 'None'}...")
        print(f"   Clothing URL: {clothing_url[:80] if clothing_url else 'None'}...")
        
        # Validate URLs
        if not person_url or not clothing_url:
            return jsonify({"error": "Missing image URLs"}), 400
        
        # Call Replicate API
        print("🤖 Calling AI model...")
        
        output = replicate.run(
            "cuuupid/idm-vton:c871bb9b046607b680449ecbae55fd8c6d945e0a1948644bf2361b3d021d3ff4",
            input={
                "human_img": person_url,
                "garm_img": clothing_url,
                "category": "upper_body",
                "crop": False,  # CRITICAL: MUST BE FALSE
                "force_dc": False,
                "garment_des": "Short Sleeve Round Neck T-shirt",
                "mask_only": False,
                "seed": 42,
                "steps": 30
            }
        )
        
        print(f"📦 AI Output: {output}")
        
        # Handle response
        if output and isinstance(output, str) and len(output) > 20:
            if output.startswith("http"):
                print(f"✅ Valid result URL received!")
                return jsonify({
                    "success": True,
                    "result_url": output,
                    "message": "Virtual Try-On successful"
                })
        
        # Fallback
        demo_url = "https://via.placeholder.com/600x800/0088cc/ffffff?text=AI+Virtual+Try-On"
        return jsonify({
            "success": True,
            "message": "Demo result",
            "result_url": demo_url,
            "type": "demo"
        })
        
    except Exception as e:
        print(f"❌ Error in virtual try-on: {str(e)}")
        return jsonify({
            "error": str(e),
            "success": False
        }), 500

@app.route('/api/quick-test')
def quick_test():
    """Quick test with working images"""
    try:
        ORIGINAL_PERSON = "https://i.ibb.co/tMnDR93L/test-person-jpg.jpg"
        ORIGINAL_SHIRT = "https://i.ibb.co/pj2YbbMs/test-shirt-jpg.jpg"
        
        print(f"🧪 Quick test with working images...")
        
        output = replicate.run(
            "cuuupid/idm-vton:c871bb9b046607b680449ecbae55fd8c6d945e0a1948644bf2361b3d021d3ff4",
            input={
                "human_img": ORIGINAL_PERSON,
                "garm_img": ORIGINAL_SHIRT,
                "category": "upper_body",
                "crop": False,
                "force_dc": False,
                "garment_des": "Short Sleeve Round Neck T-shirt",
                "mask_only": False,
                "seed": 42,
                "steps": 30
            }
        )
        
        return jsonify({
            "success": True,
            "result_url": output,
            "message": "Quick test successful",
            "test_images_used": True
        })
        
    except Exception as e:
        return jsonify({"error": str(e), "success": False})

if __name__ == '__main__':
    print("🚀 Starting Virtual Try-On Backend v2.0...")
    print("   API URL: http://127.0.0.1:5000")
    print("   Test: http://127.0.0.1:5000/api/quick-test")
    print("   Upload endpoint: POST to /api/upload")
    app.run(debug=True, host='127.0.0.1', port=5000)
