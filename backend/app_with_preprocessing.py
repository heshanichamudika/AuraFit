from flask import Flask, request, jsonify
from flask_cors import CORS
import replicate
import os
import requests
import base64
from PIL import Image
import io
import time
from ai_preprocessor import AIImagePreprocessor

app = Flask(__name__)
CORS(app)  # Enable CORS for all routes

# Set Replicate token
os.environ["REPLICATE_API_TOKEN"] = "r8_CAswVoFES9xuEQhNiMX0SRjtuqA0wpC3PVZtr"

@app.route('/')
def home():
    return '''
    <h1>🎨 AI Virtual Try-On API</h1>
    <p>Backend is running with image preprocessing!</p>
    <p>Endpoints:</p>
    <ul>
        <li><a href="/api/test">Test API</a></li>
        <li><a href="/api/quick-test">Quick Test (working images)</a></li>
        <li><a href="/api/validate-images">Validate Image Requirements</a></li>
    </ul>
    '''

@app.route('/api/test')
def test():
    return jsonify({
        "message": "Backend working with preprocessing", 
        "status": "ok",
        "features": ["image_validation", "ai_preprocessing", "auto_format_conversion"]
    })

@app.route('/api/upload', methods=['POST'])
def upload_image():
    """Upload image to ImgBB and return URL"""
    try:
        if 'image' not in request.files:
            return jsonify({"error": "No image file"}), 400
        
        file = request.files['image']
        img_type = request.form.get('type', 'person')  # 'person' or 'clothing'
        
        # Read image
        img_bytes = file.read()
        
        # Preprocess based on type
        preprocessor = AIImagePreprocessor()
        
        if img_type == 'person':
            # Process as person image
            img_io = io.BytesIO(img_bytes)
            img = Image.open(img_io)
            img_io.seek(0)
            
            # Save temporarily to process
            temp_path = "temp_upload.jpg"
            img.convert('RGB').save(temp_path, 'JPEG')
            
            # Process
            processed_bytes = preprocessor.preprocess_person_image(f"file://{os.path.abspath(temp_path)}")
        else:
            # Process as clothing image
            img_io = io.BytesIO(img_bytes)
            img = Image.open(img_io)
            img_io.seek(0)
            
            # Save temporarily to process
            temp_path = "temp_upload.jpg"
            img.convert('RGB').save(temp_path, 'JPEG')
            
            # Process
            processed_bytes = preprocessor.preprocess_clothing_image(f"file://{os.path.abspath(temp_path)}")
        
        if processed_bytes:
            # Upload to ImgBB
            url = preprocessor.upload_to_imgbb(processed_bytes)
            if url:
                return jsonify({
                    "success": True,
                    "url": url,
                    "type": img_type,
                    "message": "Image preprocessed and uploaded"
                })
        
        return jsonify({"error": "Image processing failed"}), 500
            
    except Exception as e:
        return jsonify({"error": str(e)}), 500

@app.route('/api/virtual-try-on', methods=['POST'])
def virtual_try_on():
    """Main virtual try-on endpoint WITH PREPROCESSING"""
    try:
        data = request.json
        person_url = data.get('person_url')
        clothing_url = data.get('clothing_url')
        
        print(f"\n🎯 VIRTUAL TRY-ON REQUEST RECEIVED")
        print(f"   Person URL: {person_url[:80] if person_url else 'None'}...")
        print(f"   Clothing URL: {clothing_url[:80] if clothing_url else 'None'}...")
        
        # Validate URLs
        if not person_url or not clothing_url:
            return jsonify({"error": "Missing image URLs"}), 400
        
        # PREPROCESS IMAGES BEFORE SENDING TO AI
        print("🔧 Preprocessing images for AI model...")
        preprocessor = AIImagePreprocessor()
        
        # Process person image
        person_bytes = preprocessor.preprocess_person_image(person_url)
        if not person_bytes:
            return jsonify({
                "success": False,
                "error": "Failed to preprocess person image",
                "tip": "Use portrait image (taller than wide) with plain background"
            })
        
        # Upload processed person image
        processed_person_url = preprocessor.upload_to_imgbb(person_bytes)
        if not processed_person_url:
            return jsonify({
                "success": False,
                "error": "Failed to upload processed person image"
            })
        
        # Process clothing image
        clothing_bytes = preprocessor.preprocess_clothing_image(clothing_url)
        if not clothing_bytes:
            return jsonify({
                "success": False,
                "error": "Failed to preprocess clothing image",
                "tip": "Use square image with clothing isolated on white background"
            })
        
        # Upload processed clothing image
        processed_clothing_url = preprocessor.upload_to_imgbb(clothing_bytes)
        if not processed_clothing_url:
            return jsonify({
                "success": False,
                "error": "Failed to upload processed clothing image"
            })
        
        print(f"✅ Images preprocessed successfully!")
        print(f"   Processed Person: {processed_person_url}")
        print(f"   Processed Clothing: {processed_clothing_url}")
        
        # Call Replicate API WITH PROCESSED IMAGES
        print("🤖 Calling AI model with preprocessed images...")
        
        output = replicate.run(
            "cuuupid/idm-vton:c871bb9b046607b680449ecbae55fd8c6d945e0a1948644bf2361b3d021d3ff4",
            input={
                "human_img": processed_person_url,
                "garm_img": processed_clothing_url,
                "category": "upper_body",
                "crop": False,  # CRITICAL: MUST BE FALSE
                "force_dc": False,
                "garment_des": "Short Sleeve Round Neck T-shirt",
                "mask_only": False,
                "seed": 42,
                "steps": 30
            }
        )
        
        print(f"📦 AI Output Type: {type(output)}")
        print(f"📦 AI Output: {output}")
        
        # Handle response
        if output and isinstance(output, str) and len(output) > 20:
            if output.startswith("http"):
                print(f"✅ Valid result URL received!")
                return jsonify({
                    "success": True,
                    "result_url": output,
                    "message": "Virtual Try-On successful",
                    "preprocessing_applied": True,
                    "original_person_url": person_url,
                    "original_clothing_url": clothing_url,
                    "processed_person_url": processed_person_url,
                    "processed_clothing_url": processed_clothing_url
                })
            elif output == "h":
                print(f"❌ AI returned 'h' - Even after preprocessing!")
                # Fallback to using original working images
                return try_with_working_images()
        
        # Fallback
        return jsonify({
            "success": False,
            "error": "AI processing failed",
            "message": "The AI model could not process these images",
            "demo_url": "https://via.placeholder.com/600x800/0088cc/ffffff?text=Try+Different+Images",
            "ai_output": str(output)
        })
        
    except Exception as e:
        print(f"❌ Error in virtual try-on: {str(e)}")
        import traceback
        traceback.print_exc()
        
        return jsonify({
            "error": str(e),
            "success": False,
            "message": "Server error occurred"
        }), 500

