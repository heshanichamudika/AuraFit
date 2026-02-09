def convert_to_jpeg_if_needed(image_url):
    """Download image and convert to JPEG if needed"""
    try:
        print(f"🔍 Processing image: {image_url[:80]}...")
        
        # Download image
        import requests
        from PIL import Image
        from io import BytesIO
        
        response = requests.get(image_url, timeout=15)
        
        # Try to open image
        try:
            img = Image.open(BytesIO(response.content))
            img.verify()  # Verify it's valid
            img = Image.open(BytesIO(response.content))  # Re-open
        except:
            print(f"❌ Cannot process image - may be AVIF format")
            print(f"   Trying direct download without conversion...")
            return response.content  # Return raw bytes as fallback
        
        # Convert to RGB if needed
        if img.mode != 'RGB':
            print(f"🔄 Converting from {img.mode} to RGB")
            if img.mode == 'RGBA':
                background = Image.new('RGB', img.size, (255, 255, 255))
                background.paste(img, mask=img.split()[-1])
                img = background
            else:
                img = img.convert('RGB')
        
        # Save to JPEG bytes
        img_byte_arr = BytesIO()
        img.save(img_byte_arr, format='JPEG', quality=95)
        img_byte_arr.seek(0)
        
        print(f"✅ Converted to JPEG")
        return img_byte_arr.getvalue()
        
    except Exception as e:
        print(f"❌ Conversion error: {e}")
        # Try to return raw content as fallback
        try:
            return response.content
        except:
            return None
