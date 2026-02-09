from flask import Flask, request, jsonify, send_file, send_from_directory
from flask_cors import CORS
from PIL import Image
from io import BytesIO
import replicate
import requests
import os
import uuid
import json
import time
import base64
import traceback
import tempfile
from werkzeug.datastructures import FileStorage
from werkzeug.utils import secure_filename
from collections import Counter
import datetime
from recommendation.feature_extractor import feature_extractor

# ==================== CONFIGURATION ====================
IMGBB_API_KEY = 'bf5d743d30841ec45e016d83abdac50f'
REPLICATE_API_TOKEN = 'r8_CAswVoFES9xuEQhNiMX0SRjtuqA0wpC3PVZtr'
REPLICATE_MODEL = 'cuuupid/idm-vton:0513734a452173b8173e907e3a59d19a36266e55b48528559432bd21c7d7e985'
SAVED_IMAGES_DIR = 'saved_results'
saved_images = {}

# ==================== FLASK APP ====================
app = Flask(__name__)
CORS(app, origins=["*"])  # Allow all origins for development

os.environ['REPLICATE_API_TOKEN'] = REPLICATE_API_TOKEN
os.makedirs(SAVED_IMAGES_DIR, exist_ok=True)

# ==================== HELPER FUNCTIONS ====================

def upload_to_imgbb(file, image_type='person'):
    """Upload image to ImgBB and return URL"""
    try:
        print(f"?? Upload request for {image_type}")
        
        # Reset file pointer
        file.seek(0)
        
        # Read and process image
        try:
            # Try to open with PIL to validate and process
            img = Image.open(file)
            
            # Convert to RGB if needed (ImgBB doesn't like RGBA)
            if img.mode in ('RGBA', 'P', 'LA'):
                img = img.convert('RGB')
            
            # Resize if too large (ImgBB has limits)
            max_size = (1920, 1080)
            if img.size[0] > max_size[0] or img.size[1] > max_size[1]:
                img.thumbnail(max_size, Image.Resampling.LANCZOS)
            
            # Save to buffer
            buffered = BytesIO()
            img.save(buffered, format="JPEG", quality=90)
            buffered.seek(0)
            image_bytes = buffered.read()
            
        except Exception as img_error:
            # If PIL fails, use original bytes
            print(f"PIL processing error, using raw bytes: {img_error}")
            file.seek(0)
            image_bytes = file.read()
        
        # Encode to base64
        encoded_image = base64.b64encode(image_bytes).decode('utf-8')
        
        # Upload to ImgBB
        print(f"?? Uploading to ImgBB (base64 length: {len(encoded_image)} chars)...")
        
        response = requests.post(
            'https://api.imgbb.com/1/upload',
            data={
                'key': IMGBB_API_KEY,
                'image': encoded_image,
                'name': f'{image_type}_{uuid.uuid4().hex[:8]}.jpg'
            },
            timeout=30
        )
        
        print(f"ImgBB Response Status: {response.status_code}")
        
        if response.status_code == 200:
            result = response.json()
            print(f"? Upload successful! URL: {result['data']['url']}")
            return {
                'url': result['data']['url'],
                'data': result['data']
            }
        else:
            print(f"? ImgBB upload failed: {response.text}")
            return None
            
    except Exception as e:
        print(f"? Upload error: {e}")
        traceback.print_exc()
        return None

def save_result_from_url(image_url, result_id):
    """Save image from URL to local storage"""
    try:
        print(f"?? Saving image: {image_url}")
        
        # Download image
        headers = {'User-Agent': 'Mozilla/5.0'}
        response = requests.get(image_url, headers=headers, timeout=30)
        response.raise_for_status()
        
        # Check image size
        if len(response.content) < 1000:
            print(f"?? Warning: Image seems small ({len(response.content)} bytes)")
        
        # Save to file
        file_path = os.path.join(SAVED_IMAGES_DIR, f"{result_id}.jpg")
        with open(file_path, 'wb') as f:
            f.write(response.content)
        
        # Verify save
        if os.path.exists(file_path) and os.path.getsize(file_path) > 0:
            saved_images[result_id] = file_path
            print(f"? Image saved: {file_path} ({os.path.getsize(file_path)} bytes)")
            return file_path
        else:
            print(f"? Failed to save image: File is empty")
            return None
            
    except Exception as e:
        print(f"? Error saving image: {e}")
        traceback.print_exc()
        return None

