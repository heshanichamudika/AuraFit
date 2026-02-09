import re

def add_extract_endpoint():
    with open('app.py', 'r') as f:
        content = f.read()
    
    # Check if extract endpoint already exists
    if 'extract_clothing_features' in content:
        print("✅ Extract endpoint already exists")
        return
    
    # Find where to add (after test_recommendation)
    test_pattern = r"(@app\.route\(['\"]/api/recommendation/test['\"].*?def test_recommendation\(\):.*?\n\n)"
    
    # Extract endpoint code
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
        print(f"❌ Error in feature extraction: {e}")
        import traceback
        traceback.print_exc()
        return jsonify({"success": False, "error": str(e)}), 500
'''
    
    # Insert after test endpoint
    match = re.search(test_pattern, content, re.DOTALL)
    if match:
        test_endpoint = match.group(1)
        # Find the end of test_recommendation function
        lines = content.split('\n')
        test_func_start = content.find(test_endpoint)
        test_func_end = content.find('\n\n', test_func_start + len(test_endpoint))
        
        if test_func_end == -1:
            test_func_end = len(content)
        
        new_content = content[:test_func_end] + '\n' + extract_code + content[test_func_end:]
        
        with open('app.py', 'w') as f:
            f.write(new_content)
        
        print("✅ Added extract endpoint")
    else:
        print("❌ Could not find test endpoint to add after")

if __name__ == "__main__":
    add_extract_endpoint()
