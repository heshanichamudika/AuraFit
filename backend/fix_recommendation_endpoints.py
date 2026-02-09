import re

def fix_recommendation_endpoints():
    with open('app.py', 'r') as f:
        lines = f.readlines()
    
    # Find the recommendation section
    rec_start = -1
    for i, line in enumerate(lines):
        if "RECOMMENDATION SYSTEM ENDPOINTS" in line:
            rec_start = i
            break
    
    if rec_start == -1:
        print("❌ Could not find recommendation section")
        return
    
    print(f"✅ Found recommendation section at line {rec_start + 1}")
    
    # Find where it ends (before if __name__ == '__main__')
    rec_end = -1
    for i in range(rec_start, len(lines)):
        if "if __name__ == '__main__':" in lines[i]:
            rec_end = i - 1
            break
    
    if rec_end == -1:
        rec_end = len(lines) - 1
    
    print(f"Recommendation section: lines {rec_start + 1} to {rec_end + 1}")
    
    # Replace the entire recommendation section with corrected version
    corrected_section = '''
# ============================================================================
# RECOMMENDATION SYSTEM ENDPOINTS
# ============================================================================

@app.route('/api/recommendation/test', methods=['GET'])
def test_recommendation():
    """Test endpoint for recommendation system"""
    try:
        from recommendation.feature_extractor import feature_extractor
        stats = feature_extractor.get_database_stats()
        return jsonify({
            "success": True,
            "message": "Recommendation system is working!",
            "database_stats": stats
        })
    except Exception as e:
        return jsonify({
            "success": False,
            "error": str(e),
            "message": "Recommendation system not available"
        })

@app.route('/api/recommendation/similar', methods=['POST'])
def get_similar_items():
    """Get similar clothing items based on color"""
    try:
        from recommendation.feature_extractor import feature_extractor
        data = request.get_json()
        
        if not data or 'color' not in data:
            return jsonify({"success": False, "error": "Color array required"}), 400
        
        color = data['color']
        limit = data.get('limit', 3)
        
        # Find similar items
        similar_items = feature_extractor.find_similar_by_color(color, limit)
        
        # Format response
        recommendations = []
        for item in similar_items:
            features = item['features']
            recommendations.append({
                "id": item['item_id'],
                "similarity": item['similarity_score'],
                "type": features.get('item_type', 'unknown'),
                "color_category": features.get('color_category', 'unknown'),
                "name": features.get('name', f"Item {item['item_id']}"),
                "match_reason": f"{item['similarity_score']}% color match"
            })
        
        return jsonify({
            "success": True,
            "count": len(recommendations),
            "recommendations": recommendations
        })
        
    except Exception as e:
        return jsonify({"success": False, "error": str(e)}), 500

@app.route('/api/recommendation/stats', methods=['GET'])
def get_recommendation_stats():
    """Get recommendation system statistics"""
    try:
        from recommendation.feature_extractor import feature_extractor
        stats = feature_extractor.get_database_stats()
        return jsonify({
            "success": True,
            "stats": stats
        })
    except Exception as e:
        return jsonify({"success": False, "error": str(e)}), 500

'''
    
    # Replace the section
    new_lines = lines[:rec_start] + [corrected_section] + lines[rec_end + 1:]
    
    # Remove duplicate /saved_results routes
    final_lines = []
    saved_results_count = 0
    for line in new_lines:
        if '/saved_results/<filename>' in line:
            saved_results_count += 1
            if saved_results_count == 1:
                final_lines.append(line)
            # Skip duplicates
        else:
            final_lines.append(line)
    
    # Write the fixed file
    with open('app.py', 'w') as f:
        f.writelines(final_lines)
    
    print("✅ Fixed recommendation endpoints")
    print("✅ Removed duplicate routes")
    print(f"✅ Removed {saved_results_count - 1} duplicate /saved_results routes")

if __name__ == "__main__":
    fix_recommendation_endpoints()