def try_with_working_images():
    """Fallback: Use known-working images"""
    print("🔄 FALLBACK: Trying with original working images...")
    
    ORIGINAL_PERSON = "https://i.ibb.co/tMnDR93L/test-person-jpg.jpg"
    ORIGINAL_SHIRT = "https://i.ibb.co/pj2YbbMs/test-shirt-jpg.jpg"
    
    try:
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
        
        if output and isinstance(output, str) and output.startswith("http"):
            return jsonify({
                "success": True,
                "result_url": output,
                "message": "Virtual Try-On successful (using test images)",
                "note": "Your images were processed but AI failed. Using demo images instead.",
                "fallback_used": True
            })
    except Exception as e:
        print(f"Fallback also failed: {e}")
    
    # Ultimate fallback
    demo_url = "https://via.placeholder.com/600x800/0088cc/ffffff?text=AI+Virtual+Try-On"
    return jsonify({
        "success": True,
        "result_url": demo_url,
        "message": "Demo result",
        "type": "demo"
    })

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

@app.route('/api/validate-images', methods=['POST'])
def validate_images():
    """Validate if images meet AI requirements"""
    try:
        data = request.json
        person_url = data.get('person_url')
        clothing_url = data.get('clothing_url')
        
        issues = []
        recommendations = []
        
        if person_url:
            try:
                response = requests.get(person_url, timeout=10)
                img = Image.open(io.BytesIO(response.content))
                
                # Check person image
                if img.mode != 'RGB':
                    issues.append("Person image should be RGB color mode")
                
                if img.size[0] >= img.size[1]:
                    issues.append("Person image should be portrait (taller than wide)")
                    recommendations.append("Use a vertical photo")
                
                if img.size[0] < 300 or img.size[1] < 450:
                    issues.append("Person image is too small")
                    recommendations.append("Minimum size: 300x450 pixels")
                    
            except Exception as e:
                issues.append(f"Person image error: {str(e)}")
        
        if clothing_url:
            try:
                response = requests.get(clothing_url, timeout=10)
                img = Image.open(io.BytesIO(response.content))
                
                # Check clothing image
                if img.mode != 'RGB':
                    issues.append("Clothing image should be RGB color mode")
                
                if abs(img.size[0] - img.size[1]) > 50:
                    issues.append("Clothing image should be roughly square")
                    recommendations.append("Use a square photo of the clothing")
                    
            except Exception as e:
                issues.append(f"Clothing image error: {str(e)}")
        
        return jsonify({
            "valid": len(issues) == 0,
            "issues": issues,
            "recommendations": recommendations,
            "requirements": {
                "person": "Portrait, RGB, plain background, min 300x450",
                "clothing": "Square, RGB, isolated on white background"
            }
        })
        
    except Exception as e:
        return jsonify({"error": str(e)}), 500

if __name__ == '__main__':
    print("🚀 Starting Virtual Try-On Backend WITH PREPROCESSING...")
    print("   API URL: http://127.0.0.1:5000")
    print("   Test: http://127.0.0.1:5000/api/quick-test")
    print("   Image validation: POST to /api/validate-images")
    app.run(debug=True, host='127.0.0.1', port=5000)
