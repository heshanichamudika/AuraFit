"""
AUTOMATIC METADATA GENERATOR
Scans your images folder and creates metadata automatically
"""

import os
import json
import re
from pathlib import Path
from PIL import Image
import colorsys

def scan_images_and_generate_metadata():
    """Scan images folder and generate metadata automatically"""
    
    images_dir = Path("dataset/images")
    metadata_file = Path("dataset/metadata.json")
    
    if not images_dir.exists():
        print("❌ Images folder not found!")
        print(f"Please create: {images_dir}")
        return
    
    # Get all image files
    image_files = list(images_dir.glob("*.jpg")) + list(images_dir.glob("*.jpeg")) + list(images_dir.glob("*.png"))
    
    if not image_files:
        print("❌ No images found in dataset/images/")
        print("Please add your downloaded images there.")
        return
    
    print(f"📁 Found {len(image_files)} images in dataset/images/")
    
    metadata = {
        "version": "1.0",
        "created_by": "Auto Metadata Generator",
        "description": "Clothing dataset for virtual try-on system",
        "total_images": len(image_files),
        "items": []
    }
    
    # Color name to hex mapping
    color_map = {
        "white": ["#FFFFFF", "#F5F5F5", "#F0F0F0"],
        "black": ["#000000", "#333333", "#666666"],
        "red": ["#FF0000", "#B22222", "#DC143C"],
        "blue": ["#0000FF", "#4169E1", "#87CEEB"],
        "green": ["#00FF00", "#32CD32", "#90EE90"],
        "gray": ["#808080", "#A9A9A9", "#C0C0C0"],
        "pink": ["#FFC0CB", "#FF69B4", "#DB7093"],
        "yellow": ["#FFFF00", "#FFD700", "#FFA500"],
        "purple": ["#800080", "#9370DB", "#DDA0DD"],
        "orange": ["#FFA500", "#FF8C00", "#FF4500"],
        "brown": ["#8B4513", "#A0522D", "#D2691E"],
        "navy": ["#000080", "#191970", "#1E90FF"],
        "maroon": ["#800000", "#8B0000", "#B22222"],
        "beige": ["#F5F5DC", "#F5DEB3", "#F0E68C"],
        "khaki": ["#F0E68C", "#BDB76B", "#9ACD32"],
    }
    
    for i, img_path in enumerate(image_files):
        filename = img_path.name
        print(f"🔍 Processing [{i+1}/{len(image_files)}]: {filename}")
        
        # Extract category and color from filename
        item_type = "unknown"
        color_name = "unknown"
        
        # Try to parse from filename
        name_lower = filename.lower()
        
        # Detect item type
        if "tshirt" in name_lower or "t-shirt" in name_lower or "tee" in name_lower:
            item_type = "tshirt"
        elif "shirt" in name_lower:
            item_type = "shirt"
        elif "dress" in name_lower:
            item_type = "dress"
        elif "jacket" in name_lower:
            item_type = "jacket"
        elif "hoodie" in name_lower:
            item_type = "hoodie"
        elif "sweater" in name_lower:
            item_type = "sweater"
        
        # Detect color from filename
        for color in color_map.keys():
            if color in name_lower:
                color_name = color
                break
        
        # If color not found in filename, try to extract from image
        if color_name == "unknown":
            color_name = detect_color_from_image(str(img_path))
        
        # Get color hex values
        colors_hex = color_map.get(color_name, ["#808080", "#A0A0A0", "#C0C0C0"])
        
        # Generate a nice name
        item_name = f"{color_name.title()} {item_type.title()}"
        if item_type == "tshirt":
            item_name = f"{color_name.title()} T-shirt"
        
        # Create item metadata
        item = {
            "id": f"{item_type}_{color_name}_{i+1:03d}",
            "name": item_name,
            "filename": filename,
            "image_url": f"/dataset/images/{filename}",
            "colors_hex": colors_hex,
            "category": "top",
            "type": item_type,
            "color_category": color_name,
            "description": f"{color_name} {item_type}",
            "file_size": os.path.getsize(img_path)
        }
        
        metadata["items"].append(item)
    
    # Save metadata
    with open(metadata_file, 'w') as f:
        json.dump(metadata, f, indent=2)
    
    print(f"\n🎉 Metadata generated successfully!")
    print(f"📄 Saved to: {metadata_file}")
    
    # Print summary
    print_summary(metadata)

def detect_color_from_image(image_path):
    """Try to detect dominant color from image"""
    try:
        img = Image.open(image_path)
        img = img.resize((50, 50))  # Resize for faster processing
        
        # Convert to RGB and get average color
        rgb_img = img.convert('RGB')
        pixels = list(rgb_img.getdata())
        
        # Calculate average color
        avg_r = sum(p[0] for p in pixels) // len(pixels)
        avg_g = sum(p[1] for p in pixels) // len(pixels)
        avg_b = sum(p[2] for p in pixels) // len(pixels)
        
        # Convert to HSV for color detection
        h, s, v = colorsys.rgb_to_hsv(avg_r/255, avg_g/255, avg_b/255)
        h_deg = h * 360
        
        # Determine color category
        if v > 0.8:
            return "white"
        elif v < 0.3:
            return "black"
        elif s < 0.2:
            return "gray"
        elif h_deg < 15 or h_deg > 345:
            return "red"
        elif 75 <= h_deg < 165:
            return "green"
        elif 195 <= h_deg < 255:
            return "blue"
        elif 255 <= h_deg < 285:
            return "purple"
        
        return "unknown"
    except:
        return "unknown"

def print_summary(metadata):
    """Print metadata summary"""
    print("\n📊 METADATA SUMMARY")
    print("=" * 50)
    
    categories = {}
    colors = {}
    
    for item in metadata["items"]:
        cat = item["type"]
        col = item["color_category"]
        
        categories[cat] = categories.get(cat, 0) + 1
        colors[col] = colors.get(col, 0) + 1
    
    print(f"Total Items: {metadata['total_images']}")
    print(f"Categories Found: {len(categories)}")
    print(f"Colors Found: {len(colors)}")
    
    print("\n📁 Item Types:")
    for cat, count in sorted(categories.items()):
        print(f"  {cat:10} : {count:3d} items")
    
    print("\n🎨 Colors:")
    for col, count in sorted(colors.items()):
        print(f"  {col:10} : {count:3d} items")

if __name__ == "__main__":
    print("""
    🎯 AUTOMATIC METADATA GENERATOR
    =================================
    This script will:
    1. Scan your dataset/images/ folder
    2. Detect image types and colors
    3. Generate metadata.json automatically
    
    Make sure you have images in:
    backend/dataset/images/
    
    Press Enter to continue...
    """)
    
    input()
    
    scan_images_and_generate_metadata()
    
    print("""
    ✅ METADATA CREATED!
    
    NEXT STEPS:
    1. Review the generated metadata.json
    2. Edit if needed (add more specific colors/descriptions)
    3. Run feature extraction
    4. Test your recommendation system
    
    Your shirts and t-shirts are now ready for AI recommendations! 🎉
    """)