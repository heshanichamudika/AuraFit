import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import NavigationBar from '../../components/ui/NavigationBar';
import LoadingSpinner from '../../components/ui/LoadingSpinner';
import ProcessingStages from './components/ProcessingStages';
import ProcessingTips from './components/ProcessingTips';
import CancelDialog from './components/CancelDialog';
import SecurityBadge from './components/SecurityBadge';
import { useToast } from '../../components/ui/ToastNotification';

const ProcessingPage = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { showToast } = useToast();
  
  const [progress, setProgress] = useState(0);
  const [currentStage, setCurrentStage] = useState(1);
  const [stageName, setStageName] = useState('Uploading');
  const [showCancelDialog, setShowCancelDialog] = useState(false);
  const [processingStartTime] = useState(Date.now());

  const uploadedData = location?.state || {
    userPhoto: null,
    clothingItem: null,
    background: 'White'
  };

  useEffect(() => {
    if (!uploadedData?.userPhoto || !uploadedData?.clothingItem) {
      showToast('Missing required images. Please upload both photos.', 'error');
      navigate('/upload-page');
      return;
    }

    const progressInterval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(progressInterval);
          return 100;
        }
        return prev + 1;
      });
    }, 300);

    return () => clearInterval(progressInterval);
  }, [uploadedData, navigate, showToast]);

  useEffect(() => {
    if (progress < 20) {
      setCurrentStage(1);
      setStageName('Uploading');
    } else if (progress < 80) {
      setCurrentStage(2);
      setStageName('AI Processing');
    } else if (progress < 100) {
      setCurrentStage(3);
      setStageName('Generating');
    } else {
      setTimeout(() => {
        const processingTime = Math.floor((Date.now() - processingStartTime) / 1000);
        showToast(`Try-on generated successfully in ${processingTime}s!`, 'success');
        navigate('/results-page', {
          state: {
            ...uploadedData,
            processingTime,
            fitScore: 92,
            generatedAt: new Date()?.toISOString()
          }
        });
      }, 500);
    }
  }, [progress, navigate, showToast, uploadedData, processingStartTime]);

  const handleCancelClick = () => {
    setShowCancelDialog(true);
  };

  const handleCancelConfirm = () => {
    showToast('Processing cancelled. Redirecting to upload page...', 'warning');
    setTimeout(() => {
      navigate('/upload-page');
    }, 1000);
  };

  const handleCancelClose = () => {
    setShowCancelDialog(false);
  };

  const processingTips = [
    'AI is analyzing your photo for the best fit',
    'Adjusting lighting and shadows for realistic results',
    'Mapping garment details to your body shape',
    'Fine-tuning colors and textures to match your skin tone',
    'Running quality checks for photorealistic output',
    'Almost there! Finalizing your virtual try-on'
  ];

  return (
    <div className="min-h-screen bg-background">
      <NavigationBar />
      <main className="pt-20 pb-12 px-4 md:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-8 md:mb-12">
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-heading font-semibold text-foreground mb-3 md:mb-4">
              Creating Your Virtual Try-On
            </h1>
            <p className="text-base md:text-lg text-muted-foreground max-w-2xl mx-auto">
              Our AI is working its magic to create a realistic visualization of how the clothing will look on you
            </p>
          </div>

          <ProcessingStages currentStage={currentStage} />

          <div className="flex flex-col items-center justify-center mb-8 md:mb-12">
            <LoadingSpinner
              progress={progress}
              stage={stageName}
              tips={processingTips}
              onCancel={handleCancelClick}
            />
          </div>

          <ProcessingTips />

          <div className="bg-card rounded-lg md:rounded-xl p-6 md:p-8 shadow-warm-sm mb-8">
            <div className="flex flex-col md:flex-row items-start md:items-center justify-between space-y-4 md:space-y-0">
              <div className="flex items-start space-x-4">
                <div className="flex-shrink-0 w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                  <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none">
                    <path
                      d="M12 2L2 7L12 12L22 7L12 2Z"
                      stroke="var(--color-primary)"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    <path
                      d="M2 17L12 22L22 17"
                      stroke="var(--color-primary)"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    <path
                      d="M2 12L12 17L22 12"
                      stroke="var(--color-primary)"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </div>
                <div>
                  <h3 className="text-base md:text-lg font-heading font-semibold text-foreground mb-1">
                    Processing Details
                  </h3>
                  <p className="text-sm md:text-base text-card-foreground">
                    Background: <span className="font-medium">{uploadedData?.background}</span>
                  </p>
                </div>
              </div>
              <div className="flex items-center space-x-2 text-sm text-muted-foreground data-text">
                <div className="w-2 h-2 bg-success rounded-full animate-pulse" />
                <span>Processing in real-time</span>
              </div>
            </div>
          </div>

          <SecurityBadge />
        </div>
      </main>
      <CancelDialog
        isOpen={showCancelDialog}
        onClose={handleCancelClose}
        onConfirm={handleCancelConfirm}
      />
    </div>
  );
};

export default ProcessingPage;