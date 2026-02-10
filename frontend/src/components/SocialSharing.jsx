// frontend/src/components/SocialSharing.jsx
import React, { useState } from 'react';
import './SocialSharing.css';

const SocialSharing = ({ 
  imageUrl, 
  title = "Check out my AI-generated virtual try-on!",
  description = "Created with AI Fashion Studio - try it yourself!",
  hashtags = ["AIFashion", "VirtualTryOn", "AI"]
}) => {
  const [copied, setCopied] = useState(false);
  const [showSharingOptions, setShowSharingOptions] = useState(false);
  const [customMessage, setCustomMessage] = useState(title);

  // Generate share URLs
  const shareUrl = encodeURIComponent(window.location.href);
  const shareText = encodeURIComponent(`${customMessage} ${description}`);
  const shareHashtags = encodeURIComponent(hashtags.join(','));

  const shareLinks = {
    facebook: `https://www.facebook.com/sharer/sharer.php?u=${shareUrl}`,
    twitter: `https://twitter.com/intent/tweet?text=${shareText}&url=${shareUrl}&hashtags=${shareHashtags}`,
    whatsapp: `https://wa.me/?text=${shareText}%20${shareUrl}`,
    linkedin: `https://www.linkedin.com/sharing/share-offsite/?url=${shareUrl}`,
    pinterest: `https://pinterest.com/pin/create/button/?url=${shareUrl}&media=${encodeURIComponent(imageUrl)}&description=${shareText}`,
    reddit: `https://www.reddit.com/submit?url=${shareUrl}&title=${shareText}`
  };

  const handleShare = (platform) => {
    if (platform === 'copy') {
      navigator.clipboard.writeText(`${customMessage}\n${window.location.href}`)
        .then(() => {
          setCopied(true);
          setTimeout(() => setCopied(false), 2000);
        })
        .catch(err => console.error('Copy failed:', err));
      return;
    }
    
    if (platform === 'download') {
      const link = document.createElement('a');
      link.href = imageUrl;
      link.download = `ai-fashion-tryon-${Date.now()}.jpg`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      return;
    }

    window.open(shareLinks[platform], '_blank', 'width=600,height=400');
  };

  const handleEmailShare = () => {
    const subject = encodeURIComponent("My AI Fashion Try-On Result");
    const body = encodeURIComponent(`${customMessage}\n\n${description}\n\n${window.location.href}`);
    window.location.href = `mailto:?subject=${subject}&body=${body}`;
  };

  const generateWatermarkedImage = () => {
    return new Promise((resolve) => {
      const canvas = document.createElement('canvas');
      const ctx = canvas.getContext('2d');
      const img = new Image();
      
      img.crossOrigin = 'anonymous';
      img.onload = () => {
        canvas.width = img.width;
        canvas.height = img.height;
        
        // Draw original image
        ctx.drawImage(img, 0, 0);
        
        // Add watermark
        ctx.fillStyle = 'rgba(0, 0, 0, 0.7)';
        ctx.font = 'bold 24px Arial';
        ctx.textAlign = 'center';
        ctx.fillText('AI Fashion Studio', canvas.width / 2, canvas.height - 40);
        ctx.font = '16px Arial';
        ctx.fillText('Generated with AI', canvas.width / 2, canvas.height - 15);
        
        // Add logo
        ctx.font = '32px Arial';
        ctx.fillText('👕', 40, 40);
        
        resolve(canvas.toDataURL('image/jpeg'));
      };
      
      img.src = imageUrl;
    });
  };

  const handleDownloadWithWatermark = async () => {
    const watermarkedImage = await generateWatermarkedImage();
    const link = document.createElement('a');
    link.href = watermarkedImage;
    link.download = `ai-fashion-watermarked-${Date.now()}.jpg`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="social-sharing">
      <div className="sharing-header">
        <h3 className="sharing-title">✨ Share Your Creation</h3>
        <p className="sharing-subtitle">Show off your AI-generated fashion to the world!</p>
      </div>

      {/* Preview */}
      <div className="share-preview">
        <div className="preview-image">
          <img src={imageUrl} alt="Try-on result" />
          <div className="preview-watermark">AI Fashion Studio</div>
        </div>
        <div className="preview-info">
          <div className="preview-title">Your Try-On Result</div>
          <textarea
            className="custom-message"
            value={customMessage}
            onChange={(e) => setCustomMessage(e.target.value)}
            placeholder="Add a custom message..."
            rows={3}
          />
          <div className="hashtags">
            {hashtags.map((tag, index) => (
              <span key={index} className="hashtag">#{tag}</span>
            ))}
          </div>
        </div>
      </div>

      {/* Quick Share Buttons */}
      <div className="quick-share">
        <h4 className="quick-share-title">Quick Share</h4>
        <div className="share-buttons-grid">
          <button 
            className="share-btn facebook"
            onClick={() => handleShare('facebook')}
            title="Share on Facebook"
          >
            <span className="share-icon">f</span>
            <span className="share-label">Facebook</span>
          </button>
          
          <button 
            className="share-btn twitter"
            onClick={() => handleShare('twitter')}
            title="Share on Twitter"
          >
            <span className="share-icon">𝕏</span>
            <span className="share-label">Twitter</span>
          </button>
          
          <button 
            className="share-btn whatsapp"
            onClick={() => handleShare('whatsapp')}
            title="Share on WhatsApp"
          >
            <span className="share-icon">WA</span>
            <span className="share-label">WhatsApp</span>
          </button>
          
          <button 
            className="share-btn instagram"
            onClick={() => setShowSharingOptions(true)}
            title="Save for Instagram"
          >
            <span className="share-icon">📷</span>
            <span className="share-label">Instagram</span>
          </button>
          
          <button 
            className="share-btn copy"
            onClick={() => handleShare('copy')}
            title="Copy link"
          >
            <span className="share-icon">{copied ? '✓' : '🔗'}</span>
            <span className="share-label">{copied ? 'Copied!' : 'Copy Link'}</span>
          </button>
          
          <button 
            className="share-btn download"
            onClick={() => handleShare('download')}
            title="Download image"
          >
            <span className="share-icon">⬇️</span>
            <span className="share-label">Download</span>
          </button>
        </div>
      </div>

      {/* More Options */}
      <div className="more-options">
        <button 
          className="toggle-options"
          onClick={() => setShowSharingOptions(!showSharingOptions)}
        >
          {showSharingOptions ? '▲ Fewer Options' : '▼ More Sharing Options'}
        </button>
        
        {showSharingOptions && (
          <div className="additional-options">
            <div className="options-grid">
              <button 
                className="option-btn linkedin"
                onClick={() => handleShare('linkedin')}
              >
                <span className="option-icon">in</span>
                LinkedIn
              </button>
              
              <button 
                className="option-btn pinterest"
                onClick={() => handleShare('pinterest')}
              >
                <span className="option-icon">P</span>
                Pinterest
              </button>
              
              <button 
                className="option-btn reddit"
                onClick={() => handleShare('reddit')}
              >
                <span className="option-icon">r</span>
                Reddit
              </button>
              
              <button 
                className="option-btn email"
                onClick={handleEmailShare}
              >
                <span className="option-icon">✉️</span>
                Email
              </button>
              
              <button 
                className="option-btn watermark"
                onClick={handleDownloadWithWatermark}
              >
                <span className="option-icon">🖼️</span>
                Watermarked
              </button>
              
              <button 
                className="option-btn embed"
                onClick={() => alert('Embed code:\n' + `<img src="${imageUrl}" alt="AI Fashion Try-On" />`)}
              >
                <span className="option-icon">&lt;/&gt;</span>
                Embed Code
              </button>
            </div>
            
            <div className="share-stats">
              <div className="stat">
                <div className="stat-value">2.5k+</div>
                <div className="stat-label">Shared this week</div>
              </div>
              <div className="stat">
                <div className="stat-value">98%</div>
                <div className="stat-label">Positive feedback</div>
              </div>
              <div className="stat">
                <div className="stat-value">#1</div>
                <div className="stat-label">Trending tag</div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Sharing Tips - Simplest Version */}
<div className="sharing-tips">
  <h4 className="tips-title">💡 Sharing Tips</h4>
  <div className="simple-tips">
    <p>• Add your own fashion story to the caption</p>
    <p>• Tag @aifashionstudio for a feature</p>
    <p>• Use #AIFashion to join our community</p>
    <p>• Share your process - upload your original photo too!</p>
  </div>
</div>
    </div>
  );
};

export default SocialSharing;