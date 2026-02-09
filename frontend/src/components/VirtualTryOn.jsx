import React, { useState, useEffect } from "react";
import axios from "axios";
import RecommendationSection from './RecommendationSection';
import EnhancedLoading from './ui/EnhancedLoading';
import ResultGallery from './ResultGallery';
import SocialSharing from './SocialSharing';
import "./VirtualTryOn.css";

const API_URL = "http://127.0.0.1:5000/api";

// ==================== IMAGE VALIDATION CONSTANTS ====================
const SUPPORTED_FORMATS = ['jpg', 'jpeg', 'png'];
const UNSUPPORTED_FORMATS = ['avif', 'webp', 'gif', 'bmp', 'tiff', 'tif'];
const MAX_FILE_SIZE = 10 * 1024 * 1024; // 10MB

const VirtualTryOn = ({ onFeaturesExtracted }) => {
  // ==================== ALL STATE DECLARATIONS ====================
  const [personImage, setPersonImage] = useState(null);
  const [clothingImage, setClothingImage] = useState(null);
  
  // SEPARATE STATES FOR DEMO AND REAL RESULTS
  const [demoResult, setDemoResult] = useState(null);
  const [demoResultData, setDemoResultData] = useState(null);
  const [realResult, setRealResult] = useState(null);
  const [realResultData, setRealResultData] = useState(null);
  
  // Active result tracking
  const [activeResultType, setActiveResultType] = useState(null); // 'demo' or 'real'
  
  const [error, setError] = useState(null);
  const [message, setMessage] = useState('');
  const [uploadProgress, setUploadProgress] = useState({ person: 0, clothing: 0 });
  const [quickTestPersonImage, setQuickTestPersonImage] = useState('');
  const [quickTestClothingImage, setQuickTestClothingImage] = useState('');
  const [showQuickTestInputs, setShowQuickTestInputs] = useState(false);
  const [testMode, setTestMode] = useState(false);
  const [loading, setLoading] = useState(false);
  const [processingStage, setProcessingStage] = useState(0);
  const [totalStages] = useState(5);
  
  // ENHANCED STATE VARIABLES FOR RECOMMENDATION SYSTEM
  const [clothingColor, setClothingColor] = useState(null);
  const [clothingFeatures, setClothingFeatures] = useState(null);
  const [clothingType, setClothingType] = useState(null);
  const [clothingGender, setClothingGender] = useState(null);
  const [formatError, setFormatError] = useState(null);
  const [formatErrorType, setFormatErrorType] = useState('');

  // Helper function to get current active result
  const getActiveResult = () => {
    return activeResultType === 'demo' ? demoResult : realResult;
  };

  const getActiveResultData = () => {
    return activeResultType === 'demo' ? demoResultData : realResultData;
  };

  // ==================== DEBUG EFFECTS ====================
  useEffect(() => {
    console.log("🔄 clothingImage CHANGED to:", clothingImage);
  }, [clothingImage]);

  useEffect(() => {
    console.log("🔄 personImage CHANGED to:", personImage);
  }, [personImage]);

  useEffect(() => {
    console.log("🔄 loading CHANGED to:", loading);
  }, [loading]);

  // Enhanced debug logging
  useEffect(() => {
    console.log("🎨 ENHANCED CLOTHING ANALYSIS:");
    console.log("  Color:", clothingColor);
    console.log("  Type:", clothingType);
    console.log("  Gender:", clothingGender);
    console.log("  Features:", clothingFeatures);
  }, [clothingColor, clothingType, clothingGender, clothingFeatures]);

  // ==================== VALIDATION FUNCTIONS ====================
  const validateImageFormat = (file) => {
    const fileName = file.name.toLowerCase();
    const extension = fileName.split('.').pop();
    
    if (!extension || fileName.lastIndexOf('.') === -1) {
      return {
        isValid: false,
        message: '❌ File has no extension. Please use JPEG or PNG images.',
        format: 'unknown'
      };
    }
    
    if (UNSUPPORTED_FORMATS.includes(extension)) {
      let helpMessage = '';
      if (extension === 'avif') {
        helpMessage = 'Use Windows Photos app or CloudConvert.com to convert AVIF to JPEG';
      } else if (extension === 'webp') {
        helpMessage = 'WebP can be converted automatically by our system';
      }
      
      return {
        isValid: false,
        message: `❌ ${extension.toUpperCase()} format not supported. ${helpMessage}`,
        format: extension
      };
    }
    
    if (!SUPPORTED_FORMATS.includes(extension)) {
      return {
        isValid: false,
        message: `❌ .${extension.toUpperCase()} format not supported. Please use JPEG or PNG.`,
        format: extension
      };
    }
    
    return { isValid: true, message: '✅ Valid image format', format: extension };
  };

  const checkFileSize = (file) => {
    if (file.size > MAX_FILE_SIZE) {
      return {
        isValid: false,
        message: `❌ File too large (${(file.size / 1024 / 1024).toFixed(2)}MB). Maximum size is 10MB.`
      };
    }
    return { isValid: true, message: '✅ File size OK' };
  };

  // ==================== CLOTHING TYPE & GENDER DETECTION ====================
  const detectClothingTypeAndGender = (filename) => {
    const filenameLower = filename.toLowerCase();
    
    // Initialize with defaults
    let detectedType = "clothing";
    let detectedGender = null;
    
    // ==================== DETECT GENDER FROM FILENAME ====================
    const womenKeywords = ['womens', 'women', 'ladies', 'female', 'girls', 'girl', 
                          'blouse', 'top', 'dress', 'skirt', 'lehenga', 'saree'];
    const menKeywords = ['mens', 'men', 'boys', 'boy', 'male', 'gents', 'gentlemen'];
    
    for (const keyword of womenKeywords) {
      if (filenameLower.includes(keyword)) {
        detectedGender = "women";
        break;
      }
    }
    
    if (!detectedGender) {
      for (const keyword of menKeywords) {
        if (filenameLower.includes(keyword)) {
          detectedGender = "men";
          break;
        }
      }
    }
    
    // ==================== DETECT CLOTHING TYPE FROM FILENAME ====================
    if (filenameLower.includes('tshirt') || filenameLower.includes('t-shirt')) {
      detectedType = "tshirt";
      if (filenameLower.includes('polo')) {
        detectedType = "polo";
      }
    } else if (filenameLower.includes('shirt') && !filenameLower.includes('tshirt')) {
      detectedType = "shirt";
      if (filenameLower.includes('check') || filenameLower.includes('checked')) {
        detectedType = "checked_shirt";
      }
    } else if (filenameLower.includes('blouse')) {
      detectedType = "blouse";
    } else if (filenameLower.includes('top') && !filenameLower.includes('tshirt')) {
      detectedType = "top";
    } else if (filenameLower.includes('jacket')) {
      detectedType = "jacket";
    } else if (filenameLower.includes('sweater') || filenameLower.includes('sweatshirt')) {
      detectedType = "sweater";
    } else if (filenameLower.includes('hoodie')) {
      detectedType = "hoodie";
    } else if (filenameLower.includes('jeans') || filenameLower.includes('pants') || filenameLower.includes('trouser')) {
      detectedType = "pants";
    } else if (filenameLower.includes('dress')) {
      detectedType = "dress";
    } else if (filenameLower.includes('skirt')) {
      detectedType = "skirt";
    }
    
    console.log(`🔍 Detected from filename "${filename}": Type=${detectedType}, Gender=${detectedGender}`);
    
    return { detectedType, detectedGender };
  };

  // ==================== ENHANCED LOADING FUNCTIONS ====================
  const simulateProcessingStages = () => {
    let stage = 1;
    const interval = setInterval(() => {
      setProcessingStage(stage);
      stage++;
      if (stage > totalStages) {
        clearInterval(interval);
      }
    }, 6000); // Change stage every 6 seconds
    
    return interval;
  };

  // ==================== FORMAT GUIDE COMPONENT ====================
  const FormatGuide = () => (
    <div className="format-guide">
      <div className="format-guide-header">
        <h3 className="format-guide-title">📸 Supported Formats</h3>
        <span className="text-sm opacity-90">Max size: 10MB</span>
      </div>
      <div className="format-guide-formats">
        <span className="format-badge format-badge-supported">
          ✅ JPEG / JPG
        </span>
        <span className="format-badge format-badge-supported">
          ✅ PNG
        </span>
        <span className="format-badge format-badge-unsupported">
          ❌ AVIF
        </span>
        <span className="format-badge format-badge-unsupported">
          ❌ WebP
        </span>
      </div>
      <div className="format-guide-tip">
        <strong>💡 Pro Tip:</strong> Name your files like: <em>mens_tshirt_red.jpg</em> or <em>womens_blouse_pink.jpg</em>
      </div>
    </div>
  );

  // ==================== ERROR MODAL COMPONENT ====================
  const FormatErrorModal = ({ error, format, onClose }) => {
    if (!error) return null;
    
    const getConversionSteps = () => {
      switch(format) {
        case 'avif':
          return [
            'Windows: Open in Photos app → Click "..." → Save as → Choose JPEG',
            'Online: Go to CloudConvert.com → Upload AVIF → Convert to JPEG',
            'Mobile: Use "Image Converter" app from Play Store/App Store'
          ];
        case 'webp':
          return [
            'Chrome: Right-click image → Save image as → Change .webp to .jpg',
            'Online: Visit EZGIF.com → WebP to JPG converter',
            'Our system will attempt automatic conversion'
          ];
        case 'gif':
          return [
            'Windows: Open in Paint → File → Save As → JPEG Picture',
            'Online: Use Online-Convert.com GIF to JPG',
            'Note: Only first frame will be used'
          ];
        default:
          return [
            'Use Windows Paint or Mac Preview to convert',
            'Visit CloudConvert.com for online conversion',
            'Save image with .jpg or .png extension'
          ];
      }
    };
    
    return (
      <div className="error-modal-overlay">
        <div className="error-modal">
          <h3 style={{ color: '#dc3545', marginTop: 0, display: 'flex', alignItems: 'center', gap: '10px' }}>
            <span style={{ fontSize: '24px' }}>⚠️</span>
            Format Not Supported
          </h3>
          
          <div style={{
            padding: '15px',
            background: '#f8f9fa',
            borderRadius: '8px',
            margin: '15px 0'
          }}>
            <p style={{ margin: '0 0 10px 0', fontWeight: 'bold' }}>{error}</p>
            
            <h4 style={{ margin: '15px 0 10px 0', color: '#495057' }}>How to Convert:</h4>
            <ol style={{ margin: '0', paddingLeft: '20px' }}>
              {getConversionSteps().map((step, index) => (
                <li key={index} style={{ marginBottom: '8px' }}>{step}</li>
              ))}
            </ol>
          </div>
          
          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '10px', marginTop: '20px' }}>
            <button
              onClick={() => window.open('https://cloudconvert.com', '_blank')}
              style={{
                padding: '8px 16px',
                background: '#6c757d',
                color: 'white',
                border: 'none',
                borderRadius: '6px',
                cursor: 'pointer'
              }}
            >
              Open Converter
            </button>
            <button
              onClick={onClose}
              style={{
                padding: '8px 16px',
                background: '#007bff',
                color: 'white',
                border: 'none',
                borderRadius: '6px',
                cursor: 'pointer'
              }}
            >
              I'll Convert It
            </button>
          </div>
        </div>
      </div>
    );
  };

  const handleImageUpload = async (file, type) => {
    console.log(`📁 Uploading ${type} image:`, file.name, file.size);
    
    // Validate format
    const formatValidation = validateImageFormat(file);
    if (!formatValidation.isValid) {
      setFormatError(formatValidation.message);
      setFormatErrorType(formatValidation.format);
      throw new Error(formatValidation.message);
    }
    
    // Validate size
    const sizeValidation = checkFileSize(file);
    if (!sizeValidation.isValid) {
      throw new Error(sizeValidation.message);
    }
    
    const formData = new FormData();
    formData.append('image', file);
    formData.append('type', type);

    try {
      const response = await axios.post(API_URL + '/upload', formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
        onUploadProgress: (progressEvent) => {
          const progress = Math.round((progressEvent.loaded * 100) / progressEvent.total);
          console.log(`📊 ${type} upload progress: ${progress}%`);
          setUploadProgress(prev => ({ ...prev, [type]: progress }));
        }
      });
      
      console.log(`✅ ${type} upload successful:`, response.data.url);
      return response.data.url;
      
    } catch (error) {
      console.error(`❌ ${type} upload failed:`, error);
      throw error;
    }
  };

  const handleFileChange = async (event, type) => {
    const file = event.target.files[0];
    if (!file) return;

    console.log(`📁 File selected for ${type}:`, file.name, file.size);

    try {
      const imageUrl = await handleImageUpload(file, type);

      if (type === 'person') {
        console.log("🔄 Setting personImage to:", imageUrl);
        setPersonImage(imageUrl);
        setMessage('Person image uploaded successfully!');
      } else {
        console.log("🔄 Setting clothingImage to:", imageUrl);
        setClothingImage(imageUrl);
        setMessage('Clothing image uploaded successfully!');
        
        // ENHANCED: Extract color AND detect type/gender
        try {
          const featureFormData = new FormData();
          featureFormData.append('file', file);
          featureFormData.append('item_type', 'top');

          console.log("🎨 Calling color extraction endpoint...");
          
          const featureResponse = await axios.post(
            'http://localhost:5000/api/recommendation/extract',
            featureFormData,
            {
              headers: { 'Content-Type': 'multipart/form-data' }
            }
          );

          console.log("✅ Color extraction response:", featureResponse.data);
          
          if (featureResponse.data.success) {
            const colors = featureResponse.data.colors || ['#FFC0CB'];
            const primaryColor = featureResponse.data.primary_color || colors[0];
            const { detectedType, detectedGender } = detectClothingTypeAndGender(file.name);
            
            setClothingColor(primaryColor);
            setClothingType(detectedType);
            setClothingGender(detectedGender);
            setClothingFeatures({
              colors: colors,
              primary_color: primaryColor,
              type: detectedType,
              gender: detectedGender,
              message: 'Enhanced analysis complete'
            });
            
            let analysisMessage = `Clothing analyzed: ${detectedType}`;
            if (detectedGender) {
              analysisMessage += ` for ${detectedGender}`;
            }
            analysisMessage += ` (Color: ${primaryColor})`;
            setMessage(analysisMessage);
            
            console.log("✅ Enhanced analysis complete:", {
              color: primaryColor,
              type: detectedType,
              gender: detectedGender
            });
          } else {
            console.warn("⚠️ Color extraction returned success=false");
            const { detectedType, detectedGender } = detectClothingTypeAndGender(file.name);
            setClothingColor('#FFC0CB');
            setClothingType(detectedType);
            setClothingGender(detectedGender);
            setClothingFeatures({
              colors: ['#FFC0CB'],
              primary_color: '#FFC0CB',
              type: detectedType,
              gender: detectedGender,
              message: 'Using default values'
            });
          }
        } catch (featureError) {
          console.warn("⚠️ Feature extraction failed (but try-on continues):", featureError.message);
          console.warn("⚠️ Feature extraction error details:", featureError.response?.data);
          
          const { detectedType, detectedGender } = detectClothingTypeAndGender(file.name);
          setClothingColor('#FFC0CB');
          setClothingType(detectedType);
          setClothingGender(detectedGender);
          setClothingFeatures({
            colors: ['#FFC0CB'],
            primary_color: '#FFC0CB',
            type: detectedType,
            gender: detectedGender,
            message: 'Using default values'
          });
        }
      }
    } catch (err) {
      console.error(`❌ ${type} upload failed:`, err);
      setError(`Failed to upload ${type} image: ${err.message}`);
    }
  };

  const handleVirtualTryOn = async () => {
    console.log("=".repeat(50));
    console.log("🎯 REAL VTON BUTTON CLICKED");
    console.log("📊 CURRENT STATE:");
    console.log("  personImage:", personImage ? personImage.substring(0, 50) + "..." : "NULL");
    console.log("  clothingImage:", clothingImage ? clothingImage.substring(0, 50) + "..." : "NULL");
    console.log("=".repeat(50));

    if (!personImage || !clothingImage) {
      console.log("❌ Missing images - person:", !!personImage, "clothing:", !!clothingImage);
      setError('Please upload both person and clothing images first');
      return;
    }

    setLoading(true);
    setError(null);
    setMessage('Processing your virtual try-on...');
    setProcessingStage(1);
    
    // Start stage simulation
    const stageInterval = simulateProcessingStages();

    try {
      console.log("📤 Sending to API:", {
        person_url: personImage,
        clothing_url: clothingImage
      });
      
      const response = await axios.post(API_URL + '/virtual-try-on', {
        person_url: personImage,
        clothing_url: clothingImage
      }, {
        headers: { 'Content-Type': 'application/json' }
      });

      console.log("✅ API Response:", response.data);
      
      // Create comprehensive result data for gallery and sharing
      const resultData = {
        result_url: response.data.result_url,
        person_url: personImage,
        clothing_url: clothingImage,
        color: clothingColor,
        type: clothingType,
        gender: clothingGender,
        result_id: response.data.result_id,
        timestamp: new Date().toISOString(),
        result_type: 'real'
      };
      
      // Store in real result state
      setRealResult(resultData.result_url);
      setRealResultData(resultData);
      setActiveResultType('real');
      setMessage('🎉 Your virtual try-on is ready!');
      
      // Complete all stages when done
      setProcessingStage(totalStages);
      setTimeout(() => setProcessingStage(0), 1000);
      
    } catch (error) {
      console.error("❌ API Error:", error);
      console.error("❌ Error response:", error.response?.data);
      
      if (error.response?.data?.error) {
        setError(`Error during virtual try-on: ${error.response.data.error}`);
      } else {
        setError(`Error during virtual try-on: ${error.message}`);
      }
      
      setProcessingStage(0);
    } finally {
      setLoading(false);
      clearInterval(stageInterval);
    }
  };

  const handleQuickTest = async () => {
    console.log("⚡ DEMO VTON BUTTON CLICKED");
    
    const testPersonUrl = 'https://i.ibb.co/tMnDR93L/test-person-jpg.jpg';
    const testShirtUrl = 'https://i.ibb.co/pj2YbbMs/test-shirt-jpg.jpg';

    setQuickTestPersonImage(testPersonUrl);
    setQuickTestClothingImage(testShirtUrl);
    setShowQuickTestInputs(true);
    setTestMode(true);
    
    setLoading(true);
    setError(null);
    setMessage('Processing demo virtual try-on...');

    try {
      const response = await axios.post(API_URL + '/quick-test');
      console.log("✅ Quick Test Response:", response.data);
      
      // Create demo result data
      const demoData = {
        result_url: response.data.result_url,
        person_url: testPersonUrl,
        clothing_url: testShirtUrl,
        color: '#4A90E2', // Demo color
        type: 'tshirt',
        gender: 'men',
        result_id: `demo_${Date.now()}`,
        timestamp: new Date().toISOString(),
        result_type: 'demo'
      };
      
      // Store in demo result state
      setDemoResult(demoData.result_url);
      setDemoResultData(demoData);
      setActiveResultType('demo');
      setMessage('✅ Demo virtual try-on completed! Upload your own images for a personalized try-on.');
      
      if (response.data.input_images) {
        setQuickTestPersonImage(response.data.input_images.person);
        setQuickTestClothingImage(response.data.input_images.clothing);
      }
    } catch (error) {
      console.error("❌ Quick Test Error:", error);
      setError(`Error during demo: ${error.message}`);
    } finally {
      setLoading(false);
    }
  };

  const resetAll = () => {
    console.log("🔄 Resetting all state");
    
    setPersonImage(null);
    setClothingImage(null);
    setDemoResult(null);
    setDemoResultData(null);
    setRealResult(null);
    setRealResultData(null);
    setActiveResultType(null);
    setError(null);
    setMessage('');
    setQuickTestPersonImage('');
    setQuickTestClothingImage('');
    setShowQuickTestInputs(false);
    setTestMode(false);
    setUploadProgress({ person: 0, clothing: 0 });
    setLoading(false);
    setClothingColor(null);
    setClothingFeatures(null);
    setClothingType(null);
    setClothingGender(null);
    setFormatError(null);
    setFormatErrorType('');
  };

  const switchResultView = (type) => {
    if ((type === 'demo' && demoResult) || (type === 'real' && realResult)) {
      setActiveResultType(type);
    }
  };

  // Result Display Component
  const ResultDisplay = () => {
    const currentResult = getActiveResult();
    const currentResultData = getActiveResultData();
    
    if (!currentResult) return null;

    const isDemo = activeResultType === 'demo';
    
    return (
      <>
        <div className={`result-section ${isDemo ? 'demo-result' : 'real-result'}`}>
          <div className="result-header">
            <h2>
              {isDemo ? '📱 Sample Virtual Try-On' : '✨ Your Virtual Try-On Result'}
              <span className={`result-badge ${isDemo ? 'demo-badge' : 'real-badge'}`}>
                {isDemo ? 'DEMO' : 'REAL'}
              </span>
            </h2>
            
            {/* Result Switcher - Show if both demo and real results exist */}
            {(demoResult && realResult) && (
              <div className="result-switcher">
                <button 
                  className={`switcher-btn ${activeResultType === 'demo' ? 'active' : ''}`}
                  onClick={() => switchResultView('demo')}
                >
                  📱 Demo
                </button>
                <button 
                  className={`switcher-btn ${activeResultType === 'real' ? 'active' : ''}`}
                  onClick={() => switchResultView('real')}
                >
                  ✨ Your Result
                </button>
              </div>
            )}
          </div>
          
          {isDemo && (
            <div className="demo-notice">
              <div className="notice-icon">ℹ️</div>
              <div className="notice-content">
                <strong>This is a sample result</strong>
                <p>Upload your own person and clothing images above to see your personal virtual try-on!</p>
              </div>
            </div>
          )}
          
          <div className="result-image-container">
            <img src={currentResult} alt={isDemo ? "Demo try-on result" : "Your try-on result"} className="result-image" />
          </div>
          
          {currentResultData && currentResultData.result_id && (
            <div className="result-actions">
              <a
                href={`${API_URL}/download/${currentResultData.result_id}`}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-download"
              >
                ⬇️ Download {isDemo ? 'Sample' : 'Result'}
              </a>
            </div>
          )}
        </div>

        {/* ==================== SOCIAL SHARING COMPONENT ==================== */}
        <SocialSharing 
          imageUrl={currentResult}
          title={isDemo ? "Check out this AI virtual try-on demo!" : "Check out my AI-generated virtual try-on!"}
          description={isDemo 
            ? "Created with AI Fashion Studio - Demo version. Try your own images!"
            : `Created with AI Fashion Studio. I tried on a ${clothingType || 'clothing item'} in ${clothingColor || 'this color'}!`
          }
          hashtags={['AIFashion', 'VirtualTryOn', 'AI', isDemo ? 'Demo' : clothingType, 'FashionTech']}
        />

        {/* ==================== RESULT GALLERY COMPONENT ==================== */}
        {!isDemo && currentResultData && <ResultGallery currentResult={currentResultData} />}

        {/* Enhanced Recommendation Section */}
        <div className="recommendation-full">
          <div className="analysis-summary">
            <strong>🎯 {isDemo ? 'Demo Analysis' : 'Enhanced Recommendations'}</strong>
            <div className="analysis-summary-details">
              {clothingColor && (
                <div className="analysis-summary-item">
                  <div 
                    className="color-swatch-small"
                    style={{ backgroundColor: clothingColor }}
                  />
                  <span><strong>Color:</strong> {clothingColor}</span>
                </div>
              )}
              {clothingType && <div className="analysis-summary-item"><strong>Type:</strong> {clothingType}</div>}
              {clothingGender && <div className="analysis-summary-item"><strong>Gender:</strong> {clothingGender}</div>}
            </div>
          </div>
          
          <RecommendationSection 
            clothingColor={clothingColor || '#FFC0CB'}
            clothingType={clothingType}
            clothingGender={clothingGender}
            personImage={personImage}
          />
        </div>
      </>
    );
  };

  return (
    <div className="virtual-try-on-container">
      <FormatGuide />
      
      <div className="upload-section">
        <div className="upload-card">
          <h2>👤 Upload Person Image</h2>
          <input
            type="file"
            accept="image/*"
            onChange={(e) => handleFileChange(e, 'person')}
            disabled={loading}
          />
          {uploadProgress.person > 0 && uploadProgress.person < 100 && (
            <div className="progress-bar">
              <div className="progress-fill" style={{ width: uploadProgress.person + '%' }}>
                {uploadProgress.person}%
              </div>
            </div>
          )}
          {personImage && (
            <div className="image-preview">
              <img src={personImage} alt="Person preview" />
              <p>✅ Person image ready</p>
            </div>
          )}
        </div>

        <div className="upload-card">
          <h2>👕 Upload Clothing Image</h2>
          <input
            type="file"
            accept="image/*"
            onChange={(e) => handleFileChange(e, 'clothing')}
            disabled={loading}
          />
          {uploadProgress.clothing > 0 && uploadProgress.clothing < 100 && (
            <div className="progress-bar">
              <div className="progress-fill" style={{ width: uploadProgress.clothing + '%' }}>
                {uploadProgress.clothing}%
              </div>
            </div>
          )}
          {clothingImage && (
            <div className="image-preview">
              <img src={clothingImage} alt="Clothing preview" />
              <p>✅ Clothing image ready</p>
              {clothingColor && (
                <div className="color-info">
                  <small>🎨 Color: {clothingColor}</small>
                  {clothingType && <small> | Type: {clothingType}</small>}
                  {clothingGender && <small> | Gender: {clothingGender}</small>}
                </div>
              )}
            </div>
          )}
        </div>
      </div>

      <div className="action-buttons">
        <button
          onClick={handleVirtualTryOn}
          disabled={loading || (!personImage && !clothingImage)}
          className="btn-primary"
        >
          {loading ? 'Processing...' : '🎨 Generate Virtual Try-On'}
        </button>
        
        <button
          onClick={handleQuickTest}
          disabled={loading}
          className="btn-secondary"
        >
          ⚡ Quick Test (Demo)
        </button>
        
        <button onClick={resetAll} className="btn-reset">
          🔄 Reset All
        </button>
      </div>

      {message && <div className="message">{message}</div>}
      {error && <div className="error">{error}</div>}

      {/* Format Error Modal */}
      <FormatErrorModal 
        error={formatError} 
        format={formatErrorType} 
        onClose={() => {
          setFormatError(null);
          setFormatErrorType('');
        }}
      />

      {showQuickTestInputs && testMode && (
        <div className="quick-test-section">
          <h3>🔍 Demo Inputs</h3>
          <div className="input-images-container">
            <div className="input-image-card">
              <h4>Demo Person Image</h4>
              <img
                src={quickTestPersonImage}
                alt="Demo person"
                className="input-preview"
              />
            </div>
            <div className="input-image-card">
              <h4>Demo Clothing Image</h4>
              <img
                src={quickTestClothingImage}
                alt="Demo clothing"
                className="input-preview"
              />
            </div>
          </div>
        </div>
      )}

      {/* Show recommendations as soon as clothing is analyzed */}
      {(clothingColor || clothingType || clothingGender) && !getActiveResult() && (
        <div className="recommendation-preview">
          <h3 className="recommendation-preview-title">
            <span>🎯</span>
            Enhanced Recommendations Available
          </h3>
          <p className="recommendation-preview-text">
            Clothing analyzed! View recommendations while AI processes try-on...
          </p>
          
          <div className="analysis-results">
            <strong>📊 Analysis Results:</strong>
            <div className="analysis-details">
              {clothingColor && (
                <div className="analysis-item">
                  <div 
                    className="color-swatch"
                    style={{ backgroundColor: clothingColor }}
                  />
                  <span><strong>Color:</strong> {clothingColor}</span>
                </div>
              )}
              {clothingType && <div className="analysis-item"><strong>Type:</strong> {clothingType}</div>}
              {clothingGender && <div className="analysis-item"><strong>Gender:</strong> {clothingGender}</div>}
            </div>
          </div>
          
          <RecommendationSection 
            clothingColor={clothingColor}
            clothingType={clothingType}
            clothingGender={clothingGender}
            personImage={personImage}
          />
        </div>
      )}

      {/* Display Result */}
      <ResultDisplay />

      {testMode && demoResult && (
        <div className="comparison-view">
          <h3>🔍 Demo Comparison View</h3>
          <div className="before-after">
            <div className="before-images">
              <div className="before-image">
                <img src={quickTestPersonImage} alt="Demo person" />
                <p>Demo Person</p>
              </div>
              <div className="before-image">
                <img src={quickTestClothingImage} alt="Demo clothing" />
                <p>Demo Clothing</p>
              </div>
            </div>
            <div className="arrow">➡️</div>
            <div className="after-image">
              <img src={demoResult} alt="Demo Result" />
              <p>AI Generated Try-On</p>
            </div>
          </div>
        </div>
      )}

      {/* Tips Section */}
      <div className="tips-section">
        <h3>💡 Tips for Best Results:</h3>
        <ul className="tips-list">
          <li>
            <strong>Name clothing files like:</strong> <code>mens_tshirt_red.jpg</code> or <code>womens_blouse_pink.jpg</code>
          </li>
          <li>
            <strong>Use clear images</strong> with solid backgrounds for best AI results
          </li>
          <li>
            <strong>Face forward</strong> in person images for realistic try-on
          </li>
          <li>
            <strong>AI processing takes 30-60 seconds</strong> - please be patient
          </li>
          <li>
            <strong>Try recommended items:</strong> Click "Try This" on any recommendation to try it instantly!
          </li>
        </ul>
      </div>

      {/* Enhanced Loading Overlay */}
      {loading && (
        <EnhancedLoading 
          currentStage={processingStage}
          totalStages={totalStages}
          message={activeResultType === 'demo' ? "AI is creating demo virtual try-on..." : "AI is creating your virtual try-on..."}
        />
      )}
    </div>
  );
};

export default VirtualTryOn;    