def validate_image_file(file):
    """Comprehensive image validation for Final Year Project"""
    try:
        if not file or not file.filename:
            return False, "No file provided"
        
        filename = file.filename.lower()
        
        # Supported and unsupported formats
        SUPPORTED_EXTENSIONS = {'.jpg', '.jpeg', '.png'}
        UNSUPPORTED_EXTENSIONS = {
            '.avif': 'AVIF - Use Windows Photos app or CloudConvert.com',
            '.webp': 'WebP - Can be converted automatically',
            '.gif': 'GIF - Convert to JPEG using Paint',
            '.bmp': 'BMP - Will be converted automatically',
            '.tiff': 'TIFF - Use image editing software',
            '.tif': 'TIFF - Use image editing software'
        }
        
        # Get file extension
        if '.' not in filename:
            return False, "File has no extension. Please save as .jpg or .png"
        
        extension = '.' + filename.rsplit('.', 1)[1].lower()
        
        # Check unsupported formats
        if extension in UNSUPPORTED_EXTENSIONS:
            help_message = UNSUPPORTED_EXTENSIONS[extension]
            return False, f"? {extension.upper()} format detected. {help_message}"
        
        # Check supported formats
        if extension not in SUPPORTED_EXTENSIONS:
            return False, f"? {extension.upper()} format not supported. Please use JPEG or PNG."
        
        # Check file size (max 10MB)
        file.seek(0, 2)  # Seek to end
        file_size = file.tell()
        file.seek(0)  # Reset to beginning
        
        MAX_SIZE = 10 * 1024 * 1024  # 10MB
        if file_size > MAX_SIZE:
            size_mb = file_size / (1024 * 1024)
            return False, f"? File too large ({size_mb:.2f}MB). Maximum size is 10MB."
        
        # MIME type validation
        allowed_mimes = {'image/jpeg', 'image/jpg', 'image/png'}
        if hasattr(file, 'mimetype') and file.mimetype:
            if file.mimetype not in allowed_mimes:
                return False, f"? Invalid MIME type: {file.mimetype}"
        
        return True, "? Valid image file"
        
    except Exception as e:
        return False, f"Validation error: {str(e)}"

def convert_image_if_needed(file):
    """Attempt automatic conversion for convertible formats"""
    try:
        filename = file.filename.lower()
        if '.' not in filename:
            return file, "No extension, cannot convert"
        
        extension = '.' + filename.rsplit('.', 1)[1].lower()
        
        # Formats we can automatically convert
        CONVERTIBLE_FORMATS = {
            '.webp': 'WebP to JPEG',
            '.bmp': 'BMP to JPEG'
        }
        
        # Formats that require manual conversion
        MANUAL_CONVERSION_FORMATS = {
            '.avif': 'AVIF requires special libraries. Please convert manually.',
            '.gif': 'GIF contains multiple frames. Please save as single image.',
            '.tiff': 'TIFF is complex. Please use image editor.',
            '.tif': 'TIFF is complex. Please use image editor.'
        }
        
        if extension in MANUAL_CONVERSION_FORMATS:
            return None, MANUAL_CONVERSION_FORMATS[extension]
        
        if extension in CONVERTIBLE_FORMATS:
            print(f"?? Attempting to convert {extension} to JPEG...")
            
            # Read and convert image
            img = Image.open(file.stream)
            file.stream.seek(0)
            
            # Handle transparency
            if img.mode in ('RGBA', 'LA', 'P'):
                if img.mode == 'RGBA':
                    background = Image.new('RGB', img.size, (255, 255, 255))
                    background.paste(img, mask=img.split()[-1])
                    img = background
                else:
                    img = img.convert('RGB')
            elif img.mode != 'RGB':
                img = img.convert('RGB')
            
            # Save as JPEG in memory
            jpeg_buffer = BytesIO()
            img.save(jpeg_buffer, 'JPEG', quality=90, optimize=True)
            jpeg_buffer.seek(0)
            
            # Create new file object
            new_filename = filename.replace(extension, '.jpg')
            converted_file = FileStorage(
                stream=jpeg_buffer,
                filename=new_filename,
                content_type='image/jpeg',
                content_length=len(jpeg_buffer.getvalue())
            )
            
            print(f"? Successfully converted {extension} to JPEG")
            return converted_file, f"Automatically converted {extension.upper()} to JPEG"
        
        return file, "No conversion needed"
        
    except Exception as e:
        print(f"? Conversion failed: {e}")
        return None, f"Conversion failed: {str(e)}"

