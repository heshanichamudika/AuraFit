import re

def add_extract_endpoint():
    with open('app.py', 'r', encoding='utf-8') as f:
        content = f.read()
    
    # Check if extract endpoint already exists
    if 'extract_clothing_features' in content:
        print("Extract endpoint already exists")
        return
    
    # Find where to add (after test_recommendation)
    # Look for the test endpoint
    test_pos = content.find("@app.route('/api/recommendation/test'")
    
    if test_pos == -1:
        print("Could not find test endpoint")
        return
    
    # Find the end of test_recommendation function
    # Search for next route or end of section
    search_from = test_pos + 1
    next_route = content.find('@app.route', search_from)
    next_section = content.find('# =', search_from)
    
    end_pos = min(next_route, next_section) if next_route != -1 and next_section != -1 else max(next_route, next_section)
    if end_pos == -1:
        end_pos = len(content)
    
    # Extract endpoint code (without emojis)
    extract_code = '''
@app.route('/api/recommendation/extract', methods=['POST'])
def extract_clothing_features():
    """Extract features from clothing image for recommendations"""
    try:
        if 'image' not in request.files:
            return jsonify({"success": False, "error": "No image file"}), 400
        
        file = request.files['image']
        
        if file.filename == '':
            return jsonify({"success": False, "error": "No selected file"}), 400
        
        # Check if allowed file
        if not allowed_file(file.filename):
            return jsonify({
                "success": False, 
                "error": "File type not allowed. Use: PNG, JPG, JPEG"
            }), 400
        
        # Generate temporary filename
        import uuid
        filename = f"temp_clothing_{uuid.uuid4().hex[:8]}.jpg"
        temp_path = os.path.join('uploads', filename)
        
        # Save file
        file.save(temp_path)
        
        # Get item type from request or default
        item_type = request.form.get('item_type', 'top')
        
        # Extract features
        from recommendation.feature_extractor import feature_extractor
        features = feature_extractor.extract_features(temp_path, item_type)
        
        # Clean up temp file
        import os
        if os.path.exists(temp_path):
            os.remove(temp_path)
        
        return jsonify({
            "success": True,
            "message": "Features extracted successfully",
            "features": features,
            "item_id": features['item_id']
        })
        
    except Exception as e:
        print(f"Error in feature extraction: {e}")
        import traceback
        traceback.print_exc()
        return jsonify({"success": False, "error": str(e)}), 500
'''
    
    # Insert after test endpoint
    new_content = content[:end_pos] + '\n' + extract_code + content[end_pos:]
    
    with open('app.py', 'w', encoding='utf-8') as f:
        f.write(new_content)
    
    print("Added extract endpoint")

if __name__ == "__main__":
    add_extract_endpoint()
