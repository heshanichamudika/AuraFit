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
                    <p className="text-red-600">âš ï¸ {error}</p>
                    <button 
                        onClick={refreshRecommendations}
                        className="mt-3 px-4 py-2 bg-red-100 text-red-700 rounded-lg hover:bg-red-200 transition-colors"
                    >
                        Try Again
                    </button>
                </div>
            )}

            {/* Recommendations Grid */}
            {!loading && !error && recommendations.length > 0 && (
                <>
                    <div className="flex space-x-4 mb-6 border-b">
                        <button
                            className={`pb-2 px-4 font-medium ${activeTab === 'similar' ? 'text-purple-600 border-b-2 border-purple-600' : 'text-gray-500'}`}
                            onClick={() => setActiveTab('similar')}
                        >
                            Similar Colors
                        </button>
                        <button
                            className={`pb-2 px-4 font-medium ${activeTab === 'matching' ? 'text-purple-600 border-b-2 border-purple-600' : 'text-gray-500'}`}
                            onClick={() => setActiveTab('matching')}
                        >
                            Matching Styles
                        </button>
                    </div>

                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
                        {recommendations.map((item, index) => (
                            <motion.div
                                key={item.id}
                                initial={{ opacity: 0, scale: 0.9 }}
                                animate={{ opacity: 1, scale: 1 }}
                                transition={{ delay: index * 0.1 }}
                                className="bg-white rounded-xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 cursor-pointer group"
                            >
                                {/* Image */}
                                <div className="h-40 overflow-hidden bg-gray-100">
                                    {item.image_url ? (
                                        <img 
                                            src={item.image_url} 
                                            alt={item.name}
                                            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                                            onError={(e) => {
                                                e.target.src = `https://via.placeholder.com/150/cccccc/ffffff?text=${item.name}`;
                                            }}
                                        />
                                    ) : (
                                        <div className="w-full h-full flex items-center justify-center">
                                            <Shirt className="h-12 w-12 text-gray-400" />
                                        </div>
                                    )}
                                    
                                    {/* Similarity Badge */}
                                    <div className="absolute top-2 right-2 bg-gradient-to-r from-purple-600 to-pink-600 text-white text-xs font-bold px-2 py-1 rounded-full">
                                        {item.similarity}% match
                                    </div>
                                </div>
                                
                                {/* Info */}
                                <div className="p-3">
                                    <div className="flex justify-between items-start mb-1">
                                        <h4 className="font-semibold text-sm text-gray-800 truncate">
                                            {item.name}
                                        </h4>
                                        <span className="text-xs text-gray-500 capitalize">
                                            {item.type}
                                        </span>
                                    </div>
                                    <p className="text-xs text-gray-600 mb-2">{item.match_reason}</p>
                                    <div className="flex items-center justify-between">
                                        <span className="text-xs px-2 py-1 bg-gray-100 rounded">
                                            {item.color_category}
                                        </span>
                                        <button className="text-xs text-purple-600 hover:text-purple-800 flex items-center">
                                            Try this <ExternalLink className="h-3 w-3 ml-1" />
                                        </button>
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </div>

                    {/* Action Buttons */}
                    <div className="flex flex-wrap gap-3 justify-center">
                        <button className="flex items-center px-5 py-2.5 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-lg hover:opacity-90 transition-opacity shadow-md">
                            <Shirt className="h-4 w-4 mr-2" />
                            Try These Items Together
                        </button>
                        <button className="flex items-center px-5 py-2.5 bg-white text-gray-700 border rounded-lg hover:bg-gray-50 shadow-sm">
                            View More Styles
                        </button>
                    </div>
                </>
            )}

            {/* No Recommendations */}
            {!loading && !error && recommendations.length === 0 && (
                <div className="text-center py-8 bg-white rounded-xl">
                    <Palette className="h-16 w-16 text-gray-400 mx-auto mb-4" />
                    <h4 className="text-lg font-semibold text-gray-700 mb-2">
                        No Similar Items Found
                    </h4>
                    <p className="text-gray-600 mb-4">
                        Upload more clothing items to build the recommendation database
                    </p>
                    <button className="px-4 py-2 bg-purple-100 text-purple-700 rounded-lg hover:bg-purple-200">
                        Upload More Items
                    </button>
                </div>
            )}

            {/* Footer Stats */}
            {stats && (
                <div className="mt-6 pt-4 border-t border-gray-200">
                    <div className="flex flex-wrap justify-center gap-4 text-xs text-gray-500">
                        {stats.by_category && Object.entries(stats.by_category).map(([type, count]) => (
                            <div key={type} className="flex items-center">
                                <div className="w-2 h-2 rounded-full bg-purple-500 mr-1"></div>
                                {count} {type}
                            </div>
                        ))}
                    </div>
                </div>
            )}
        </motion.div>
    );
};

export default RecommendationSection;