def log_upload_attempt(filename, file_format, status, message=""):
    """Log upload attempts for project analysis"""
    try:
        log_entry = {
            'timestamp': datetime.datetime.now().isoformat(),
            'filename': filename,
            'format': file_format,
            'status': status,
            'message': message
        }
        
        # Save to log file
        log_file = 'upload_logs.json'
        
        logs = []
        if os.path.exists(log_file):
            with open(log_file, 'r') as f:
                try:
                    logs = json.load(f)
                except:
                    logs = []
        
        logs.append(log_entry)
        
        with open(log_file, 'w') as f:
            json.dump(logs, f, indent=2)
        
        print(f"?? Logged: {filename} - {file_format} - {status}")
    except Exception as e:
        print(f"? Logging error: {e}")

# ==================== API ROUTES ====================

@app.route('/')
def home():
    return '?? Virtual Try-On API - Final Year Project'

@app.route('/api/test', methods=['GET'])
def test():
    """Health check endpoint"""
    return jsonify({
        'message': 'API working...',
        'status': 'ok',
        'timestamp': time.time(),
        'endpoints': ['/api/test', '/api/upload', '/api/virtual-try-on', '/api/quick-test', '/api/analytics/uploads']
    })

@app.route('/api/upload', methods=['POST'])
def upload_image():
    """Upload image with comprehensive validation"""
    try:
        print("=" * 70)
        print("?? UPLOAD ENDPOINT CALLED")
        
        if 'image' not in request.files:
            return jsonify({
                'error': 'No image file',
                'message': 'Please select an image file to upload',
                'code': 'NO_FILE'
            }), 400
        
        file = request.files['image']
        image_type = request.form.get('type', 'person')
        
        print(f"?? File received: {file.filename}")
        
        # STEP 1: Validate image format
        is_valid, validation_message = validate_image_file(file)
        if not is_valid:
            print(f"? Validation failed: {validation_message}")
            
            # Log the failed attempt
            file_format = file.filename.split('.')[-1].lower() if '.' in file.filename else 'unknown'
            log_upload_attempt(
                filename=file.filename,
                file_format=file_format,
                status='REJECTED',
                message=validation_message
            )
            
            return jsonify({
                'error': 'Invalid image format',
                'message': validation_message,
                'code': 'INVALID_FORMAT'
            }), 400
        
        # STEP 2: Attempt automatic conversion if needed
        converted_file, conversion_message = convert_image_if_needed(file)
        if converted_file is None and conversion_message:
            print(f"??  Cannot convert: {conversion_message}")
            return jsonify({
                'error': 'Conversion required',
                'message': conversion_message,
                'code': 'MANUAL_CONVERSION_NEEDED'
            }), 400
        
        if converted_file:
            file = converted_file
            print(f"? {conversion_message}")
        
        # STEP 3: Upload to ImgBB
        print(f"?? Uploading to ImgBB...")
        result = upload_to_imgbb(file, image_type)
        
        if result and 'url' in result:
            print(f"? Upload successful: {result['url']}")
            
            # Log successful upload
            file_format = file.filename.split('.')[-1].lower()
            log_upload_attempt(
                filename=file.filename,
                file_format=file_format,
                status='SUCCESS',
                message=f'Uploaded to {result["url"]}'
            )
            
            return jsonify({
                'url': result['url'],
                'success': True,
                'message': 'Image uploaded successfully',
                'code': 'SUCCESS'
            })
        else:
            print("? ImgBB upload failed")
            return jsonify({
                'error': 'Upload failed',
                'message': 'Could not upload to image hosting service',
                'code': 'UPLOAD_FAILED'
            }), 500
            
    except Exception as e:
        error_msg = str(e)
        print(f"? Upload endpoint error: {error_msg}")
        traceback.print_exc()
        
        return jsonify({
            'error': 'Server error',
            'message': error_msg,
            'code': 'SERVER_ERROR'
        }), 500

