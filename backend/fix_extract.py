import re

def fix_extract_endpoint():
    with open('app.py', 'r', encoding='utf-8') as f:
        content = f.read()
    
    # Find the extract endpoint
    pattern = r"(@app\.route\('/api/recommendation/extract'.*?def extract_clothing_features\(\):.*?)(?=@app\.route|def |\Z)"
    match = re.search(pattern, content, re.DOTALL)
    
    if not match:
        print("Could not find extract endpoint")
        return
    
    extract_code = match.group(1)
    
    # Check if it has allowed_file issue
    if 'allowed_file(' in extract_code:
        print("Found allowed_file call in extract endpoint")
        
        # Option 1: Remove the allowed_file check entirely (simpler)
        # Replace the problematic section
        new_extract_code = extract_code.replace(
            '''        # Check if allowed file
        if not allowed_file(file.filename):
            return jsonify({
                "success": False, 
                "error": "File type not allowed. Use: PNG, JPG, JPEG"
            }), 400''',
            '''        # Simple file extension check
        allowed_extensions = {'png', 'jpg', 'jpeg'}
        if '.' not in file.filename or file.filename.rsplit('.', 1)[1].lower() not in allowed_extensions:
            return jsonify({
                "success": False, 
                "error": "File type not allowed. Use: PNG, JPG, JPEG"
            }), 400'''
        )
        
        # Replace in main content
        new_content = content.replace(extract_code, new_extract_code)
        
        with open('app.py', 'w', encoding='utf-8') as f:
            f.write(new_content)
        
        print("Fixed extract endpoint by replacing allowed_file with simple check")
    else:
        print("No allowed_file issue found in extract endpoint")

if __name__ == "__main__":
    fix_extract_endpoint()
