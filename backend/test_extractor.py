# Quick test of the feature extractor
import sys
sys.path.append('.')
from recommendation.feature_extractor import ColorFeatureExtractor

print("=== FEATURE EXTRACTOR TEST ===")
extractor = ColorFeatureExtractor()

# Test color similarity
test_color = [224, 224, 224]
print(f"Test color: {test_color}")

try:
    similar = extractor.find_similar_by_color(test_color, limit=3)
    print(f"✅ Found {len(similar)} similar items")
    for item in similar:
        print(f"  - {item.get('name', 'Unnamed')}: {item.get('similarity', 0)}%")
except Exception as e:
    print(f"❌ Error: {e}")