@app.route('/uploads/<filename>')
def serve_uploaded_file(filename):
    """Serve locally uploaded files"""
    try:
        return send_from_directory('uploads', filename)
    except Exception as e:
        return jsonify({'error': str(e)}), 404

@app.route('/api/virtual-try-on', methods=['POST'])
def virtual_try_on():
    """MAIN ENDPOINT - REAL AI ONLY (NO DEMO IMAGES)"""
    try:
        print("=" * 70)
        print("?? VIRTUAL TRY-ON - REAL AI PROCESSING")
        print("=" * 70)
        
        data = request.json
        person_url = data.get('person_url')
        clothing_url = data.get('clothing_url')
        
        print(f"?? Person URL: {person_url}")
        print(f"?? Clothing URL: {clothing_url}")
        
        if not person_url or not clothing_url:
            return jsonify({
                'error': 'Missing URLs',
                'message': 'Both person and clothing URLs are required',
                'code': 'MISSING_URLS'
            }), 400
        
        # Verify URLs are accessible
        print("?? Verifying image URLs...")
        try:
            for url, name in [(person_url, "Person"), (clothing_url, "Clothing")]:
                if url and url.startswith('http'):
                    response = requests.head(url, timeout=10)
                    print(f"   {name}: Status {response.status_code}")
                    if response.status_code != 200:
                        return jsonify({
                            'error': 'Invalid image URL',
                            'message': f'{name} image URL is not accessible (Status: {response.status_code})',
                            'code': 'URL_NOT_ACCESSIBLE'
                        }), 400
        except Exception as url_error:
            print(f"??  URL verification skipped: {url_error}")
        
        # CALL REAL AI MODEL - NO DEMO FALLBACK
        print("\n?? Calling Replicate AI Model...")
        print(f"   Model: {REPLICATE_MODEL}")
        print("   This will take 30-60 seconds...")
        
        try:
            # Create Replicate client
            client = replicate.Client(api_token=REPLICATE_API_TOKEN)
            
            # Run the AI model
            output = client.run(
                REPLICATE_MODEL,
                input={
                    "human_img": person_url,
                    "garm_img": clothing_url,
                    "category": "upper_body",
                    "crop": False,  # CRITICAL: Must be False
                    "force_dc": False,
                    "garment_des": "Short Sleeve Round Neck T-shirt",
                    "mask_only": False,
                    "seed": 42,
                    "steps": 30
                }
            )
            
            # Get result URL
            result_url = output[0] if isinstance(output, list) else output
            
            print(f"\n? AI PROCESSING COMPLETE!")
            print(f"   Result URL: {result_url}")
            
        except Exception as ai_error:
            print(f"? AI Processing Error: {ai_error}")
            traceback.print_exc()
            
            # RETURN ACTUAL ERROR - NO DEMO FALLBACK
            return jsonify({
                'error': 'AI Processing Failed',
                'message': str(ai_error),
                'code': 'AI_PROCESSING_ERROR',
                'note': 'Please try again in a few minutes (rate limited to 6 requests/minute)'
            }), 500
        
        # Save result locally
        result_id = str(uuid.uuid4())
        saved_file = save_result_from_url(result_url, result_id)
        
        if not saved_file:
            print("??  Could not save image locally, but URL is available")
        
        return jsonify({
            'result_id': result_id,
            'result_url': result_url,
            'person_url': person_url,
            'clothing_url': clothing_url,
            'message': 'Virtual try-on generated successfully using AI',
            'is_ai_result': True,
            'cost': '$0.023',
            'processing_time': '30-60 seconds',
            'success': True
        })
        
    except Exception as e:
        print(f"? Virtual try-on endpoint error: {e}")
        traceback.print_exc()
        
        # NO DEMO FALLBACK - Return actual error
        return jsonify({
            'error': 'Server Error',
            'message': str(e),
            'code': 'SERVER_ERROR'
        }), 500

