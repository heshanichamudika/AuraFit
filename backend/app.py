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
import math
import numpy as np
from werkzeug.datastructures import FileStorage
from werkzeug.utils import secure_filename
from collections import Counter
import datetime
import colorsys
from pathlib import Path
import sys
import random

# ==================== CONFIGURATION ====================
IMGBB_API_KEY = 'bf5d743d30841ec45e016d83abdac50f'
REPLICATE_API_TOKEN = 'r8_CAswVoFES9xuEQhNiMX0SRjtuqA0wpC3PVZtr'
REPLICATE_MODEL = 'cuuupid/idm-vton:0513734a452173b8173e907e3a59d19a36266e55b48528559432bd21c7d7e985'
SAVED_IMAGES_DIR = 'saved_results'
saved_images = {}
clothing_items = []  # Global variable for clothing dataset

# ==================== SIMPLE HELPER FUNCTIONS ====================

def hex_to_rgb(hex_color):
    """Convert hex color to RGB"""
    hex_color = hex_color.lstrip('#')
    return [
        int(hex_color[0:2], 16),
        int(hex_color[2:4], 16),
        int(hex_color[4:6], 16)
    ]

def rgb_to_hsv(rgb):
    """Convert RGB to HSV"""
    r, g, b = rgb[0]/255.0, rgb[1]/255.0, rgb[2]/255.0
    h, s, v = colorsys.rgb_to_hsv(r, g, b)
    return [h * 360, s, v]  # Hue in degrees 0-360

