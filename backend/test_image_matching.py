"""
QUICK TEST: See which images are similar to your uploaded image
"""

from recommendation.image_matcher import SimpleImageMatcher
import sys
import os

def test_with_your_image():
    """Test image matching with YOUR actual images"""
    
    matcher = SimpleImageMatcher()
    
    # Check what's in your dataset
    print(f"📁 You have {len(matcher.image_files)} images in dataset/images/")
    print("First 20 files:")
    for i, f in enumerate(matcher.image_files[:20]):
        print(f"  {i+1:2d}. {f.name}")
    
    # Test with an uploaded image
    test_images = [
        "uploads/test_shirt.jpg",
        "uploads/test_tshirt.jpg",
        "dataset/images/tshirt_white_01.jpg",  # Use one of your own images
    ]
    
    for test_img in test_images:
        if os.path.exists(test_img):
            print(f"\n🎯 TESTING: {test_img}")
            print("=" * 60)
            
            similar = matcher.find_similar_images(test_img, top_k=6)
            
            if similar:
                print(f"Top {len(similar)} similar images:")
                for i, item in enumerate(similar, 1):
                    print(f"{i:2d}. {item['name']:25} - {item['similarity']:5.1f}% - {item['filename']}")
            else:
                print("No similar images found!")
        else:
            print(f"\n⚠️  Test image not found: {test_img}")
    
    # Show some sample signatures
    print("\n📊 SAMPLE IMAGE SIGNATURES:")
    print("=" * 60)
    
    sample_files = matcher.image_files[:3]
    for file in sample_files:
        sig = matcher.get_image_signature(file)
        if sig:
            print(f"\n{file.name}:")
            print(f"  Average RGB: ({sig['avg_r']:.1f}, {sig['avg_g']:.1f}, {sig['avg_b']:.1f})")
            print(f"  Brightness:  {sig['brightness']:.1f}")
            print(f"  Contrast:    {sig['contrast']:.1f}")

if __name__ == "__main__":
    print("🔍 IMAGE SIMILARITY TESTER")
    print("=" * 60)
    
    try:
        test_with_your_image()
    except Exception as e:
        print(f"❌ Error: {e}")
        import traceback
        traceback.print_exc()