// frontend/src/components/ResultGallery.jsx
import React, { useState, useEffect } from 'react';
import './ResultGallery.css';

const ResultGallery = ({ currentResult = null }) => {
  const [galleryItems, setGalleryItems] = useState([]);
  const [selectedItem, setSelectedItem] = useState(null);
  const [showComparison, setShowComparison] = useState(false);
  const [comparisonItems, setComparisonItems] = useState([]);

  // Load gallery from localStorage on mount
  useEffect(() => {
    const savedGallery = localStorage.getItem('tryon_gallery');
    if (savedGallery) {
      try {
        setGalleryItems(JSON.parse(savedGallery));
      } catch (error) {
        console.error('Error loading gallery:', error);
      }
    }
  }, []);

  // Add current result to gallery when it changes
  useEffect(() => {
    if (currentResult && currentResult.result_url) {
      const newItem = {
        id: Date.now(),
        resultUrl: currentResult.result_url,
        personImage: currentResult.person_url || null,
        clothingImage: currentResult.clothing_url || null,
        timestamp: new Date().toISOString(),
        title: `Try-On ${new Date().toLocaleDateString()}`,
        color: currentResult.color || '#FFC0CB',
        type: currentResult.type || 'clothing',
        gender: currentResult.gender || null
      };

      setGalleryItems(prev => {
        const updated = [newItem, ...prev].slice(0, 20); // Keep last 20 items
        localStorage.setItem('tryon_gallery', JSON.stringify(updated));
        return updated;
      });
    }
  }, [currentResult]);

  const handleSaveToGallery = (item) => {
    const savedGallery = JSON.parse(localStorage.getItem('tryon_gallery') || '[]');
    savedGallery.push(item);
    localStorage.setItem('tryon_gallery', JSON.stringify(savedGallery));
    setGalleryItems(savedGallery);
    alert('Saved to gallery!');
  };

  const handleRemoveFromGallery = (id) => {
    const updated = galleryItems.filter(item => item.id !== id);
    setGalleryItems(updated);
    localStorage.setItem('tryon_gallery', JSON.stringify(updated));
    if (selectedItem?.id === id) {
      setSelectedItem(null);
    }
  };

  const handleCompare = (item) => {
    setComparisonItems(prev => {
      if (prev.includes(item.id)) {
        return prev.filter(id => id !== item.id);
      } else if (prev.length < 4) {
        return [...prev, item.id];
      }
      return prev;
    });
  };

  const handleDownloadAll = () => {
    galleryItems.forEach((item, index) => {
      const link = document.createElement('a');
      link.href = item.resultUrl;
      link.download = `tryon_${index + 1}.jpg`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    });
  };

  const clearGallery = () => {
    if (window.confirm('Clear all saved try-on results?')) {
      setGalleryItems([]);
      localStorage.removeItem('tryon_gallery');
      setSelectedItem(null);
    }
  };

  const selectedItems = galleryItems.filter(item => comparisonItems.includes(item.id));

  return (
    <div className="result-gallery">
      {/* Gallery Header */}
      <div className="gallery-header">
        <div className="gallery-title-section">
          <h2 className="gallery-title">🎨 Try-On Gallery</h2>
          <p className="gallery-subtitle">Your saved virtual try-on results</p>
        </div>
        
        <div className="gallery-actions">
          <button 
            className="action-btn compare-btn"
            onClick={() => setShowComparison(!showComparison)}
            disabled={comparisonItems.length < 2}
          >
            {showComparison ? 'Exit Compare' : `Compare (${comparisonItems.length})`}
          </button>
          <button 
            className="action-btn download-all-btn"
            onClick={handleDownloadAll}
            disabled={galleryItems.length === 0}
          >
            ⬇️ Download All
          </button>
          <button 
            className="action-btn clear-btn"
            onClick={clearGallery}
            disabled={galleryItems.length === 0}
          >
            🗑️ Clear All
          </button>
        </div>
      </div>

      {/* Comparison View */}
      {showComparison && selectedItems.length > 0 && (
        <div className="comparison-view">
          <h3 className="comparison-title">🔍 Side-by-Side Comparison</h3>
          <div className="comparison-grid">
            {selectedItems.map((item, index) => (
              <div key={item.id} className="comparison-item">
                <div className="comparison-header">
                  <h4>Option {index + 1}</h4>
                  <button 
                    className="remove-compare-btn"
                    onClick={() => handleCompare(item)}
                  >
                    ✕
                  </button>
                </div>
                <img 
                  src={item.resultUrl} 
                  alt={`Comparison ${index + 1}`}
                  className="comparison-image"
                />
                <div className="comparison-info">
                  <div className="color-badge" style={{ backgroundColor: item.color }}>
                    {item.color}
                  </div>
                  <span className="type-badge">{item.type}</span>
                </div>
              </div>
            ))}
          </div>
          <div className="comparison-actions">
            <button className="export-comparison-btn">
              📷 Export Comparison Image
            </button>
          </div>
        </div>
      )}

      {/* Gallery Items */}
      <div className="gallery-grid">
        {galleryItems.length === 0 ? (
          <div className="empty-gallery">
            <div className="empty-icon">🖼️</div>
            <h3>Your gallery is empty</h3>
            <p>Generate some virtual try-ons to see them here!</p>
          </div>
        ) : (
          galleryItems.map((item) => (
            <div 
              key={item.id} 
              className={`gallery-item ${selectedItem?.id === item.id ? 'selected' : ''} ${comparisonItems.includes(item.id) ? 'comparing' : ''}`}
              onClick={() => setSelectedItem(item)}
            >
              <div className="item-header">
                <div className="item-date">
                  {new Date(item.timestamp).toLocaleDateString()}
                </div>
                <div className="item-actions">
                  <button 
                    className="icon-btn compare-icon"
                    onClick={(e) => {
                      e.stopPropagation();
                      handleCompare(item);
                    }}
                    title="Compare"
                  >
                    {comparisonItems.includes(item.id) ? '✓' : '⚖️'}
                  </button>
                  <button 
                    className="icon-btn delete-icon"
                    onClick={(e) => {
                      e.stopPropagation();
                      handleRemoveFromGallery(item.id);
                    }}
                    title="Delete"
                  >
                    🗑️
                  </button>
                </div>
              </div>
              
              <div className="item-image">
                <img src={item.resultUrl} alt={item.title} />
                <div className="item-overlay">
                  <button className="view-btn">👁️ View</button>
                </div>
              </div>
              
              <div className="item-info">
                <h4 className="item-title">{item.title}</h4>
                <div className="item-tags">
                  {item.color && (
                    <span 
                      className="color-tag"
                      style={{ backgroundColor: item.color }}
                      title={`Color: ${item.color}`}
                    />
                  )}
                  {item.type && (
                    <span className="type-tag">{item.type}</span>
                  )}
                  {item.gender && (
                    <span className="gender-tag">{item.gender}</span>
                  )}
                </div>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Selected Item Detail View */}
      {selectedItem && (
        <div className="item-detail-modal">
          <div className="detail-content">
            <div className="detail-header">
              <h3>Try-On Details</h3>
              <button 
                className="close-detail"
                onClick={() => setSelectedItem(null)}
              >
                ✕
              </button>
            </div>
            
            <div className="detail-body">
              <div className="detail-images">
                <div className="detail-result">
                  <h4>Final Result</h4>
                  <img src={selectedItem.resultUrl} alt="Result" />
                </div>
                
                <div className="detail-inputs">
                  <div className="input-image">
                    <h4>Original Person</h4>
                    {selectedItem.personImage ? (
                      <img src={selectedItem.personImage} alt="Person" />
                    ) : (
                      <div className="image-placeholder">No original saved</div>
                    )}
                  </div>
                  <div className="input-image">
                    <h4>Clothing Item</h4>
                    {selectedItem.clothingImage ? (
                      <img src={selectedItem.clothingImage} alt="Clothing" />
                    ) : (
                      <div className="image-placeholder">No original saved</div>
                    )}
                  </div>
                </div>
              </div>
              
              <div className="detail-info">
                <div className="info-section">
                  <h4>Metadata</h4>
                  <div className="info-grid">
                    <div className="info-item">
                      <span className="info-label">Date:</span>
                      <span className="info-value">
                        {new Date(selectedItem.timestamp).toLocaleString()}
                      </span>
                    </div>
                    {selectedItem.color && (
                      <div className="info-item">
                        <span className="info-label">Color:</span>
                        <span className="info-value">
                          <div 
                            className="color-sample"
                            style={{ backgroundColor: selectedItem.color }}
                          />
                          {selectedItem.color}
                        </span>
                      </div>
                    )}
                    {selectedItem.type && (
                      <div className="info-item">
                        <span className="info-label">Type:</span>
                        <span className="info-value">{selectedItem.type}</span>
                      </div>
                    )}
                    {selectedItem.gender && (
                      <div className="info-item">
                        <span className="info-label">Gender:</span>
                        <span className="info-value">{selectedItem.gender}</span>
                      </div>
                    )}
                  </div>
                </div>
                
                <div className="detail-actions">
                  <a
                    href={selectedItem.resultUrl}
                    download={`tryon_${selectedItem.id}.jpg`}
                    className="detail-btn download-detail-btn"
                  >
                    ⬇️ Download
                  </a>
                  <button className="detail-btn share-detail-btn">
                    🔗 Share
                  </button>
                  <button className="detail-btn delete-detail-btn">
                    🗑️ Delete
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Gallery Stats */}
      {galleryItems.length > 0 && (
        <div className="gallery-stats">
          <div className="stat-item">
            <div className="stat-value">{galleryItems.length}</div>
            <div className="stat-label">Total Items</div>
          </div>
          <div className="stat-item">
            <div className="stat-value">
              {new Set(galleryItems.map(i => i.type)).size}
            </div>
            <div className="stat-label">Unique Types</div>
          </div>
          <div className="stat-item">
            <div className="stat-value">
              {new Set(galleryItems.map(i => i.color)).size}
            </div>
            <div className="stat-label">Colors</div>
          </div>
          <div className="stat-item">
            <div className="stat-value">
              {Math.round(galleryItems.reduce((acc, item) => acc + (item.fileSize || 0), 0) / 1024 / 1024)} MB
            </div>
            <div className="stat-label">Total Size</div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ResultGallery;