def load_clothing_dataset():
    """ENHANCED: Load dataset with gender and type detection"""
    global clothing_items
    try:
        print("=" * 60)
        print("📁 ENHANCED DATASET LOADING - WITH GENDER DETECTION")
        print("=" * 60)
        
        # Use ABSOLUTE PATH to your dataset
        dataset_path = Path(r"C:\Users\Rashmi Ekanayaka\Desktop\VirtualTryOnProject\backend\dataset\images")
        
        print(f"🔍 Looking for dataset at: {dataset_path}")
        print(f"✅ Path exists: {dataset_path.exists()}")
        
        if not dataset_path.exists():
            print("❌ Dataset folder not found at primary location!")
            
            # Try alternative paths
            alternative_paths = [
                Path("backend/dataset/images"),
                Path("dataset/images"),
                Path("images"),
                Path(".")  # Current directory
            ]
            
            found = False
            for alt_path in alternative_paths:
                if alt_path.exists():
                    dataset_path = alt_path
                    print(f"✅ Found dataset at alternative location: {alt_path}")
                    found = True
                    break
            
            if not found:
                print("❌ Dataset not found in any location!")
                print("⚠️ Creating enhanced fallback dataset...")
                
                # Create enhanced fallback dataset
                clothing_items = [
                    {
                        'id': 'fallback_001',
                        'name': "Men's White T-Shirt",
                        'image_url': 'http://localhost:5000/dataset/images/tshirt_white.jpg',
                        'filename': 'mens_tshirt_white.jpg',
                        'category': 'tshirt',
                        'gender': 'men',
                        'color_category': 'white',
                        'colors_hex': ['#FFFFFF'],
                        'similarity': 85.0,
                        'description': 'White cotton t-shirt for men'
                    },
                    {
                        'id': 'fallback_002',
                        'name': "Women's Pink Blouse",
                        'image_url': 'http://localhost:5000/dataset/images/blouse_pink.jpg',
                        'filename': 'womens_blouse_pink.jpg',
                        'category': 'blouse',
                        'gender': 'women',
                        'color_category': 'pink',
                        'colors_hex': ['#FFC0CB'],
                        'similarity': 80.0,
                        'description': 'Pink silk blouse for women'
                    },
                    {
                        'id': 'fallback_003',
                        'name': "Unisex Blue Shirt",
                        'image_url': 'http://localhost:5000/dataset/images/shirt_blue.jpg',
                        'filename': 'unisex_shirt_blue.jpg',
                        'category': 'shirt',
                        'gender': 'unisex',
                        'color_category': 'blue',
                        'colors_hex': ['#0000FF'],
                        'similarity': 75.0,
                        'description': 'Blue dress shirt for all'
                    },
                    {
                        'id': 'fallback_004',
                        'name': "Men's Black Polo",
                        'image_url': 'http://localhost:5000/dataset/images/polo_black.jpg',
                        'filename': 'mens_polo_black.jpg',
                        'category': 'polo',
                        'gender': 'men',
                        'color_category': 'black',
                        'colors_hex': ['#000000'],
                        'similarity': 70.0,
                        'description': 'Black polo shirt for men'
                    }
                ]
                print(f"⚠️ Created enhanced fallback dataset with {len(clothing_items)} items")
                return True
        
        # Clear existing items
        clothing_items = []
        
        # Get all image files
        image_extensions = {'.jpg', '.jpeg', '.png', '.webp'}
        image_files = []
        
        for ext in image_extensions:
            ext_files = list(dataset_path.glob(f"*{ext}"))
            image_files.extend(ext_files)
            print(f"📊 Found {len(ext_files)} {ext} files")
        
        print(f"📁 Total images found: {len(image_files)}")
        
        if len(image_files) == 0:
            print("⚠️ No images found in dataset folder!")
            return False
        
        # Create enhanced dataset items
        for i, image_path in enumerate(image_files[:100]):  # Max 100 items
            try:
                filename = image_path.name
                filename_lower = filename.lower()
                print(f"  Processing: {filename}")
                
                # ==================== GENDER DETECTION ====================
                gender = "unisex"  # Default
                
                # Keywords for women's clothing
                women_keywords = ['womens', 'women', 'ladies', 'female', 'girls', 'girl', 
                                 'blouse', 'top', 'dress', 'skirt', 'lehenga', 'saree']
                
                # Keywords for men's clothing
                men_keywords = ['mens', 'men', 'boys', 'boy', 'male', 'gents', 'gentlemen']
                
                # Detect gender from filename
                for keyword in women_keywords:
                    if keyword in filename_lower:
                        gender = "women"
                        break
                
                if gender == "unisex":  # Only check men if not already women
                    for keyword in men_keywords:
                        if keyword in filename_lower:
                            gender = "men"
                            break
                
                # ==================== CLOTHING TYPE DETECTION ====================
                clothing_type = "clothing"
                
                # Detect specific clothing types
                if "tshirt" in filename_lower or "t-shirt" in filename_lower:
                    clothing_type = "tshirt"
                    if "polo" in filename_lower:
                        clothing_type = "polo"
                elif "shirt" in filename_lower and "tshirt" not in filename_lower:
                    clothing_type = "shirt"
                    if "check" in filename_lower or "checked" in filename_lower:
                        clothing_type = "checked_shirt"
                elif "blouse" in filename_lower:
                    clothing_type = "blouse"
                elif "top" in filename_lower and "tshirt" not in filename_lower:
                    clothing_type = "top"
                elif "jacket" in filename_lower:
                    clothing_type = "jacket"
                elif "sweater" in filename_lower or "sweatshirt" in filename_lower:
                    clothing_type = "sweater"
                elif "hoodie" in filename_lower:
                    clothing_type = "hoodie"
                elif "jeans" in filename_lower or "pants" in filename_lower or "trouser" in filename_lower:
                    clothing_type = "pants"
                elif "dress" in filename_lower:
                    clothing_type = "dress"
                elif "skirt" in filename_lower:
                    clothing_type = "skirt"
                
                # ==================== COLOR DETECTION ====================
                color_category = "unknown"
                
                color_keywords = {
                    'white': ['white', 'whit'],
                    'black': ['black', 'blk', 'blck'],
                    'red': ['red', 'rd'],
                    'blue': ['blue', 'blu', 'bl'],
                    'green': ['green', 'grn', 'gr'],
                    'gray': ['gray', 'grey', 'gry'],
                    'yellow': ['yellow', 'ylw', 'yl'],
                    'pink': ['pink', 'pnk'],
                    'orange': ['orange', 'org', 'orng'],
                    'purple': ['purple', 'prpl', 'purp'],
                    'brown': ['brown', 'brwn', 'brn'],
                    'maroon': ['maroon', 'mroon', 'mrn'],
                    'navy': ['navy', 'nvy'],
                    'beige': ['beige', 'beig'],
                    'cream': ['cream', 'crm'],
                    'khaki': ['khaki', 'khk']
                }
                
                for color, keywords in color_keywords.items():
                    for keyword in keywords:
                        if keyword in filename_lower:
                            color_category = color
                            break
                    if color_category != "unknown":
                        break
                
                # Assign hex color based on category
                color_hex_map = {
                    'white': '#FFFFFF',
                    'black': '#000000',
                    'red': '#FF0000',
                    'blue': '#0000FF',
                    'green': '#00FF00',
                    'gray': '#808080',
                    'yellow': '#FFFF00',
                    'pink': '#FFC0CB',
                    'orange': '#FFA500',
                    'purple': '#800080',
                    'brown': '#A52A2A',
                    'maroon': '#800000',
                    'navy': '#000080',
                    'beige': '#F5F5DC',
                    'cream': '#FFFDD0',
                    'khaki': '#F0E68C'
                }
                
                colors_hex = [color_hex_map.get(color_category, '#808080')]
                
                # ==================== CREATE ITEM ====================
                # Create descriptive name
                display_name = filename.replace('_', ' ').replace('.jpg', '').replace('.jpeg', '').replace('.png', '')
                display_name = ' '.join(word.capitalize() for word in display_name.split())
                
                # Clean up the name (remove gender/category if already included)
                if gender != "unisex":
                    # Check if gender already in filename
                    if not any(g in display_name.lower() for g in [gender, 'mens', 'womens', 'unisex']):
                        display_name = f"{gender.capitalize()}'s {display_name}"
                
                # Create enhanced item
                item = {
                    'id': f'item_{i:03d}',
                    'name': display_name,
                    'image_url': f'http://localhost:5000/dataset/images/{filename}',
                    'filename': filename,
                    'category': clothing_type,
                    'gender': gender,
                    'color_category': color_category,
                    'colors_hex': colors_hex,
                    'similarity': 85.0 - (i % 10),
                    'description': f'A {color_category} {clothing_type} for {gender} from our collection'
                }
                
                clothing_items.append(item)
                print(f"  ✅ Added: {gender}'s {clothing_type} ({color_category})")
                
            except Exception as e:
                print(f"⚠️ Error processing {image_path.name}: {e}")
                continue
        
        print(f"✅ Successfully loaded {len(clothing_items)} items into enhanced dataset")
        
        # Print dataset statistics
        print("\n📊 ENHANCED DATASET STATISTICS:")
        genders = {}
        categories = {}
        colors = {}
        
        for item in clothing_items:
            # Count genders
            genders[item['gender']] = genders.get(item['gender'], 0) + 1
            # Count categories
            categories[item['category']] = categories.get(item['category'], 0) + 1
            # Count colors
            colors[item['color_category']] = colors.get(item['color_category'], 0) + 1
        
        print(f"  👫 Genders: {genders}")
        print(f"  👕 Categories: {categories}")
        print(f"  🎨 Colors: {colors}")
        
        print("=" * 60)
        return True
        
    except Exception as e:
        print(f"❌ Error loading dataset: {str(e)}")
        traceback.print_exc()
        clothing_items = []
        return False

