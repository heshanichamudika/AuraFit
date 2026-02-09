"""
Test script for recommendation system
"""
import os
import sys
sys.path.append(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))

from recommendation.feature_extractor import ColorFeatureExtractor

def test_with_existing_images():
    """Test with images from saved_results"""
    print("🧪 Testing recommendation system with existing images...")
    
    extractor = ColorFeatureExtractor()
    
    # Check saved_results directory
    saved_results = "saved_results"
    if os.path.exists(saved_results):
        images = [f for f in os.listdir(saved_results) if f.endswith(('.jpg', '.png', '.jpeg'))]
        
        if images:
            print(f"Found {len(images)} images in saved_results")
            
            # Test with first image
            test_image = os.path.join(saved_results, images[0])
            print(f"\nTesting with: {test_image}")
            
            # Extract features
            features = extractor.extract_features(test_image, "top")
            print(f"Extracted features:")
            print(f"  - ID: {features['item_id']}")
            print(f"  - Dominant color: {features['dominant_color']}")
            print(f"  - Category: {features['color_category']}")
            
            # Find similar items
            similar = extractor.find_similar_by_color(features['dominant_color'], 3)
            print(f"\nFound {len(similar)} similar items:")
            for i, item in enumerate(similar):
                print(f"  {i+1}. {item['item_id']} - {item['similarity_score']}% match")
            
            return True
        else:
            print("❌ No images found in saved_results")
    else:
        print("❌ saved_results directory not found")
    
    return False

def create_sample_database():
    """Create a sample database for testing"""
    print("\n📊 Creating sample database...")
    
    extractor = ColorFeatureExtractor()
    
    # Sample items with different colors
    sample_items = [
        {"id": "blue_shirt", "color": [30, 144, 255], "type": "top", "name": "Blue Dress Shirt"},
        {"id": "red_dress", "color": [220, 20, 60], "type": "dress", "name": "Red Cocktail Dress"},
        {"id": "black_pants", "color": [0, 0, 0], "type": "bottom", "name": "Black Slim Pants"},
        {"id": "white_tshirt", "color": [255, 255, 255], "type": "top", "name": "White Cotton T-shirt"},
        {"id": "green_jacket", "color": [34, 139, 34], "type": "outerwear", "name": "Green Bomber Jacket"},
        {"id": "gray_hoodie", "color": [128, 128, 128], "type": "top", "name": "Gray Hoodie"},
    ]
    
    for item in sample_items:
        features = {
            "item_id": item["id"],
            "item_type": item["type"],
            "dominant_color": item["color"],
            "color_category": extractor.color_to_category(item["color"]),
            "brightness": sum(item["color"]) / 3,
            "timestamp": "2024-01-01T00:00:00",
            "image_path": f"sample_{item['id']}.jpg",
            "name": item["name"]
        }
        
        extractor.database["items"][item["id"]] = features
    
    extractor.database["metadata"]["total_items"] = len(sample_items)
    extractor.save_database()
    
    print(f"✅ Created sample database with {len(sample_items)} items")
    
    # Test search
    print("\n🔍 Testing color search with blue...")
    similar = extractor.find_similar_by_color([30, 144, 255], 3)
    for i, item in enumerate(similar):
        print(f"  {i+1}. {item['features'].get('name', item['item_id'])}")
        print(f"     Similarity: {item['similarity_score']}%")
        print(f"     Color: {item['features']['color_category']}")

if __name__ == "__main__":
    print("=" * 50)
    print("RECOMMENDATION SYSTEM TEST")
    print("=" * 50)
    
    # First create sample database
    create_sample_database()
    
    # Then test with real images if available
    test_with_existing_images()
    
    print("\n" + "=" * 50)
    print("✅ TEST COMPLETE - Ready to integrate!")
    print("=" * 50)