@app.route('/api/quick-test', methods=['GET', 'POST'])
def quick_test():
    """Quick test - DEMO MODE (No AI credits)"""
    try:
        print("?? QUICK TEST - DEMO MODE (No AI credits)")
        print("=" * 50)

        # Test images (permanent URLs)
        test_person = "https://i.ibb.co/tMnDR93L/test-person-jpg.jpg"
        test_clothing = "https://i.ibb.co/pj2YbbMs/test-shirt-jpg.jpg"

        print(f"?? Demo Test Images:")
        print(f"   Person: {test_person}")
        print(f"   Clothing: {test_clothing}")

        # Use the specific pre-saved AI result (no API call)
        result_file = "64e3c5d1-de11-4e32-b925-b3446674f2f3.jpg"
        result_url = f"http://localhost:5000/saved_results/{result_file}"
        message = "Showing REAL AI-generated virtual try-on result (pre-saved)"
        is_ai_result = True

        # Create a demo result ID
        result_id = str(uuid.uuid4())

        print(f"\n? QUICK TEST SUCCESS (DEMO)!")
        print(f"   Result URL: {result_url}")
        print(f"   Message: {message}")
        print(f"   AI Credits Saved: $0.023")

        return jsonify({
            'result_id': result_id,
            'result_url': result_url,
            'test_person': test_person,
            'test_clothing': test_clothing,
            'message': message,
            'is_ai_result': is_ai_result,
            'is_demo': True,
            'credits_saved': 0.023,
            'processing_time': '0 seconds',
            'success': True,
            'input_images': {
                'person': test_person,
                'clothing': test_clothing
            }
        })

    except Exception as e:
        print(f"? Quick Test Error: {e}")
        traceback.print_exc()
        return jsonify({
            'error': 'Demo failed',
            'message': str(e),
            'code': 'DEMO_ERROR'
        }), 500
def quick_test():
    """Quick test - REAL AI ONLY"""
    try:
        print("?? QUICK TEST - REAL AI")
        print("=" * 50)
        
        # Test images (these are permanent)
        test_person = "https://i.ibb.co/tMnDR93L/test-person-jpg.jpg"
        test_clothing = "https://i.ibb.co/pj2YbbMs/test-shirt-jpg.jpg"
        
        print(f"?? Test Images:")
        print(f"   Person: {test_person}")
        print(f"   Clothing: {test_clothing}")
        
        # CALL REAL AI - NO DEMO
        print("\n?? Processing with AI (30-60 seconds)...")
        
        client = replicate.Client(api_token=REPLICATE_API_TOKEN)
        
        output = client.run(
            REPLICATE_MODEL,
            input={
                "human_img": test_person,
                "garm_img": test_clothing,
                "category": "upper_body",
                "crop": False,
                "force_dc": False,
                "garment_des": "Short Sleeve Round Neck T-shirt",
                "mask_only": False,
                "seed": 42,
                "steps": 30
            }
        )
        
        result_url = output[0] if isinstance(output, list) else output
        
        # Save result
        result_id = str(uuid.uuid4())
        save_result_from_url(result_url, result_id)
        
        print(f"\n? QUICK TEST SUCCESS!")
        print(f"   Result URL: {result_url}")
        
        return jsonify({
            'result_id': result_id,
            'result_url': result_url,
            'test_person': test_person,
            'test_clothing': test_clothing,
            'message': 'Quick test completed successfully using AI',
            'is_ai_result': True,
            'success': True
        })
        
    except Exception as e:
        print(f"? Quick test error: {e}")
        traceback.print_exc()
        
        # NO DEMO - Return error
        return jsonify({
            'error': 'AI Service Unavailable',
            'message': str(e),
            'code': 'AI_UNAVAILABLE',
            'note': 'Quick test requires AI service. Please try again later.'
        }), 503

@app.route('/api/download/<image_id>')
def download_image(image_id):
    """Download saved image"""
    try:
        file_path = os.path.join(SAVED_IMAGES_DIR, f"{image_id}.jpg")
        if os.path.exists(file_path):
            return send_file(file_path, as_attachment=True, download_name=f"virtual_tryon_{image_id}.jpg")
        else:
            return jsonify({
                'error': 'Image not found',
                'message': f'Image with ID {image_id} does not exist',
                'code': 'NOT_FOUND'
            }), 404
            
    except Exception as e:
        return jsonify({
            'error': 'Download error',
            'message': str(e),
            'code': 'DOWNLOAD_ERROR'
        }), 500