def get_enhanced_recommendations(input_color_hex, input_type=None, input_gender=None, top_k=4):
    """ENHANCED: Get recommendations based on type, gender, AND color"""
    if not clothing_items:
        print("🔄 Dataset empty, trying to load...")
        success = load_clothing_dataset()
        print(f"📊 Dataset load result: {success}")
        print(f"📊 Dataset items: {len(clothing_items)}")
    
    if not clothing_items:
        print("⚠️ Dataset still empty, using fallback")
        return get_fallback_recommendations(top_k)
    
    try:
        print("=" * 70)
        print("🎯 ENHANCED RECOMMENDATION ENGINE")
        print("=" * 70)
        print(f"📥 Input: Color={input_color_hex}, Type={input_type}, Gender={input_gender}")
        
        # Convert input color to HSV
        input_rgb = hex_to_rgb(input_color_hex)
        input_hsv = rgb_to_hsv(input_rgb)
        
        # Calculate similarity for each item
        similarities = []
        
        for item in clothing_items:
            # Initialize similarity score
            total_similarity = 0
            factors = []
            
            # ==================== COLOR SIMILARITY (40%) ====================
            item_color_hex = item['colors_hex'][0]
            item_rgb = hex_to_rgb(item_color_hex)
            item_hsv = rgb_to_hsv(item_rgb)
            
            h_diff = min(abs(input_hsv[0] - item_hsv[0]), 360 - abs(input_hsv[0] - item_hsv[0])) / 180.0
            s_diff = abs(input_hsv[1] - item_hsv[1])
            v_diff = abs(input_hsv[2] - item_hsv[2])
            
            color_similarity = 100 * (1 - (0.7 * h_diff + 0.2 * s_diff + 0.1 * v_diff))
            color_similarity = max(0, min(100, color_similarity))
            total_similarity += color_similarity * 0.4
            factors.append(f"Color: {color_similarity:.1f}%")
            
            # ==================== TYPE SIMILARITY (30%) ====================
            type_similarity = 0
            if input_type and item['category']:
                # Exact match
                if input_type.lower() == item['category'].lower():
                    type_similarity = 100
                # Partial match (e.g., "tshirt" matches "polo")
                elif input_type.lower() in item['category'].lower() or item['category'].lower() in input_type.lower():
                    type_similarity = 80
                # Related types (all tops)
                elif (input_type in ['tshirt', 'polo', 'shirt', 'blouse', 'top'] and 
                      item['category'] in ['tshirt', 'polo', 'shirt', 'blouse', 'top']):
                    type_similarity = 60
                else:
                    type_similarity = 20  # Some points for any clothing
            else:
                type_similarity = 50  # Neutral if no type specified
            
            total_similarity += type_similarity * 0.3
            factors.append(f"Type: {type_similarity:.1f}%")
            
            # ==================== GENDER SIMILARITY (30%) ====================
            gender_similarity = 0
            if input_gender and item['gender']:
                # Exact match
                if input_gender.lower() == item['gender'].lower():
                    gender_similarity = 100
                # Unisex matches everything
                elif item['gender'] == 'unisex':
                    gender_similarity = 80
                # Women can match unisex
                elif input_gender == 'women' and item['gender'] == 'unisex':
                    gender_similarity = 90
                # Men can match unisex
                elif input_gender == 'men' and item['gender'] == 'unisex':
                    gender_similarity = 90
                else:
                    gender_similarity = 10  # Low score for wrong gender
            else:
                gender_similarity = 50  # Neutral if no gender specified
            
            total_similarity += gender_similarity * 0.3
            factors.append(f"Gender: {gender_similarity:.1f}%")
            
            # ==================== FINAL SCORE ====================
            final_score = total_similarity
            
            # Boost popular items slightly
            if 'white' in item['color_category'] or 'black' in item['color_category']:
                final_score = min(100, final_score + 5)
            
            similarities.append({
                'similarity': final_score,
                'item': item,
                'factors': factors,
                'color_match': color_similarity,
                'type_match': type_similarity,
                'gender_match': gender_similarity
            })
        
        # Sort by similarity
        similarities.sort(key=lambda x: x['similarity'], reverse=True)
        
        print(f"\n📊 Top 5 matches:")
        for i, sim in enumerate(similarities[:5]):
            print(f"  {i+1}. {sim['item']['name']} - {sim['similarity']:.1f}%")
            print(f"     Factors: {', '.join(sim['factors'])}")
        
        # Select diverse recommendations
        recommendations = []
        selected_filenames = set()
        
        for sim_data in similarities[:top_k*2]:
            item = sim_data['item']
            
            if item['filename'] in selected_filenames:
                continue
            
            # Ensure valid URL
            if not item['image_url'].startswith('http'):
                item['image_url'] = f'http://localhost:5000/dataset/images/{item["filename"]}'
            
            match_reason = []
            if sim_data['color_match'] > 60:
                match_reason.append("color match")
            if sim_data['type_match'] > 60:
                match_reason.append("type match")
            if sim_data['gender_match'] > 60:
                match_reason.append("gender appropriate")
            
            if not match_reason:
                match_reason = ["recommended for you"]
            
            recommendations.append({
                'id': item['id'],
                'itemId': item['id'],
                'itemName': item['name'],
                'name': item['name'],
                'image_url': item['image_url'],
                'filename': item['filename'],
                'similarity': float(sim_data['similarity']),
                'category': item['category'],
                'gender': item['gender'],
                'color_category': item['color_category'],
                'colors': item['colors_hex'],
                'match_reason': ' & '.join(match_reason).capitalize(),
                'description': item['description'],
                'factors': sim_data['factors']
            })
            
            selected_filenames.add(item['filename'])
            print(f"✅ Added: {item['name']} - {sim_data['similarity']:.1f}%")
            
            if len(recommendations) >= top_k:
                break
        
        # Fill remaining slots if needed
        while len(recommendations) < top_k:
            random_item = random.choice(clothing_items)
            if random_item['filename'] not in selected_filenames:
                recommendations.append({
                    'id': random_item['id'],
                    'itemId': random_item['id'],
                    'itemName': random_item['name'],
                    'name': random_item['name'],
                    'image_url': random_item['image_url'],
                    'filename': random_item['filename'],
                    'similarity': float(random.random() * 40 + 30),
                    'category': random_item['category'],
                    'gender': random_item['gender'],
                    'color_category': random_item['color_category'],
                    'colors': random_item['colors_hex'],
                    'match_reason': 'Featured item',
                    'description': random_item['description'],
                    'factors': ['featured item']
                })
                selected_filenames.add(random_item['filename'])
        
        print(f"\n✅ Generated {len(recommendations)} enhanced recommendations")
        print("=" * 70)
        return recommendations
        
    except Exception as e:
        print(f"❌ Error in enhanced recommendations: {str(e)}")
        traceback.print_exc()
        return get_fallback_recommendations(top_k)

