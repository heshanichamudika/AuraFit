import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { motion } from 'framer-motion';
import { Sparkles, Palette, Shirt, RefreshCw, ExternalLink } from 'lucide-react';

const RecommendationSection = ({ clothingColor = null, clothingImageId = null }) => {
    const [recommendations, setRecommendations] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);
    const [stats, setStats] = useState(null);
    const [activeTab, setActiveTab] = useState('similar');

    // Fetch system statistics on load
    useEffect(() => {
        fetchRecommendationStats();
    }, []);

    // Fetch recommendations when clothingColor changes
    useEffect(() => {
        if (clothingColor && Array.isArray(clothingColor) && clothingColor.length === 3) {
            fetchRecommendationsByColor(clothingColor);
        }
    }, [clothingColor]);

    const fetchRecommendationStats = async () => {
        try {
            const response = await axios.get('http://localhost:5000/api/recommendation/stats');
            if (response.data.success) {
                setStats(response.data.stats);
            }
        } catch (err) {
            console.warn("Could not fetch recommendation stats:", err.message);
        }
    };

    const fetchRecommendationsByColor = async (colorRGB) => {
        setLoading(true);
        setError(null);

        try {
            const response = await axios.post('http://localhost:5000/api/recommendation/similar', {
                color: colorRGB,
                limit: 4
            });

            if (response.data.success) {
                setRecommendations(response.data.recommendations);
            } else {
                setError(response.data.error || "Failed to get recommendations");
            }
        } catch (err) {
            setError(err.message || "Network error occurred");
            console.error("Error fetching recommendations:", err);
        } finally {
            setLoading(false);
        }
    };

    const refreshRecommendations = () => {
        if (clothingColor && Array.isArray(clothingColor) && clothingColor.length === 3) {
            fetchRecommendationsByColor(clothingColor);
        }
    };

    // Color display component
    const ColorSwatch = ({ color }) => (
        <div className="flex items-center space-x-2">
            <div
                className="w-6 h-6 rounded border"
                style={{ backgroundColor: `rgb(${color.join(',')})` }}
            />
            <span className="text-sm font-mono">
                RGB({color[0]}, {color[1]}, {color[2]})
            </span>
        </div>
    );

    // Button click handlers
    const handleTryItem = (item) => {
        console.log("Try This Item clicked:", item?.name || "Unknown item");
        alert(`Would try: ${item?.name || "this item"}\nThis would pre-fill the clothing image in try-on form.`);
        // TODO: Implement integration with VirtualTryOn component
    };

    const handleTryStyle = () => {
        console.log("Try These Items Together clicked");
        alert("Would try these items together as an outfit combination.");
        // Could fetch style-based recommendations
    };

    const handleViewMoreStyles = () => {
        console.log("View More Styles clicked");
        alert("Would show more style recommendations.");
        // Could fetch additional styles
    };

    const handleUploadMoreItems = () => {
        console.log("Upload More Items clicked");
        alert("Would open upload dialog for more clothing items.");
        // Could trigger file upload
    };

    // If no clothing color is provided, show empty state
    if (!clothingColor || !Array.isArray(clothingColor) || clothingColor.length !== 3) {
        return (
            <div className="mt-8 p-6 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-2xl shadow-lg">
                <div className="flex items-center justify-between mb-4">
                    <h3 className="text-xl font-bold text-gray-800 flex items-center">
                        <Sparkles className="mr-2" />
                        AI Style Recommendations
                    </h3>
                    {stats && (
                        <span className="text-sm bg-white px-3 py-1 rounded-full">
                            {stats.total_items || 0} items in database
                        </span>
                    )}
                </div>

                <div className="text-center py-8">
                    <Palette className="h-16 w-16 text-gray-400 mx-auto mb-4" />
                    <p className="text-gray-600 mb-2">
                        Upload a clothing item to get personalized recommendations
                    </p>
                    <p className="text-sm text-gray-500">
                        Our AI will analyze colors and suggest matching items
                    </p>
                </div>
            </div>
        );
    }

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="mt-8 p-6 bg-gradient-to-r from-purple-50 to-pink-50 rounded-2xl shadow-lg"
        >
            {/* Header */}
            <div className="flex flex-col md:flex-row md:items-center justify-between mb-6">
                <div>
                    <h3 className="text-xl font-bold text-gray-800 flex items-center">
                        <Sparkles className="mr-2" />
                        AI Style Recommendations
                    </h3>
                    <p className="text-gray-600 mt-1">
                        Based on your clothing's color analysis
                    </p>
                </div>

                <div className="flex items-center space-x-4 mt-4 md:mt-0">
                    {stats && (
                        <div className="text-sm bg-white px-3 py-1 rounded-full shadow-sm">
                            {stats.total_items || 0} items in database
                        </div>
                    )}
                    <button
                        onClick={refreshRecommendations}
                        disabled={loading}
                        className="flex items-center px-4 py-2 bg-white text-purple-700 rounded-lg hover:bg-gray-50 transition-colors disabled:opacity-50 shadow-sm"
                    >
                        <RefreshCw className={`h-4 w-4 mr-2 ${loading ? 'animate-spin' : ''}`} />
                        Refresh
                    </button>
                </div>
            </div>

            {/* Current Color Info */}
            <div className="mb-6 p-4 bg-white rounded-xl shadow-sm">
                <div className="flex items-center justify-between">
                    <div className="flex items-center">
                        <div
                            className="w-12 h-12 rounded-lg mr-4 border shadow"
                            style={{ backgroundColor: `rgb(${clothingColor.join(',')})` }}
                        />
                        <div>
                            <h4 className="font-semibold text-gray-800">Analyzed Color</h4>
                            <ColorSwatch color={clothingColor} />
                        </div>
                    </div>
                    <div className="text-sm text-gray-500 hidden md:block">
                        Similar items based on color matching
                    </div>
                </div>
            </div>

            {/* Loading State */}
            {loading && (
                <div className="text-center py-8">
                    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-purple-600 mx-auto"></div>
                    <p className="mt-4 text-gray-600">Finding similar fashion items...</p>
                </div>
            )}

            {/* Error State */}
            {error && !loading && (
                <div className="text-center py-8 bg-red-50 rounded-xl">
                    <p className="text-red-600">⚠️ {error}</p>
                    <button
                        onClick={refreshRecommendations}
                        className="mt-3 px-4 py-2 bg-red-100 text-red-700 rounded-lg hover:bg-red-200 transition-colors"
                    >
                        Try Again
                    </button>
                </div>
            )}

            {/* Recommendations */}
            {!loading && !error && recommendations.length > 0 && (
                <>
                    {/* Tabs */}
                    <div className="flex border-b mb-6">
                        <button
                            onClick={() => setActiveTab('similar')}
                            className={`px-4 py-2 font-medium ${activeTab === 'similar' ? 'text-purple-700 border-b-2 border-purple-700' : 'text-gray-500 hover:text-gray-700'}`}
                        >
                            Similar Colors
                        </button>
                        <button
                            onClick={() => setActiveTab('matching')}
                            className={`px-4 py-2 font-medium ${activeTab === 'matching' ? 'text-purple-700 border-b-2 border-purple-700' : 'text-gray-500 hover:text-gray-700'}`}
                        >
                            Matching Styles
                        </button>
                    </div>

                    {/* Recommendations Grid */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                        {recommendations.slice(0, 4).map((item, index) => (
                            <div key={index} className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-lg transition-shadow">
                                <div className="p-4">
                                    <div className="flex items-start justify-between">
                                        <div>
                                            <h4 className="font-bold text-gray-800">{item.name}</h4>
                                            <p className="text-sm text-gray-600 capitalize">{item.item_type || 'clothing'}</p>
                                        </div>
                                        <span className="text-sm font-semibold text-purple-700">
                                            {item.similarity ? `${item.similarity}% match` : 'Recommended'}
                                        </span>
                                    </div>
                                    
                                    <div className="mt-3 flex items-center">
                                        <div 
                                            className="w-8 h-8 rounded mr-3 border"
                                            style={{ backgroundColor: `rgb(${item.dominant_color?.join(',') || '200,200,200'})` }}
                                        />
                                        <span className="text-sm text-gray-600">
                                            {item.color_category || 'Color matched'}
                                        </span>
                                    </div>

                                    {item.image_url && (
                                        <div className="mt-4">
                                            <img 
                                                src={item.image_url || 'https://images.unsplash.com/photo-1523381210434-271e8be1f52b?w=400&h=400&fit=crop'}
                                                alt={item.name}
                                                className="w-full h-48 object-cover rounded-lg"
                                                onError={(e) => {
                                                    e.target.src = 'https://images.unsplash.com/photo-1523381210434-271e8be1f52b?w=400&h=400&fit=crop';
                                                }}
                                            />
                                        </div>
                                    )}

                                    <div className="mt-4 flex justify-between">
                                        <button 
                                            onClick={() => handleTryItem(item)}
                                            className="text-xs text-purple-600 hover:text-purple-800 flex items-center"
                                        >
                                            Try this <ExternalLink className="h-3 w-3 ml-1" />
                                        </button>
                                        <button 
                                            onClick={() => console.log("View details:", item)}
                                            className="text-sm text-gray-500 hover:text-gray-700"
                                        >
                                            View details
                                        </button>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* Action Buttons */}
                    <div className="flex flex-col sm:flex-row gap-4 justify-center mt-8">
                        <button 
                            onClick={handleTryStyle}
                            className="flex items-center px-5 py-2.5 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-lg hover:opacity-90 transition-opacity shadow-md"
                        >
                            <Shirt className="h-4 w-4 mr-2" />
                            Try These Items Together
                        </button>
                        <button 
                            onClick={handleViewMoreStyles}
                            className="flex items-center px-5 py-2.5 bg-white text-gray-700 border rounded-lg hover:bg-gray-50 shadow-sm"
                        >
                            View More Styles
                        </button>
                    </div>
                </>
            )}

            {/* No Recommendations State */}
            {!loading && !error && recommendations.length === 0 && (
                <div className="text-center py-8">
                    <div className="text-gray-400 mb-4">
                        <Palette className="h-12 w-12 mx-auto" />
                    </div>
                    <p className="text-gray-600 mb-2">No similar items found</p>
                    <p className="text-sm text-gray-500 mb-6">
                        Try uploading a different clothing item or check the database
                    </p>
                    <button 
                        onClick={handleUploadMoreItems}
                        className="px-4 py-2 bg-purple-100 text-purple-700 rounded-lg hover:bg-purple-200"
                    >
                        Upload More Items
                    </button>
                </div>
            )}
        </motion.div>
    );
};

export default RecommendationSection;
