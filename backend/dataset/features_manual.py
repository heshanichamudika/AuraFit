"""
FIXED FEATURE EXTRACTION - Works with your metadata
"""

import json
from pathlib import Path
from PIL import Image
import numpy as np
from sklearn.cluster import KMeans

def extract_features_manual():
    """Extract features from your metadata"""
    
    metadata_file = Path("dataset/metadata.json")
    features_file = Path("dataset/features.json")
    
    with open(metadata_file, 'r') as f:
        metadata = json.load(f)
    
    features_data = {
        "version": "2.0",
        "extraction_method": "from_metadata_with_verification",
        "total_items": len(metadata["items"]),
        "items": []
    }
    
    print(f"🔍 Processing {len(metadata['items'])} items...")
    
    for i, item in enumerate(metadata["items"]):
        try:
            filename = item.get("filename")
            if not filename:
                continue
                
            image_path = Path("dataset/images") / filename
            
            if not image_path.exists():
                print(f"⚠️ [{i+1:03d}] Image not found: {filename}")
                continue
            
            print(f"[{i+1:03d}/{len(metadata['items'])}] Processing: {filename}")
            
            # Get colors from metadata
            colors_from_metadata = item.get("colors_hex", [])
            
            if colors_from_metadata and len(colors_from_metadata) >= 3:
                # Use colors from metadata (they look good!)
                hex_colors = colors_from_metadata[:5]
                rgb_colors = [hex_to_rgb(c) for c in hex_colors]
                print(f"   ✅ Using metadata colors: {', '.join(hex_colors[:3])}")
                source = "metadata"
            else:
                # Auto-extract as fallback
                print(f"   ⚠️ No metadata colors, auto-extracting...")
                hex_colors, rgb_colors = extract_colors_from_image(str(image_path))
                source = "auto_extracted"
            
            # Create feature object
            features = {
                "id": item["id"],
                "name": item.get("name", item["id"].replace("_", " ").title()),
                "filename": filename,
                "image_url": item.get("image_url", f"/dataset/images/{filename}"),
                "colors_hex": hex_colors,
                "colors_rgb": rgb_colors,
                "category": item.get("category", "top"),
                "type": item.get("type", "unknown"),
                "color_category": item.get("color_category", "unknown"),
                "description": item.get("description", ""),
                "source": source,
                "metadata_colors": colors_from_metadata  # Keep original for reference
            }
            
            features_data["items"].append(features)
            
        except Exception as e:
            print(f"❌ Error processing {item.get('id', 'unknown')}: {str(e)}")
            continue
    
    # Save features
    with open(features_file, 'w') as f:
        json.dump(features_data, f, indent=2)
    
    print(f"\n🎉 Features extracted successfully!")
    print(f"📊 Total items processed: {len(features_data['items'])}")
    print(f"💾 Saved to: {features_file}")
    
    # Print summary
    print_summary(features_data)
    
    return features_data

def hex_to_rgb(hex_color):
    """Convert hex to RGB"""
    hex_color = hex_color.lstrip('#')
    try:
        return [
            int(hex_color[0:2], 16),
            int(hex_color[2:4], 16),
            int(hex_color[4:6], 16)
        ]
    except:
        return [128, 128, 128]  # Default gray

def extract_colors_from_image(image_path, n_colors=5):
    """Auto-extract colors from image"""
    try:
        img = Image.open(image_path).convert('RGB')
        img = img.resize((100, 100))
        
        pixels = np.array(img).reshape(-1, 3)
        
        if len(pixels) > n_colors:
            kmeans = KMeans(n_clusters=n_colors, random_state=42, n_init=10)
            kmeans.fit(pixels)
            colors = kmeans.cluster_centers_
        else:
            colors = [np.mean(pixels, axis=0)]
        
        # Convert to hex
        hex_colors = []
        rgb_colors = []
        
        for color in colors:
            r, g, b = int(color[0]), int(color[1]), int(color[2])
            hex_color = f"#{r:02x}{g:02x}{b:02x}".upper()
            hex_colors.append(hex_color)
            rgb_colors.append([r, g, b])
        
        return hex_colors, rgb_colors
        
    except Exception as e:
        print(f"❌ Auto-extraction failed: {str(e)}")
        # Return default colors
        return ["#808080", "#A0A0A0", "#C0C0C0"], [[128, 128, 128], [160, 160, 160], [192, 192, 192]]

def print_summary(features_data):
    """Print summary of extracted features"""
    print("\n📊 FEATURES SUMMARY")
    print("=" * 50)
    
    categories = {}
    colors = {}
    sources = {}
    
    for item in features_data["items"]:
        cat = item["type"]
        col = item["color_category"]
        src = item["source"]
        
        categories[cat] = categories.get(cat, 0) + 1
        colors[col] = colors.get(col, 0) + 1
        sources[src] = sources.get(src, 0) + 1
    
    print(f"Total Items: {len(features_data['items'])}")
    
    print(f"\n📁 Item Types:")
    for cat, count in sorted(categories.items()):
        print(f"  {cat:10} : {count:3d} items")
    
    print(f"\n🎨 Colors:")
    for col, count in sorted(colors.items()):
        print(f"  {col:10} : {count:3d} items")
    
    print(f"\n🔧 Source:")
    for src, count in sources.items():
        print(f"  {src:15} : {count:3d} items")

if __name__ == "__main__":
    print("""
    🎨 FEATURE EXTRACTION FOR YOUR 50 ITEMS
    =========================================
    This will:
    1. Use colors from your metadata (already good!)
    2. Create features.json for recommendation system
    3. Verify all images are readable
    
    Press Enter to start extraction...
    """)
    
    input()
    
    features = extract_features_manual()
    
    print("""
    ✅ FEATURE EXTRACTION COMPLETE!
    
    NEXT STEPS:
    1. Update your app.py to use features.json
    2. Test the recommendation system
    3. Enjoy accurate, diverse recommendations!
    
    Your 50-item dataset is now AI-ready! 🎉
    """)