def get_fallback_recommendations(top_k=4):
    """Fallback with FULL URLs and real image check"""
    print("🔄 Using enhanced fallback recommendations")
    
    fallback = []
    fallback_images = [
        "mens_tshirt_white.jpg",
        "womens_blouse_pink.jpg", 
        "unisex_shirt_blue.jpg",
        "mens_polo_black.jpg"
    ]
    
    # Check which images actually exist
    existing_images = []
    dataset_path = Path(r"C:\Users\Rashmi Ekanayaka\Desktop\VirtualTryOnProject\backend\dataset\images")
    
    for filename in fallback_images:
        # Check if image exists in dataset
        image_path = dataset_path / filename
        if image_path.exists():
            existing_images.append(filename)
            print(f"✅ Fallback image exists: {filename}")
        else:
            print(f"❌ Fallback image not found: {filename}")
    
    # Use only existing images
    for i, filename in enumerate(existing_images[:top_k]):
        # Parse filename
        parts = filename.replace('.jpg', '').split('_')
        gender = parts[0] if len(parts) > 0 else 'unisex'
        clothing_type = parts[1] if len(parts) > 1 else 'clothing'
        color = parts[2] if len(parts) > 2 else 'unknown'
        
        fallback.append({
            'id': f'fallback_{i}',
            'itemId': f'fallback_{i}',
            'itemName': f"{gender.capitalize()}'s {color.capitalize()} {clothing_type.capitalize()}",
            'name': f"{gender.capitalize()}'s {color.capitalize()} {clothing_type.capitalize()}",
            'image_url': f'http://localhost:5000/dataset/images/{filename}',
            'filename': filename,
            'similarity': 85.0 - (i * 5),
            'category': clothing_type,
            'gender': gender,
            'color_category': color,
            'colors': ['#FFFFFF', '#FFC0CB', '#0000FF', '#000000'][i] if i < 4 else '#808080',
            'match_reason': 'Popular choice',
            'description': f'A stylish {color} {clothing_type} for {gender}'
        })
    
    # If no images found, create dummy recommendations
    if not fallback:
        for i in range(min(top_k, 4)):
            fallback.append({
                'id': f'dummy_{i}',
                'itemId': f'dummy_{i}',
                'itemName': f'Clothing Item {i+1}',
                'name': f'Clothing Item {i+1}',
                'image_url': f'http://localhost:5000/dataset/images/placeholder.jpg',
                'filename': 'placeholder.jpg',
                'similarity': 75.0,
                'category': 'clothing',
                'gender': 'unisex',
                'color_category': 'unknown',
                'colors': ['#808080'],
                'match_reason': 'Available item',
                'description': 'A stylish clothing item'
            })
    
    print(f"📊 Enhanced fallback recommendations: {len(fallback)} items")
    return fallback

# ==================== ORIGINAL FUNCTIONS (KEEP THESE) ====================

def upload_to_imgbb(file, image_type='person'):
    """Upload image to ImgBB and return URL"""
    try:
        print(f"📤 Upload request for {image_type}")
        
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
        print(f"📤 Uploading to ImgBB (base64 length: {len(encoded_image)} chars)...")
        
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
            print(f"✅ Upload successful! URL: {result['data']['url']}")
            return {
                'url': result['data']['url'],
                'data': result['data']
            }
        else:
            print(f"❌ ImgBB upload failed: {response.text}")
            return None
            
    except Exception as e:
        print(f"❌ Upload error: {e}")
        traceback.print_exc()
        return None

def save_result_from_url(image_url, result_id):
    """Save image from URL to local storage"""
    try:
        print(f"💾 Saving image: {image_url}")
        
        # Download image
        headers = {'User-Agent': 'Mozilla/5.0'}
        response = requests.get(image_url, headers=headers, timeout=30)
        response.raise_for_status()
        
        # Check image size
        if len(response.content) < 1000:
            print(f"⚠️ Warning: Image seems small ({len(response.content)} bytes)")
        
        # Save to file
        file_path = os.path.join(SAVED_IMAGES_DIR, f"{result_id}.jpg")
        with open(file_path, 'wb') as f:
            f.write(response.content)
        
        # Verify save
        if os.path.exists(file_path) and os.path.getsize(file_path) > 0:
            saved_images[result_id] = file_path
            print(f"✅ Image saved: {file_path} ({os.path.getsize(file_path)} bytes)")
            return file_path
        else:
            print(f"❌ Failed to save image: File is empty")
            return None
            
    except Exception as e:
        print(f"❌ Error saving image: {e}")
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
            return False, f"❌ {extension.upper()} format detected. {help_message}"
        
        # Check supported formats
        if extension not in SUPPORTED_EXTENSIONS:
            return False, f"❌ {extension.upper()} format not supported. Please use JPEG or PNG."
        
        # Check file size (max 10MB)
        file.seek(0, 2)  # Seek to end
        file_size = file.tell()
        file.seek(0)  # Reset to beginning
        
        MAX_SIZE = 10 * 1024 * 1024  # 10MB
        if file_size > MAX_SIZE:
            size_mb = file_size / (1024 * 1024)
            return False, f"❌ File too large ({size_mb:.2f}MB). Maximum size is 10MB."
        
        # MIME type validation
        allowed_mimes = {'image/jpeg', 'image/jpg', 'image/png'}
        if hasattr(file, 'mimetype') and file.mimetype:
            if file.mimetype not in allowed_mimes:
                return False, f"❌ Invalid MIME type: {file.mimetype}"
        
        return True, "✅ Valid image file"
        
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
            print(f"🔄 Attempting to convert {extension} to JPEG...")
            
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
            
            print(f"✅ Successfully converted {extension} to JPEG")
            return converted_file, f"Automatically converted {extension.upper()} to JPEG"
        
        return file, "No conversion needed"
        
    except Exception as e:
        print(f"❌ Conversion failed: {e}")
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
        
        print(f"📝 Logged: {filename} - {file_format} - {status}")
    except Exception as e:
        print(f"❌ Logging error: {e}")

