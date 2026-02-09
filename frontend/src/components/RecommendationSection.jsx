import React, { useState, useEffect } from 'react';
import axios from 'axios';

const RecommendationSection = ({ 
  clothingColor, 
  clothingType, 
  clothingGender,
  personImage  // NEW: Person image URL for try-on
}) => {
  const [recommendations, setRecommendations] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [stats, setStats] = useState(null);
  
  // ============= ADDED FOR TRY-ON FEATURE =============
  const [loadingTryOn, setLoadingTryOn] = useState(null);
  const [tryOnResults, setTryOnResults] = useState({});
  const [selectedResult, setSelectedResult] = useState(null);
  // ============= END ADDED STATES =============

  const API_BASE_URL = 'http://localhost:5000/api';

  // Debug: Log props
  useEffect(() => {
    console.log("🎯 ENHANCED RecommendationSection Props:");
    console.log("  clothingColor:", clothingColor);
    console.log("  clothingType:", clothingType);
    console.log("  clothingGender:", clothingGender);
    console.log("  personImage:", personImage ? "Available" : "Not available");
    console.log("  recommendations count:", recommendations.length);
  }, [clothingColor, clothingType, clothingGender, personImage, recommendations]);

  // Fetch recommendation stats
  const fetchRecommendationStats = async () => {
    try {
      console.log("📊 Fetching enhanced recommendation stats...");
      const response = await axios.get(`${API_BASE_URL}/recommendation/stats`);
      console.log("📊 Enhanced stats response:", response.data);
      setStats(response.data);
    } catch (err) {
      console.warn("⚠️ Could not fetch recommendation stats:", err.message);
      // Set default stats
      setStats({
        success: true,
        total_items: 62,
        categories: {
          tshirt: 25,
          shirt: 15,
          polo: 8,
          blouse: 10,
          dress: 4
        },
        genders: {
          men: 25,
          women: 25,
          unisex: 12
        },
        status: 'ready'
      });
    }
  };

  // Fetch enhanced recommendations
  const fetchEnhancedRecommendations = async () => {
    // If no color, don't fetch
    if (!clothingColor) {
      console.log("❌ No clothing color provided, skipping recommendations");
      return;
    }

    setLoading(true);
    setError(null);
    
    try {
      console.log("🎯 Fetching ENHANCED recommendations:");
      console.log("  Color:", clothingColor);
      console.log("  Type:", clothingType);
      console.log("  Gender:", clothingGender);
      
      // Prepare the enhanced request data
      const requestData = {
        colors: [clothingColor],
        category: clothingType || 'clothing',
        gender: clothingGender || null
      };
      
      console.log("📤 Sending ENHANCED recommendation request:", requestData);
      
      const response = await axios.post(
        `${API_BASE_URL}/recommendation/similar`,
        requestData,
        {
          headers: {
            'Content-Type': 'application/json'
          }
        }
      );
      
      console.log("✅ Enhanced recommendations response:", response.data);
      
      if (response.data.success && response.data.recommendations) {
        console.log(`✅ Received ${response.data.recommendations.length} enhanced recommendations`);
        setRecommendations(response.data.recommendations);
      } else {
        console.warn("⚠️ No recommendations in response:", response.data);
        setError('No recommendations available');
      }
    } catch (err) {
      console.error("❌ Error fetching enhanced recommendations:", err);
      console.error("❌ Error details:", err.response?.data || err.message);
      
      setError(`Failed to load recommendations: ${err.message}`);
      
      // Try random recommendations as fallback
      try {
        console.log("🔄 Trying random recommendations as fallback...");
        const randomResponse = await axios.get(`${API_BASE_URL}/recommendation/random`);
        if (randomResponse.data.success && randomResponse.data.recommendations) {
          console.log("✅ Got random recommendations:", randomResponse.data.recommendations.length);
          setRecommendations(randomResponse.data.recommendations);
          setError(null);
        }
      } catch (randomErr) {
        console.error("❌ Random recommendations also failed:", randomErr);
      }
    } finally {
      setLoading(false);
    }
  };

  // ============= ADDED: TRY-ON FUNCTION =============
  const handleTryOnRecommendation = async (item) => {
    console.log("🎯 Try button clicked for:", item);
    
    if (!personImage) {
      alert('⚠️ Please upload a person image first!');
      return;
    }
    
    const itemKey = item.id || item.filename;
    setLoadingTryOn(itemKey);
    
    try {
      console.log("📤 Sending try-on request:", {
        personImage: personImage,
        clothingImage: `http://localhost:5000/dataset/images/${item.filename}`
      });
      
      const response = await axios.post(`${API_BASE_URL}/virtual-try-on`, {
        personImage: personImage,
        clothingImage: `http://localhost:5000/dataset/images/${item.filename}`
      });
      
      console.log("✅ Try-on response:", response.data);
      
      if (response.data.success) {
        // Store result
        setTryOnResults(prev => ({
          ...prev,
          [itemKey]: {
            resultUrl: response.data.result_url,
            resultId: response.data.result_id,
            itemName: item.name || item.filename
          }
        }));
        
        // Clear any previous errors
        setError(null);
      } else {
        alert(`❌ Try-on failed: ${response.data.error || 'Unknown error'}`);
      }
    } catch (error) {
      console.error("❌ Try-on error:", error);
      alert(`❌ Try-on failed: ${error.message || 'Please try again'}`);
    } finally {
      setLoadingTryOn(null);
    }
  };
  // ============= END TRY-ON FUNCTION =============

  // ============= ADDED: MODAL FUNCTIONS =============
  const openResultModal = (item) => {
    const itemKey = item.id || item.filename;
    const result = tryOnResults[itemKey];
    if (result) {
      setSelectedResult(result);
    }
  };

  const closeResultModal = () => {
    setSelectedResult(null);
  };
  // ============= END MODAL FUNCTIONS =============

  // Load stats on mount
  useEffect(() => {
    fetchRecommendationStats();
  }, []);

  // Fetch recommendations when props change
  useEffect(() => {
    if (clothingColor) {
      console.log("🔄 Clothing analysis changed, fetching enhanced recommendations...");
      fetchEnhancedRecommendations();
    } else {
      console.log("🔄 No clothing color, clearing recommendations");
      setRecommendations([]);
    }
  }, [clothingColor, clothingType, clothingGender]);

  // If no color and no recommendations, show default message
  if (!clothingColor && recommendations.length === 0 && !loading) {
    return (
      <div className="recommendation-section">
        <h3 className="text-2xl font-bold mb-4" style={{ color: '#4f46e5' }}>
          👕 Enhanced Recommendation Engine
        </h3>
        <div className="bg-gradient-to-r from-blue-50 to-purple-50 p-6 rounded-lg border border-blue-200">
          <div className="text-center">
            <div className="text-5xl mb-4">🎨</div>
            <h4 className="text-xl font-semibold mb-2" style={{ color: '#4f46e5' }}>
              Upload a clothing item to get personalized recommendations
            </h4>
            <p className="text-gray-600 mb-4">
              Our AI will analyze colors, clothing type, and gender to suggest matching items
            </p>
            {stats && (
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-4">
                <div className="bg-white p-3 rounded-lg shadow-sm">
                  <div className="text-2xl font-bold text-blue-600">{stats.total_items || 62}</div>
                  <div className="text-sm text-gray-600">Total Items</div>
                </div>
                <div className="bg-white p-3 rounded-lg shadow-sm">
                  <div className="text-2xl font-bold text-purple-600">{stats.genders?.men || 25}</div>
                  <div className="text-sm text-gray-600">Men's Items</div>
                </div>
                <div className="bg-white p-3 rounded-lg shadow-sm">
                  <div className="text-2xl font-bold text-pink-600">{stats.genders?.women || 25}</div>
                  <div className="text-sm text-gray-600">Women's Items</div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="recommendation-section">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6 gap-4">
        <div>
          <h3 className="text-2xl font-bold" style={{ color: '#4f46e5' }}>
            👕 Enhanced Recommendations
          </h3>
          <div className="flex flex-wrap gap-3 mt-2">
            {clothingColor && (
              <div className="flex items-center bg-blue-50 px-3 py-1 rounded-full">
                <span 
                  className="w-3 h-3 rounded-full mr-2 border border-gray-300"
                  style={{ backgroundColor: clothingColor }}
                ></span>
                <span className="text-sm font-medium">Color: {clothingColor}</span>
              </div>
            )}
            {clothingType && clothingType !== 'clothing' && (
              <div className="bg-purple-50 text-purple-700 px-3 py-1 rounded-full text-sm font-medium">
                Type: {clothingType}
              </div>
            )}
            {clothingGender && (
              <div className="bg-pink-50 text-pink-700 px-3 py-1 rounded-full text-sm font-medium">
                For: {clothingGender}
              </div>
            )}
          </div>
        </div>
        
        {stats && (
          <div className="text-sm text-gray-500 bg-gray-50 px-3 py-2 rounded-lg">
            <div className="font-medium">📊 Collection Stats</div>
            <div className="text-xs mt-1">
              {stats.total_items || 62} items • {stats.genders?.men || 0} men • {stats.genders?.women || 0} women
            </div>
          </div>
        )}
      </div>

      {loading ? (
        <div className="text-center py-12">
          <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500 mb-4"></div>
          <p className="text-gray-600">Analyzing your clothing and finding matching items...</p>
          <p className="text-sm text-gray-500 mt-2">
            Considering: Color match • Type match • Gender appropriateness
          </p>
        </div>
      ) : error ? (
        <div className="bg-red-50 border border-red-200 rounded-lg p-4 mb-6">
          <div className="flex items-center">
            <span className="text-red-500 mr-2">⚠️</span>
            <p className="text-red-700">{error}</p>
          </div>
          <button
            onClick={fetchEnhancedRecommendations}
            className="mt-3 px-4 py-2 bg-red-100 text-red-700 text-sm font-medium rounded-lg hover:bg-red-200 transition-colors"
          >
            Try Again
          </button>
        </div>
      ) : null}

      {recommendations.length > 0 ? (
        <>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
            {recommendations.map((item, index) => {
              const itemKey = item.id || item.filename;
              const isTryingOn = loadingTryOn === itemKey;
              const hasResult = tryOnResults[itemKey];
              
              return (
                <div 
                  key={item.id || index} 
                  className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden hover:shadow-md transition-shadow duration-300"
                >
                  <div className="relative h-48 overflow-hidden bg-gray-100">
                    <img
                      src={item.image_url || `http://localhost:5000/dataset/images/${item.filename || 'placeholder.jpg'}`}
                      alt={item.name || `Recommended item ${index + 1}`}
                      className="w-full h-full object-cover"
                      onError={(e) => {
                        console.log(`❌ Image failed to load: ${item.image_url}`);
                        e.target.src = `http://localhost:5000/dataset/images/${item.filename || 'placeholder.jpg'}`;
                      }}
                    />
                    <div className="absolute top-2 right-2 bg-blue-500 text-white text-xs font-bold px-2 py-1 rounded">
                      {item.similarity ? `${Math.round(item.similarity)}%` : 'Match'}
                    </div>
                    {item.gender && (
                      <div className={`absolute top-2 left-2 text-xs font-bold px-2 py-1 rounded ${
                        item.gender === 'men' ? 'bg-blue-500 text-white' :
                        item.gender === 'women' ? 'bg-pink-500 text-white' :
                        'bg-gray-500 text-white'
                      }`}>
                        {item.gender === 'men' ? '👔' : item.gender === 'women' ? '👗' : '👕'} {item.gender}
                      </div>
                    )}
                  </div>
                  
                  <div className="p-4">
                    <h4 className="font-semibold text-gray-800 mb-1 truncate">
                      {item.name || item.itemName || `Item ${index + 1}`}
                    </h4>
                    <p className="text-sm text-gray-600 mb-2 truncate">
                      {item.description || 'A stylish clothing item'}
                    </p>
                    
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center">
                        <span 
                          className="w-3 h-3 rounded-full mr-1 border border-gray-300"
                          style={{ 
                            backgroundColor: item.colors?.[0] || '#808080'
                          }}
                        ></span>
                        <span className="text-xs text-gray-500">
                          {item.color_category || 'Various'}
                        </span>
                      </div>
                      <span className="text-xs bg-gray-100 text-gray-700 px-2 py-1 rounded">
                        {item.category || 'clothing'}
                      </span>
                    </div>
                    
                    {/* ============= ADDED: TRY-ON BUTTON ============= */}
                    <div className="mt-3">
                      <button
                        onClick={() => handleTryOnRecommendation(item)}
                        disabled={isTryingOn || !personImage}
                        className={`w-full py-2 rounded-lg font-medium text-sm transition-all ${
                          isTryingOn
                            ? 'bg-blue-400 cursor-wait'
                            : !personImage
                            ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
                            : 'bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white'
                        } shadow-sm hover:shadow-md`}
                      >
                        {isTryingOn ? (
                          <span className="flex items-center justify-center">
                            <div className="animate-spin h-4 w-4 border-2 border-white border-t-transparent rounded-full mr-2"></div>
                            Processing...
                          </span>
                        ) : (
                          '👗 Try This'
                        )}
                      </button>
                      
                      {/* Show try-on result if available */}
                      {hasResult && (
                        <div className="mt-3">
                          <div className="text-xs text-gray-500 mb-1">Try-on result:</div>
                          <div 
                            className="relative h-32 rounded-lg overflow-hidden cursor-pointer border border-blue-200"
                            onClick={() => openResultModal(item)}
                          >
                            <img
                              src={hasResult.resultUrl}
                              alt="Try-on result"
                              className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                            />
                            <div className="absolute inset-0 bg-black/20 flex items-center justify-center opacity-0 hover:opacity-100 transition-opacity">
                              <span className="text-white text-sm font-medium bg-black/50 px-3 py-1 rounded">
                                👁️ View Full Size
                              </span>
                            </div>
                          </div>
                        </div>
                      )}
                    </div>
                    {/* ============= END TRY-ON BUTTON ============= */}
                    
                    <div className="mt-3 text-xs text-gray-500 flex justify-between items-center">
                      <span>{item.match_reason || 'Recommended for you'}</span>
                      {item.factors && (
                        <span className="text-blue-500" title={item.factors.join(', ')}>
                          ℹ️
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
          
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between bg-gradient-to-r from-blue-50 to-green-50 p-4 rounded-lg border border-blue-200">
            <div className="flex items-start mb-4 md:mb-0">
              <span className="text-blue-500 mr-2 mt-1">💡</span>
              <div>
                <p className="text-sm text-blue-700 font-medium">How our enhanced recommendations work:</p>
                <ul className="text-xs text-gray-600 mt-1 space-y-1">
                  <li>• <strong>Color match</strong> (40%): Items with similar colors to your clothing</li>
                  <li>• <strong>Type match</strong> (30%): Same clothing type (tshirt, shirt, etc.)</li>
                  <li>• <strong>Gender appropriate</strong> (30%): Items suitable for your detected gender</li>
                  <li>• <strong>Try-on feature</strong>: Click "Try This" to see how items look on you!</li>
                </ul>
              </div>
            </div>
            <button
              onClick={fetchEnhancedRecommendations}
              className="px-4 py-2 bg-blue-500 text-white text-sm font-medium rounded-lg hover:bg-blue-600 transition-colors whitespace-nowrap"
            >
              🔄 Refresh Recommendations
            </button>
          </div>
        </>
      ) : clothingColor && !loading && !error ? (
        <div className="text-center py-12 bg-gray-50 rounded-lg">
          <div className="text-4xl mb-4">🔍</div>
          <h4 className="text-xl font-semibold mb-2" style={{ color: '#4f46e5' }}>
            Finding enhanced matches...
          </h4>
          <p className="text-gray-600 mb-4">
            Searching our collection for items matching:
          </p>
          <div className="flex flex-wrap justify-center gap-2 mb-4">
            {clothingColor && (
              <span className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-sm">
                Color: {clothingColor}
              </span>
            )}
            {clothingType && clothingType !== 'clothing' && (
              <span className="px-3 py-1 bg-purple-100 text-purple-700 rounded-full text-sm">
                Type: {clothingType}
              </span>
            )}
            {clothingGender && (
              <span className="px-3 py-1 bg-pink-100 text-pink-700 rounded-full text-sm">
                For: {clothingGender}
              </span>
            )}
          </div>
          <button
            onClick={fetchEnhancedRecommendations}
            className="px-6 py-2 bg-blue-500 text-white font-medium rounded-lg hover:bg-blue-600 transition-colors"
          >
            Search Again
          </button>
        </div>
      ) : null}

      {/* ============= ADDED: RESULT MODAL ============= */}
      {selectedResult && (
        <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl max-w-2xl w-full max-h-[90vh] overflow-hidden">
            <div className="flex justify-between items-center p-4 border-b">
              <h3 className="text-xl font-bold text-gray-800">
                🎉 Try-On Result: {selectedResult.itemName}
              </h3>
              <button
                onClick={closeResultModal}
                className="text-gray-500 hover:text-gray-700 text-2xl"
              >
                ×
              </button>
            </div>
            
            <div className="p-4">
              <img
                src={selectedResult.resultUrl}
                alt="Try-on result"
                className="w-full max-h-[60vh] object-contain rounded-lg"
              />
              
              <div className="flex justify-center gap-4 mt-4">
                <a
                  href={selectedResult.resultUrl}
                  download={`tryon_${selectedResult.itemName.replace(/[^a-z0-9]/gi, '_')}.jpg`}
                  className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 flex items-center transition-colors"
                >
                  <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                  </svg>
                  Download Image
                </a>
                <button
                  onClick={closeResultModal}
                  className="px-6 py-2 bg-gray-200 text-gray-800 rounded-lg hover:bg-gray-300 transition-colors"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
      {/* ============= END RESULT MODAL ============= */}
    </div>
  );
};

export default RecommendationSection;