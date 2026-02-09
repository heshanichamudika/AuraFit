"""
Simple Color-Based Recommendation System
First step: Extract dominant colors from clothing images
"""
import os
import json
import numpy as np
from PIL import Image
from collections import Counter
from datetime import datetime
import uuid

class ColorFeatureExtractor:
    def __init__(self):
        self.db_path = "clothing_db.json"
        self.database = self.load_database()
    
    def load_database(self):
        """Load existing database or create new"""
        if os.path.exists(self.db_path):
            try:
                with open(self.db_path, "r") as f:
                    return json.load(f)
            except:
                pass
        
        # Create new database structure
        return {
            "items": {},
            "metadata": {
                "total_items": 0,
                "last_updated": None,
                "version": "1.0"
            }
        }
    
    def save_database(self):
        """Save database to file"""
        with open(self.db_path, "w") as f:
            json.dump(self.database, f, indent=2)
    
    def color_name_to_rgb(self, color_name):
        """Convert color name to approximate RGB values"""
        color_map = {
            "white": [255, 255, 255],
            "black": [0, 0, 0],
            "red": [255, 0, 0],
            "green": [0, 255, 0],
            "blue": [0, 0, 255],
            "yellow": [255, 255, 0],
            "purple": [128, 0, 128],
            "orange": [255, 165, 0],
            "pink": [255, 192, 203],
            "brown": [165, 42, 42],
            "gray": [128, 128, 128],
            "grey": [128, 128, 128],
            "light gray": [211, 211, 211],
            "dark gray": [169, 169, 169],
            "light blue": [173, 216, 230],
            "dark blue": [0, 0, 139],
            "light green": [144, 238, 144],
            "dark green": [0, 100, 0],
            "cream": [255, 253, 208],
            "beige": [245, 245, 220],
            "navy": [0, 0, 128],
            "teal": [0, 128, 128],
            "maroon": [128, 0, 0],
            "olive": [128, 128, 0]
        }
        
        # Convert to lowercase and check
        color_lower = color_name.lower()
        if color_lower in color_map:
            return color_map[color_lower]
        
        # Default to white if color not found
        return [255, 255, 255]
    
    def get_dominant_color(self, image_path):
        """
        Extract dominant color from image
        Simple RGB analysis
        """
        try:
            # Open image
            img = Image.open(image_path)
            
            # Resize for faster processing
            img = img.resize((50, 50))
            
            # Convert to RGB if needed
            if img.mode != 'RGB':
                img = img.convert('RGB')
            
            # Get pixel data
            pixels = list(img.getdata())
            
            # Simple color quantization
            quantized = []
            for r, g, b in pixels:
                # Quantize to reduce colors
                r_q = (r // 32) * 32
                g_q = (g // 32) * 32
                b_q = (b // 32) * 32
                quantized.append((r_q, g_q, b_q))
            
            # Find most common color
            color_counts = Counter(quantized)
            dominant_color = color_counts.most_common(1)[0][0]
            
            return list(dominant_color)
            
        except Exception as e:
            print(f"Error extracting color: {e}")
            return [128, 128, 128]  # Gray as fallback
    
    def color_to_category(self, rgb):
        """Convert RGB to color category"""
        r, g, b = rgb
        
        # Calculate brightness
        brightness = (r + g + b) / 3
        
        if brightness < 85:
            return "dark"
        elif brightness > 170:
            return "light"
        elif r > g and r > b and r > 150:
            return "red_tones"
        elif g > r and g > b and g > 150:
            return "green_tones"
        elif b > r and b > g and b > 150:
            return "blue_tones"
        elif abs(r - g) < 30 and abs(g - b) < 30:
            return "neutral"
        else:
            return "mixed"
    
    def extract_features(self, image_path, item_type="top"):
        """
        Extract features from clothing image
        Returns: features dictionary
        """
        # Generate unique ID
        item_id = str(uuid.uuid4())[:8]
        
        # Get dominant color
        dominant_color = self.get_dominant_color(image_path)
        color_category = self.color_to_category(dominant_color)
        
        # Create features object
        features = {
            "item_id": item_id,
            "item_type": item_type,
            "dominant_color": dominant_color,
            "color_category": color_category,
            "brightness": sum(dominant_color) / 3,
            "timestamp": datetime.now().isoformat(),
            "image_path": os.path.basename(image_path),
            "name": f"{color_category.replace('_', ' ').title()} {item_type.title()}"
        }
        
        # Save to database
        self.database["items"][item_id] = features
        self.database["metadata"]["total_items"] = len(self.database["items"])
        self.database["metadata"]["last_updated"] = datetime.now().isoformat()
        
        # Save database
        self.save_database()
        
        print(f"✅ Extracted features for {item_id}: {color_category} {item_type}")
        return features
    
    def find_similar_by_color(self, target_color, n_results=3):
        """
        Find items with similar colors
        Uses Euclidean distance in RGB space
        """
        if not self.database["items"]:
            return []
        
        # Convert color names to RGB if needed
        if isinstance(target_color, list):
            # Check if it's color names or RGB values
            if len(target_color) > 0 and isinstance(target_color[0], str):
                # It's color names, convert first color to RGB
                target_rgb = self.color_name_to_rgb(target_color[0])
            else:
                # It's already RGB values
                target_rgb = target_color
        elif isinstance(target_color, str):
            # Single color name
            target_rgb = self.color_name_to_rgb(target_color)
        else:
            # Assume it's already RGB
            target_rgb = target_color
        
        # Unpack RGB values
        target_r, target_g, target_b = target_rgb
        
        similarities = []
        
        for item_id, features in self.database["items"].items():
            if "dominant_color" not in features:
                continue
            
            item_r, item_g, item_b = features["dominant_color"]
            
            # Calculate color distance
            distance = np.sqrt(
                (target_r - item_r) ** 2 +
                (target_g - item_g) ** 2 +
                (target_b - item_b) ** 2
            )
            
            # Convert to similarity score (0-100)
            # Max possible distance in RGB: ~441
            similarity = max(0, 100 - (distance / 441 * 100))
            
            similarities.append({
                "item_id": item_id,
                "similarity_score": round(similarity, 1),
                "features": features,
                "distance": round(distance, 1)
            })
        
        # Sort by similarity (highest first)
        similarities.sort(key=lambda x: x["similarity_score"], reverse=True)
        
        return similarities[:n_results]
    
    def get_database_stats(self):
        """Get statistics about the database"""
        stats = {
            "total_items": self.database["metadata"]["total_items"],
            "last_updated": self.database["metadata"]["last_updated"],
            "by_category": {},
            "by_color": {}
        }
        
        # Count by type and color
        for item_id, features in self.database["items"].items():
            item_type = features.get("item_type", "unknown")
            color_cat = features.get("color_category", "unknown")
            
            stats["by_category"][item_type] = stats["by_category"].get(item_type, 0) + 1
            stats["by_color"][color_cat] = stats["by_color"].get(color_cat, 0) + 1
        
        return stats

# Create global instance
feature_extractor = ColorFeatureExtractor()

if __name__ == "__main__":
    # Test the feature extractor
    print("🧪 Testing ColorFeatureExtractor...")
    
    # Create test instance
    extractor = ColorFeatureExtractor()
    
    # Show stats
    stats = extractor.get_database_stats()
    print(f"Items in database: {stats['total_items']}")
    print(f"By category: {stats['by_category']}")
    print(f"By color: {stats['by_color']}")
    
    # Test color similarity
    test_color = [100, 150, 200]  # Blue-ish color
    similar = extractor.find_similar_by_color(test_color, 2)
    print(f"\nSimilar to {test_color}:")
    for item in similar:
        print(f"  - {item['item_id']}: {item['similarity_score']}%")