# ==================== DATASET IMAGE HANDLING ====================

def upload_dataset_image_to_imgbb(filename):
    """Upload dataset image to ImgBB for VTON processing"""
    try:
        print(f"📤 Uploading dataset image: {filename}")
        
        # Primary path
        primary_path = r"C:\Users\Rashmi Ekanayaka\Desktop\VirtualTryOnProject\backend\dataset\images"
        
        # Check primary path first
        full_path = os.path.join(primary_path, filename)
        
        if not os.path.exists(full_path):
            # Try alternative paths
            alternative_paths = [
                "backend/dataset/images",
                "dataset/images",
                "images",
                "."
            ]
            
            for path in alternative_paths:
                full_path = os.path.join(path, filename)
                if os.path.exists(full_path):
                    break
            else:
                print(f"❌ Dataset image not found: {filename}")
                return None
        
        print(f"✅ Found dataset file: {full_path}")
        
        # Open and upload the image
        with open(full_path, 'rb') as img_file:
            # Check if file is readable
            file_bytes = img_file.read()
            if len(file_bytes) == 0:
                print(f"❌ File is empty: {filename}")
                return None
            
            print(f"📤 Uploading {len(file_bytes)} bytes to ImgBB...")
            
            upload_response = requests.post(
                'https://api.imgbb.com/1/upload',
                params={'key': IMGBB_API_KEY},
                files={'image': file_bytes}
            )
            
            print(f"ImgBB Response Status: {upload_response.status_code}")
            
            if upload_response.status_code == 200:
                imgbb_data = upload_response.json()
                imgbb_url = imgbb_data['data']['url']
                print(f"✅ Uploaded to ImgBB: {imgbb_url}")
                return imgbb_url
            else:
                print(f"❌ ImgBB upload failed: {upload_response.text}")
                return None
                
    except Exception as e:
        print(f"❌ Dataset upload error: {str(e)}")
        traceback.print_exc()
        return None

# ==================== FLASK APP ====================
app = Flask(__name__)
# FIXED CORS: Allow all origins with proper configuration
CORS(app, resources={r"/*": {"origins": "*"}}, supports_credentials=True)

os.environ['REPLICATE_API_TOKEN'] = REPLICATE_API_TOKEN
os.makedirs(SAVED_IMAGES_DIR, exist_ok=True)
os.makedirs('uploads', exist_ok=True)

# ==================== API ROUTES ====================

@app.route('/')
def home():
    return jsonify({
        'message': '🚀 Virtual Try-On API - Final Year Project',
        'status': 'running',
        'dataset_items': len(clothing_items),
        'endpoints': {
            '/api/upload': 'Upload images',
            '/api/virtual-try-on': 'AI try-on',
            '/api/recommendation/similar': 'Get recommendations',
            '/api/dataset/images/<filename>': 'Get dataset image'
        }
    })

@app.route('/api/test', methods=['GET'])
def test():
    """Health check endpoint"""
    return jsonify({
        'message': 'API working...',
        'status': 'ok',
        'timestamp': time.time(),
        'dataset_items': len(clothing_items),
        'dataset_loaded': len(clothing_items) > 0,
        'debug_info': {
            'dataset_path': r'C:\Users\Rashmi Ekanayaka\Desktop\VirtualTryOnProject\backend\dataset\images',
            'exists': os.path.exists(r'C:\Users\Rashmi Ekanayaka\Desktop\VirtualTryOnProject\backend\dataset\images')
        }
    })

@app.route('/api/upload', methods=['POST'])
def upload_image():
    """Upload image with comprehensive validation"""
    try:
        print("=" * 70)
        print("📤 UPLOAD ENDPOINT CALLED")
        
        if 'image' not in request.files:
            return jsonify({
                'error': 'No image file',
                'message': 'Please select an image file to upload',
                'code': 'NO_FILE'
            }), 400
        
        file = request.files['image']
        image_type = request.form.get('type', 'person')
        
        print(f"📤 File received: {file.filename}")
        
        # STEP 1: Validate image format
        is_valid, validation_message = validate_image_file(file)
        if not is_valid:
            print(f"❌ Validation failed: {validation_message}")
            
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
            print(f"❌ Cannot convert: {conversion_message}")
            return jsonify({
                'error': 'Conversion required',
                'message': conversion_message,
                'code': 'MANUAL_CONVERSION_NEEDED'
            }), 400
        
        if converted_file:
            file = converted_file
            print(f"✅ {conversion_message}")
        
        # STEP 3: Upload to ImgBB
        print(f"📤 Uploading to ImgBB...")
        result = upload_to_imgbb(file, image_type)
        
        if result and 'url' in result:
            print(f"✅ Upload successful: {result['url']}")
            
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
            print("❌ ImgBB upload failed")
            return jsonify({
                'error': 'Upload failed',
                'message': 'Could not upload to image hosting service',
                'code': 'UPLOAD_FAILED'
            }), 500
            
    except Exception as e:
        error_msg = str(e)
        print(f"❌ Upload endpoint error: {error_msg}")
        traceback.print_exc()
        
        return jsonify({
            'error': 'Server error',
            'message': error_msg,
            'code': 'SERVER_ERROR'
        }), 500

