"""
SIMPLE IMAGE MATCHER - Compares uploaded image with your dataset images
No complex color math - Just visual similarity
"""

import os
from pathlib import Path
from PIL import Image
import numpy as np
from datetime import datetime

class SimpleImageMatcher:
    def __init__(self, dataset_path="dataset/images"):
        self.dataset_path = Path(dataset_path)
        self.image_files = []
        self.load_dataset_images()
        
    def load_dataset_images(self):
        """Load all images from your dataset folder"""
        if not self.dataset_path.exists():
            print(f"❌ Dataset folder not found: {self.dataset_path}")
            return
        
        # Get all image files
        extensions = ['*.jpg', '*.jpeg', '*.png', '*.webp']
        for ext in extensions:
            self.image_files.extend(self.dataset_path.glob(ext))
        
        print(f"✅ Loaded {len(self.image_files)} images from dataset")
        
        # Print first 10 filenames for debugging
        print("📁 Sample files:")
        for i, file in enumerate(self.image_files[:10]):
            print(f"   {i+1}. {file.name}")
        if len(self.image_files) > 10:
            print(f"   ... and {len(self.image_files)-10} more")
    
    def get_image_signature(self, image_path):
        """
        Create a simple signature for an image
        Returns: [avg_r, avg_g, avg_b, brightness, contrast]
        """
        try:
            img = Image.open(image_path).convert('RGB')
            img = img.resize((50, 50))  # Resize for faster processing
            
            # Convert to numpy array
            pixels = np.array(img)
            
            # Calculate average color
            avg_color = np.mean(pixels, axis=(0, 1))
            
            # Calculate brightness (luminance)
            brightness = np.mean(pixels)
            
            # Simple contrast (standard deviation)
            contrast = np.std(pixels)
            
            return {
                'avg_r': avg_color[0],
                'avg_g': avg_color[1],
                'avg_b': avg_color[2],
                'brightness': brightness,
                'contrast': contrast,
                'filename': Path(image_path).name
            }
        except Exception as e:
            print(f"❌ Error processing {image_path}: {str(e)}")
            return None
    
    def compare_images(self, image1_path, image2_path):
        """Compare two images - returns similarity score (0-100)"""
        sig1 = self.get_image_signature(image1_path)
        sig2 = self.get_image_signature(image2_path)
        
        if not sig1 or not sig2:
            return 0
        
        # Calculate differences
        color_diff = np.sqrt(
            (sig1['avg_r'] - sig2['avg_r'])**2 +
            (sig1['avg_g'] - sig2['avg_g'])**2 +
            (sig1['avg_b'] - sig2['avg_b'])**2
        ) / 441.67  # Max possible difference (255√3)
        
        brightness_diff = abs(sig1['brightness'] - sig2['brightness']) / 255
        contrast_diff = abs(sig1['contrast'] - sig2['contrast']) / 128
        
        # Weighted similarity (color is most important)
        total_diff = (0.6 * color_diff) + (0.3 * brightness_diff) + (0.1 * contrast_diff)
        
        # Convert to similarity percentage
        similarity = 100 * (1 - total_diff)
        
        return max(0, min(100, similarity))
    
    def find_similar_images(self, uploaded_image_path, top_k=4):
        """
        Find the most similar images in your dataset
        Returns: List of (filename, similarity, full_path)
        """
        if not self.image_files:
            print("❌ No images in dataset!")
            return []
        
        print(f"🔍 Comparing with {len(self.image_files)} dataset images...")
        
        similarities = []
        
        for dataset_image in self.image_files:
            similarity = self.compare_images(uploaded_image_path, dataset_image)
            
            # Get item info from filename
            filename = dataset_image.name
            item_type = "unknown"
            color = "unknown"
            
            # Parse filename (e.g., "tshirt_white_01.jpg")
            name_parts = filename.lower().replace('.jpg', '').replace('.jpeg', '').replace('.png', '').split('_')
            
            if len(name_parts) >= 2:
                item_type = name_parts[0]  # First part (tshirt, shirt, etc.)
                color = name_parts[1]      # Second part (white, blue, etc.)
            
            # Create nice name
            nice_name = f"{color.title()} {item_type.title()}"
            if item_type == "tshirt":
                nice_name = f"{color.title()} T-shirt"
            
            similarities.append({
                'filename': filename,
                'full_path': str(dataset_image),
                'similarity': round(similarity, 1),
                'name': nice_name,
                'type': item_type,
                'color': color,
                'image_url': f"/dataset/images/{filename}",
                'match_reason': self.get_match_reason(similarity, filename)
            })
        
        # Sort by similarity (highest first)
        similarities.sort(key=lambda x: x['similarity'], reverse=True)
        
        # Apply diversity: limit 2 per type
        selected = []
        type_count = {}
        
        for item in similarities:
            if len(selected) >= top_k:
                break
            
            item_type = item['type']
            if type_count.get(item_type, 0) < 2:  # Max 2 per type
                selected.append(item)
                type_count[item_type] = type_count.get(item_type, 0) + 1
        
        print(f"✅ Found {len(selected)} similar images")
        return selected[:top_k]
    
    def get_match_reason(self, similarity, filename):
        """Generate match reason"""
        if similarity >= 90:
            return "Very similar appearance"
        elif similarity >= 75:
            return "Similar color and style"
        elif similarity >= 60:
            return "Similar overall look"
        elif similarity >= 40:
            return "Somewhat similar"
        else:
            return "Alternative option"

# Test the matcher
if __name__ == "__main__":
    matcher = SimpleImageMatcher()
    
    # Test with a sample image
    test_image = "test_clothing.jpg"
    if os.path.exists(test_image):
        similar = matcher.find_similar_images(test_image)
        print("\n🎯 SIMILAR IMAGES FOUND:")
        for i, item in enumerate(similar, 1):
            print(f"{i}. {item['name']} ({item['similarity']}%) - {item['filename']}")
    else:
        print(f"⚠️ Test image '{test_image}' not found")
        print("Usage: Upload an image, then call find_similar_images()")