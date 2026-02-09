import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Helmet } from 'react-helmet';
import NavigationBar from '../../components/ui/NavigationBar';
import Button from '../../components/ui/Button';
import Icon from '../../components/AppIcon';
import UploadZone from './components/UploadZone';
import BackgroundSelector from './components/BackgroundSelector';
import UploadTips from './components/UploadTips';

const UploadPage = () => {
  const navigate = useNavigate();
  const [userPhoto, setUserPhoto] = useState(null);
  const [clothingItem, setClothingItem] = useState(null);
  const [selectedBackground, setSelectedBackground] = useState('white');
  const [userPhotoError, setUserPhotoError] = useState(null);
  const [clothingError, setClothingError] = useState(null);

  const handleUserPhotoSelect = (file, error) => {
    setUserPhoto(file);
    setUserPhotoError(error);
  };

  const handleClothingSelect = (file, error) => {
    setClothingItem(file);
    setClothingError(error);
  };

  const handleBackgroundChange = (backgroundId) => {
    setSelectedBackground(backgroundId);
  };

  const handleGenerateTryOn = () => {
    if (userPhoto && clothingItem) {
      navigate('/processing-page', {
        state: {
          userPhoto: userPhoto?.preview,
          clothingItem: clothingItem?.preview,
          background: selectedBackground
        }
      });
    }
  };

  const isGenerateDisabled = !userPhoto || !clothingItem || userPhotoError || clothingError;

  return (
    <>
      <Helmet>
        <title>Upload Photos - VirtualTryOn Studio</title>
        <meta 
          name="description" 
          content="Upload your photo and clothing item to start your virtual try-on experience with AI-powered visualization" 
        />
      </Helmet>
      <div className="min-h-screen bg-background">
        <NavigationBar />

        <main className="pt-20 pb-12 px-4 md:px-6 lg:px-8">
          <div className="max-w-[1400px] mx-auto">
            <div className="text-center mb-8 md:mb-12">
              <h1 className="text-3xl md:text-4xl lg:text-5xl font-heading font-semibold text-foreground mb-4">
                Upload Your Photos
              </h1>
              <p className="text-base md:text-lg text-muted-foreground max-w-2xl mx-auto">
                Upload a clear photo of yourself and the clothing item you want to try on. Our AI will create a realistic visualization in seconds.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 md:gap-8 mb-8">
              <UploadZone
                title="Your Photo"
                description="Upload a full-body photo with good lighting"
                icon="User"
                acceptedFormats="JPG, PNG, WEBP (Max 10MB)"
                onFileSelect={handleUserPhotoSelect}
                selectedFile={userPhoto}
                error={userPhotoError}
              />

              <UploadZone
                title="Clothing Item"
                description="Upload the garment you want to try on"
                icon="Shirt"
                acceptedFormats="JPG, PNG, WEBP (Max 10MB)"
                onFileSelect={handleClothingSelect}
                selectedFile={clothingItem}
                error={clothingError}
              />
            </div>

            <div className="mb-8">
              <BackgroundSelector
                selectedBackground={selectedBackground}
                onBackgroundChange={handleBackgroundChange}
              />
            </div>

            <div className="mb-8">
              <UploadTips />
            </div>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Button
                variant="outline"
                size="lg"
                iconName="ArrowLeft"
                iconPosition="left"
                onClick={() => navigate('/landing-page')}
                className="w-full sm:w-auto"
              >
                Back to Home
              </Button>

              <Button
                variant="default"
                size="lg"
                iconName="Sparkles"
                iconPosition="right"
                disabled={isGenerateDisabled}
                onClick={handleGenerateTryOn}
                className="w-full sm:w-auto"
              >
                Generate Try-On
              </Button>
            </div>

            {isGenerateDisabled && (userPhoto || clothingItem) && (
              <div className="mt-6 flex items-center justify-center space-x-2 text-muted-foreground">
                <Icon name="Info" size={16} />
                <p className="text-sm">
                  {!userPhoto && !clothingItem 
                    ? 'Please upload both photos to continue'
                    : !userPhoto 
                      ? 'Please upload your photo'
                      : !clothingItem 
                        ? 'Please upload a clothing item' :'Please fix the errors above'}
                </p>
              </div>
            )}
          </div>
        </main>

        <footer className="bg-card border-t border-border py-6 px-4 md:px-6 lg:px-8">
          <div className="max-w-[1400px] mx-auto">
            <div className="flex flex-col md:flex-row items-center justify-between space-y-4 md:space-y-0">
              <div className="flex items-center space-x-2">
                <Icon name="Sparkles" size={20} color="var(--color-primary)" />
                <span className="text-sm text-muted-foreground">
                  © {new Date()?.getFullYear()} VirtualTryOn Studio. All rights reserved.
                </span>
              </div>
              <div className="flex items-center space-x-6">
                <a 
                  href="#privacy" 
                  className="text-sm text-muted-foreground hover:text-foreground transition-colors duration-base"
                >
                  Privacy Policy
                </a>
                <a 
                  href="#terms" 
                  className="text-sm text-muted-foreground hover:text-foreground transition-colors duration-base"
                >
                  Terms of Service
                </a>
                <a 
                  href="#support" 
                  className="text-sm text-muted-foreground hover:text-foreground transition-colors duration-base"
                >
                  Support
                </a>
              </div>
            </div>
          </div>
        </footer>
      </div>
    </>
  );
};

export default UploadPage;