@app.route('/api/virtual-try-on', methods=['POST'])
def virtual_try_on():
    """MAIN ENDPOINT - REAL AI ONLY (NO DEMO IMAGES) - UPDATED FOR DATASET IMAGES"""
    try:
        print("=" * 70)
        print("🤖 VIRTUAL TRY-ON - REAL AI PROCESSING")
        print("=" * 70)
        
        data = request.json
        
        # Get URLs (support both naming conventions)
        person_url = data.get('person_url') or data.get('personImage')
        clothing_url = data.get('clothing_url') or data.get('clothingImage')
        
        print(f"👤 Person URL: {person_url}")
        print(f"👕 Clothing URL: {clothing_url}")
        
        if not person_url or not clothing_url:
            return jsonify({
                'error': 'Missing URLs',
                'message': 'Both person and clothing URLs are required',
                'code': 'MISSING_URLS'
            }), 400
        
        # ============= CHECK FOR DATASET IMAGE =============
        is_dataset_image = False
        original_filename = None
        
        if 'dataset/images/' in clothing_url:
            print("📁 DETECTED DATASET IMAGE!")
            is_dataset_image = True
            
            # Extract filename from URL
            original_filename = clothing_url.split('dataset/images/')[-1]
            print(f"📂 Dataset filename: {original_filename}")
            
            # Upload dataset image to ImgBB
            print("⬆️ Uploading dataset image to ImgBB...")
            imgbb_url = upload_dataset_image_to_imgbb(original_filename)
            
            if imgbb_url:
                clothing_url = imgbb_url
                print(f"✅ Dataset image uploaded to: {clothing_url}")
            else:
                print("❌ Failed to upload dataset image to ImgBB")
                return jsonify({
                    'error': 'Dataset image upload failed',
                    'message': 'Could not upload dataset image for processing',
                    'code': 'DATASET_UPLOAD_FAILED'
                }), 500
        
        # ============= CALL REAL AI MODEL =============
        print("\n🤖 Calling Replicate AI Model...")
        print(f"   Model: {REPLICATE_MODEL}")
        print(f"   Person URL: {person_url[:80]}...")
        print(f"   Clothing URL: {clothing_url[:80]}...")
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
            
            print(f"\n✅ AI PROCESSING COMPLETE!")
            print(f"   Result URL: {result_url}")
            
        except Exception as ai_error:
            print(f"❌ AI Processing Error: {ai_error}")
            traceback.print_exc()
            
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
            print("⚠️ Could not save image locally, but URL is available")
        
        return jsonify({
            'result_id': result_id,
            'result_url': result_url,
            'person_url': person_url,
            'clothing_url': clothing_url,
            'message': 'Virtual try-on generated successfully using AI',
            'is_ai_result': True,
            'is_dataset_image': is_dataset_image,
            'dataset_filename': original_filename if is_dataset_image else None,
            'cost': '$0.023',
            'processing_time': '30-60 seconds',
            'success': True
        })
        
    except Exception as e:
        print(f"❌ Virtual try-on endpoint error: {e}")
        traceback.print_exc()
        
        return jsonify({
            'error': 'Server Error',
            'message': str(e),
            'code': 'SERVER_ERROR'
        }), 500

@app.route('/api/quick-test', methods=['GET', 'POST'])
def quick_test():
    """Quick test - DEMO MODE (No AI credits)"""
    try:
        print("🎮 QUICK TEST - DEMO MODE (No AI credits)")
        print("=" * 50)

        # Test images (permanent URLs)
        test_person = "https://i.ibb.co/tMnDR93L/test-person-jpg.jpg"
        test_clothing = "https://i.ibb.co/pj2YbbMs/test-shirt-jpg.jpg"

        print(f"🎮 Demo Test Images:")
        print(f"   Person: {test_person}")
        print(f"   Clothing: {test_clothing}")

        # Use the specific pre-saved AI result (no API call)
        result_file = "64e3c5d1-de11-4e32-b925-b3446674f2f3.jpg"
        result_url = f"http://localhost:5000/saved_results/{result_file}"
        message = "Showing REAL AI-generated virtual try-on result (pre-saved)"
        is_ai_result = True

        # Create a demo result ID
        result_id = str(uuid.uuid4())

        print(f"\n✅ QUICK TEST SUCCESS (DEMO)!")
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
        print(f"❌ Quick Test Error: {e}")
        traceback.print_exc()
        return jsonify({
            'error': 'Demo failed',
            'message': str(e),
            'code': 'DEMO_ERROR'
        }), 500