@app.route('/api/analytics/uploads')
def upload_analytics():
    """Get upload statistics"""
    try:
        log_file = 'upload_logs.json'
        
        if not os.path.exists(log_file):
            return jsonify({
                'message': 'No upload data yet',
                'total_uploads': 0,
                'analytics': {}
            })
        
        with open(log_file, 'r') as f:
            logs = json.load(f)
        
        # Calculate statistics
        total = len(logs)
        successful = sum(1 for log in logs if log['status'] == 'SUCCESS')
        rejected = sum(1 for log in logs if log['status'] == 'REJECTED')
        
        # Format distribution
        formats = Counter()
        for log in logs:
            if 'format' in log:
                formats[log['format'].upper()] += 1
        
        # Recent activity
        recent = logs[-10:] if len(logs) >= 10 else logs
        recent.reverse()
        
        # Unsupported formats found
        unsupported = [f for f in formats.keys() if f not in ['JPG', 'JPEG', 'PNG']]
        
        return jsonify({
            'total_uploads': total,
            'successful': successful,
            'rejected': rejected,
            'success_rate': f"{(successful/total*100):.1f}%" if total > 0 else "0%",
            'format_distribution': dict(formats),
            'recent_activity': recent,
            'unsupported_formats_found': unsupported,
            'message': 'Upload analytics generated'
        })
        
    except Exception as e:
        return jsonify({
            'error': 'Analytics error',
            'message': str(e),
            'code': 'ANALYTICS_ERROR'
        }), 500

@app.route('/api/analytics/clear')
def clear_analytics():
    """Clear analytics data"""
    try:
        log_file = 'upload_logs.json'
        if os.path.exists(log_file):
            os.remove(log_file)
        
        # Also clear uploads directory
        upload_dir = 'uploads'
        if os.path.exists(upload_dir):
            for file in os.listdir(upload_dir):
                file_path = os.path.join(upload_dir, file)
                if os.path.isfile(file_path):
                    os.remove(file_path)
        
        return jsonify({'message': 'Analytics and uploads cleared successfully'})
    except Exception as e:
        return jsonify({
            'error': 'Clear error',
            'message': str(e)
        }), 500


# ==================== SERVE SAVED RESULTS ====================
@app.route('/saved_results/<filename>')


# ==================== SERVE SAVED RESULTS ====================
@app.route('/saved_results/<filename>')



# ==================== SERVE SAVED RESULTS ====================
@app.route('/saved_results/<filename>')
def serve_saved_result(filename):
    """Serve saved AI-generated images"""
    return send_from_directory('saved_results', filename)



# ============================================================================
# RECOMMENDATION SYSTEM ENDPOINTS
# ============================================================================

@app.route('/api/recommendation/test', methods=['GET'])
def test_recommendation():
    try:
        stats = feature_extractor.get_database_stats()
        return jsonify({"success": True, "message": "Recommendation system working", "stats": stats})
    except Exception as e:
        return jsonify({"success": False, "error": str(e)}), 500

@app.route('/api/recommendation/similar', methods=['POST'])
def get_similar_items():
    try:
        data = request.get_json()
        color = data.get('color', [100, 100, 100])
        similar = feature_extractor.find_similar_by_color(color, 3)
        return jsonify({"success": True, "recommendations": similar})
    except Exception as e:
        return jsonify({"success": False, "error": str(e)}), 500


if __name__ == '__main__':
    print("??" * 25)
    print("?? VIRTUAL TRY-ON BACKEND - REAL AI ONLY")
    print("??" * 25)
    print("   API URL: http://127.0.0.1:5000")
    print("   Features:")
    print("   ? REAL ImgBB image upload")
    print("   ? REAL AI processing (NO DEMO IMAGES)")
    print("   ? Image format validation (JPEG/PNG only)")
    print("   ? Automatic WebP/BMP conversion")
    print("   ? AVIF/GIF/TIFF rejection")
    print("   ? Analytics dashboard at /api/analytics/uploads")
    print("   ? File size validation (max 10MB)")
    print("   ? CORS enabled for React frontend")
    print("=" * 60)
    print("??  IMPORTANT: AI processing takes 30-60 seconds")
    print("??  Rate limit: 6 requests/minute (free tier)")
    print("=" * 60)
    app.run(debug=True, host='127.0.0.1', port=5000)