@app.route('/api/recommendation/similar', methods=['POST'])
def get_similar_items_api():
    """ENHANCED RECOMMENDATION ENDPOINT - WITH TYPE AND GENDER DETECTION"""
    try:
        print("=" * 70)
        print("🎯 ENHANCED RECOMMENDATION ENDPOINT CALLED")
        
        # Load dataset if empty
        if not clothing_items:
            print("🔄 Dataset empty, loading now...")
            success = load_clothing_dataset()
            print(f"📊 Dataset load result: {success}")
            print(f"📊 Dataset items after load: {len(clothing_items)}")
        
        # Check if request has JSON data
        if request.is_json:
            data = request.get_json()
            colors = data.get('colors', [])
            category = data.get('category', 'clothing')
            gender = data.get('gender', None)  # New: gender parameter
            
            print(f"🎨 Received enhanced recommendation request:")
            print(f"   Colors: {colors}")
            print(f"   Category: {category}")
            print(f"   Gender: {gender}")
            print(f"   Dataset ready: {len(clothing_items)} items available")
            
            # Get enhanced recommendations
            input_color = colors[0] if colors else "#808080"
            recommendations = get_enhanced_recommendations(input_color, category, gender, 4)
            
            result = {
                "success": True,
                "count": len(recommendations),
                "method": "enhanced",
                "dataset_size": len(clothing_items),
                "recommendations": recommendations
            }
            
            return jsonify(result)
        
        # Check if request has file upload
        elif 'file' in request.files:
            file = request.files['file']
            
            if file.filename == '':
                return jsonify({"error": "No file selected"}), 400
            
            try:
                # Extract color from uploaded file
                img = Image.open(file)
                img = img.convert('RGB')
                pixels = np.array(img).reshape(-1, 3)
                avg_color = np.mean(pixels, axis=0).astype(int)
                hex_color = f"#{avg_color[0]:02x}{avg_color[1]:02x}{avg_color[2]:02x}"
                
                print(f"🎨 Extracted color from image: {hex_color}")
                
                # Simple filename analysis for type and gender
                filename = file.filename.lower()
                detected_type = "clothing"
                detected_gender = None
                
                # Detect clothing type from filename
                if "tshirt" in filename or "t-shirt" in filename:
                    detected_type = "tshirt"
                    if "polo" in filename:
                        detected_type = "polo"
                elif "shirt" in filename and "tshirt" not in filename:
                    detected_type = "shirt"
                    if "check" in filename or "checked" in filename:
                        detected_type = "checked_shirt"
                elif "blouse" in filename:
                    detected_type = "blouse"
                elif "top" in filename and "tshirt" not in filename:
                    detected_type = "top"
                elif "dress" in filename:
                    detected_type = "dress"
                elif "skirt" in filename:
                    detected_type = "skirt"
                
                # Detect gender from filename
                women_keywords = ['womens', 'women', 'ladies', 'female', 'girls', 'girl', 
                                 'blouse', 'top', 'dress', 'skirt']
                men_keywords = ['mens', 'men', 'boys', 'boy', 'male', 'gents', 'gentlemen']
                
                for keyword in women_keywords:
                    if keyword in filename:
                        detected_gender = "women"
                        break
                
                if not detected_gender:  # Only check men if not already women
                    for keyword in men_keywords:
                        if keyword in filename:
                            detected_gender = "men"
                            break
                
                print(f"🔍 Detected from filename: Type={detected_type}, Gender={detected_gender}")
                
                # Get enhanced recommendations
                recommendations = get_enhanced_recommendations(hex_color, detected_type, detected_gender, 4)
                
                result = {
                    "success": True,
                    "count": len(recommendations),
                    "method": "image_based",
                    "extracted_color": hex_color,
                    "detected_type": detected_type,
                    "detected_gender": detected_gender,
                    "dataset_size": len(clothing_items),
                    "recommendations": recommendations
                }
                
                return jsonify(result)
                
            except Exception as img_error:
                print(f"❌ Image processing error: {img_error}")
                # Fallback to simple recommendations
                recommendations = get_enhanced_recommendations("#808080", "clothing", None, 4)
                return jsonify({
                    "success": True,
                    "count": len(recommendations),
                    "method": "fallback",
                    "dataset_size": len(clothing_items),
                    "recommendations": recommendations
                })
        
        else:
            # No valid data provided, return random recommendations
            recommendations = get_enhanced_recommendations("#808080", "clothing", None, 4)
            return jsonify({
                "success": True,
                "count": len(recommendations),
                "method": "random",
                "dataset_size": len(clothing_items),
                "recommendations": recommendations
            })
            
    except Exception as e:
        print(f"❌ Recommendation error: {str(e)}")
        traceback.print_exc()
        
        recommendations = get_fallback_recommendations(4)
        return jsonify({
            "success": False,
            "error": str(e),
            "recommendations": recommendations,
            "dataset_size": len(clothing_items)
        })

@app.route('/api/recommendation/extract', methods=['POST'])
def extract_clothing_features():
    """Extract colors from clothing image (for frontend)"""
    try:
        print("=" * 70)
        print("🎨 COLOR EXTRACTION ENDPOINT CALLED")
        
        if 'file' not in request.files:
            return jsonify({
                'error': 'No file uploaded',
                'message': 'Please upload a clothing image'
            }), 400
        
        file = request.files['file']
        
        if file.filename == '':
            return jsonify({'error': 'No file selected'}), 400
        
        # Process image
        img = Image.open(file)
        img = img.convert('RGB')
        
        # Get average color (simple method)
        pixels = np.array(img).reshape(-1, 3)
        avg_color = np.mean(pixels, axis=0).astype(int)
        hex_color = f"#{avg_color[0]:02x}{avg_color[1]:02x}{avg_color[2]:02x}"
        
        print(f"✅ Extracted color: {hex_color}")
        
        return jsonify({
            'success': True,
            'colors': [hex_color],
            'primary_color': hex_color,
            'message': 'Color extracted successfully'
        })
            
    except Exception as e:
        print(f"❌ Color extraction error: {str(e)}")
        
        return jsonify({
            'success': True,  # Still return success to not break frontend
            'colors': ['#808080'],
            'primary_color': '#808080',
            'message': 'Using default color'
        })

# ==================== RECOMMENDATION STATS ENDPOINT ====================

@app.route('/api/recommendation/stats', methods=['GET'])
def recommendation_stats():
    """Get recommendation statistics"""
    try:
        print("📊 RECOMMENDATION STATS ENDPOINT CALLED")
        
        # Count categories safely
        tshirt_count = 0
        shirt_count = 0
        polo_count = 0
        blouse_count = 0
        dress_count = 0
        top_count = 0
        
        men_count = 0
        women_count = 0
        unisex_count = 0
        
        for item in clothing_items:
            category = item.get('category', '').lower()
            gender = item.get('gender', 'unisex')
            
            if 'tshirt' in category:
                tshirt_count += 1
            elif 'shirt' in category:
                shirt_count += 1
            elif 'polo' in category:
                polo_count += 1
            elif 'blouse' in category:
                blouse_count += 1
            elif 'dress' in category:
                dress_count += 1
            elif 'top' in category:
                top_count += 1
            
            if gender == 'men':
                men_count += 1
            elif gender == 'women':
                women_count += 1
            elif gender == 'unisex':
                unisex_count += 1
        
        return jsonify({
            'success': True,
            'total_items': len(clothing_items),
            'categories': {
                'tshirt': tshirt_count,
                'shirt': shirt_count,
                'polo': polo_count,
                'blouse': blouse_count,
                'dress': dress_count,
                'top': top_count
            },
            'genders': {
                'men': men_count,
                'women': women_count,
                'unisex': unisex_count
            },
            'status': 'ready',
            'message': f'Enhanced recommendation system ready with {len(clothing_items)} items'
        })
    except Exception as e:
        print(f"❌ Stats error: {str(e)}")
        return jsonify({
            'success': False,
            'error': str(e),
            'total_items': len(clothing_items),
            'message': 'Error fetching stats'
        })

@app.route('/api/dataset/info', methods=['GET'])
def dataset_info():
    """Get dataset information"""
    return jsonify({
        'total_items': len(clothing_items),
        'items': clothing_items[:5],  # First 5 items
        'status': 'loaded' if clothing_items else 'empty',
        'debug': {
            'dataset_path': r'C:\Users\Rashmi Ekanayaka\Desktop\VirtualTryOnProject\backend\dataset\images',
            'exists': os.path.exists(r'C:\Users\Rashmi Ekanayaka\Desktop\VirtualTryOnProject\backend\dataset\images')
        }
    })

@app.route('/api/recommendation/random', methods=['GET'])
def get_random_recommendations_api():
    """Get random recommendations from dataset"""
    try:
        if not clothing_items:
            load_clothing_dataset()
        
        recommendations = []
        if clothing_items:
            selected = random.sample(clothing_items, min(4, len(clothing_items)))
            for i, item in enumerate(selected):
                recommendations.append({
                    'id': item['id'],
                    'itemId': item['id'],
                    'itemName': item['name'],
                    'name': item['name'],
                    'image_url': item['image_url'],
                    'filename': item['filename'],
                    'similarity': float(80 - (i * 10)),
                    'category': item['category'],
                    'gender': item['gender'],
                    'color_category': item['color_category'],
                    'colors': item['colors_hex'],
                    'match_reason': 'Featured item',
                    'description': item['description']
                })
        else:
            recommendations = get_fallback_recommendations(4)
        
        return jsonify({
            "success": True,
            "count": len(recommendations),
            "method": "random",
            "dataset_size": len(clothing_items),
            "recommendations": recommendations
        })
    except Exception as e:
        print(f"❌ Random recommendation error: {str(e)}")
        return jsonify({
            "success": False,
            "error": str(e),
            "recommendations": get_fallback_recommendations(4)
        })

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

# ==================== SERVE IMAGES ====================
@app.route('/saved_results/<filename>')
def serve_saved_result(filename):
    """Serve saved AI-generated images"""
    return send_from_directory('saved_results', filename)

@app.route('/dataset/images/<filename>')
def serve_dataset_image(filename):
    """Serve dataset images with DEBUG INFO"""
    try:
        print(f"🔍 SERVER: Trying to serve image: {filename}")
        
        # Primary path - YOUR ABSOLUTE PATH
        primary_path = r"C:\Users\Rashmi Ekanayaka\Desktop\VirtualTryOnProject\backend\dataset\images"
        
        # Check primary path first
        full_path = os.path.join(primary_path, filename)
        print(f"🔍 Checking primary path: {full_path}")
        print(f"✅ Path exists: {os.path.exists(full_path)}")
        
        if os.path.exists(full_path):
            print(f"✅ Image found at primary location: {full_path}")
            return send_from_directory(primary_path, filename)
        
        # Try alternative paths
        alternative_paths = [
            "backend/dataset/images",
            "dataset/images",
            "images",
            "."  # Current directory
        ]
        
        for path in alternative_paths:
            full_path = os.path.join(path, filename)
            print(f"🔍 Checking alternative: {full_path}")
            if os.path.exists(full_path):
                print(f"✅ Image found at: {path}")
                return send_from_directory(path, filename)
        
        print(f"❌ Image not found anywhere: {filename}")
        return jsonify({
            'error': f'Image {filename} not found',
            'searched_paths': [
                primary_path,
                "backend/dataset/images",
                "dataset/images"
            ]
        }), 404
        
    except Exception as e:
        print(f"❌ Error serving image: {str(e)}")
        return jsonify({'error': str(e)}), 500

@app.route('/uploads/<filename>')
def serve_uploaded_file(filename):
    """Serve uploaded files"""
    return send_from_directory('uploads', filename)

# ==================== STARTUP ====================
def initialize():
    """Initialize on startup"""
    print("=" * 70)
    print("🚀 INITIALIZING VIRTUAL TRY-ON BACKEND WITH ENHANCED RECOMMENDATIONS")
    print("=" * 70)
    
    # Load the dataset
    print("📁 Loading clothing dataset with gender detection...")
    if load_clothing_dataset():
        print(f"✅ Enhanced dataset loaded successfully: {len(clothing_items)} items")
        
        # Show first few items
        if clothing_items:
            print("📊 Sample items loaded:")
            for i, item in enumerate(clothing_items[:5]):
                print(f"   {i+1}. {item['name']} - {item['gender']}'s {item['category']} ({item['color_category']})")
    else:
        print("❌ Dataset failed to load")
        print("⚠️ Using fallback mode for recommendations")
    
    print("=" * 70)

# Run initialization
initialize()

if __name__ == '__main__':
    print("🎯" * 30)
    print("🎯 VIRTUAL TRY-ON BACKEND - ENHANCED VERSION")
    print("🎯" * 30)
    print("   API URL: http://127.0.0.1:5000")
    print("   Frontend URL: http://localhost:4028")
    print("=" * 70)
    print("   ✅ ENHANCED: Gender detection from filenames")
    print("   ✅ ENHANCED: Clothing type detection")
    print("   ✅ ENHANCED: Color + Type + Gender recommendations")
    print("   ✅ NEW: Dataset try-on feature (recommendations → try-on)")
    print("=" * 70)
    print(f"   Dataset: {len(clothing_items)} items ready")
    print("=" * 70)
    print("🤖  IMPORTANT: AI processing takes 30-60 seconds")
    print("🤖  Rate limit: 6 requests/minute (free tier)")
    print("=" * 70)
    
    app.run(debug=True, host='127.0.0.1', port=5000)   