import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import NavigationBar from '../../components/ui/NavigationBar';
import { ToastProvider, useToast } from '../../components/ui/ToastNotification';
import ComparisonSlider from './components/ComparisonSlider';
import FitScoreCard from './components/FitScoreCard';
import RecommendationsSection from './components/RecommendationsSection';
import ActionButtons from './components/ActionButtons';
import Icon from '../../components/AppIcon';

const ResultsPageContent = () => {
  const navigate = useNavigate();
  const { showToast } = useToast();
  const [isLoading, setIsLoading] = useState(true);

  const mockResultData = {
    beforeImage: "https://images.unsplash.com/photo-1687757660301-7aac1198ed63",
    beforeImageAlt: "Young woman with long brown hair wearing casual white t-shirt standing against plain white background in natural lighting",
    afterImage: "https://img.rocket.new/generatedImages/rocket_gen_img_1d6185dcb-1763301626674.png",
    afterImageAlt: "Same young woman now wearing elegant burgundy blazer over white shirt with confident professional styling against white background",
    fitScore: 88,
    analysis: [
    { positive: true, text: "Perfect shoulder alignment with your body structure" },
    { positive: true, text: "Sleeve length matches your arm proportions ideally" },
    { positive: true, text: "Waist fit complements your body shape beautifully" },
    { positive: false, text: "Consider sizing up for more relaxed fit in chest area" }]

  };

  const mockRecommendations = [
  {
    id: 1,
    name: "Classic White Button-Down Shirt",
    category: "Formal Tops",
    image: "https://img.rocket.new/generatedImages/rocket_gen_img_16b98575b-1764770491902.png",
    imageAlt: "Crisp white cotton button-down dress shirt with collar and long sleeves laid flat on wooden surface",
    price: 49.99,
    rating: 4.8,
    isNew: true
  },
  {
    id: 2,
    name: "Tailored Black Trousers",
    category: "Formal Bottoms",
    image: "https://img.rocket.new/generatedImages/rocket_gen_img_1ebabf306-1763298945460.png",
    imageAlt: "Professional black tailored dress trousers with straight leg cut hanging on wooden hanger against neutral background",
    price: 79.99,
    rating: 4.6,
    isNew: false
  },
  {
    id: 3,
    name: "Silk Scarf - Burgundy Pattern",
    category: "Accessories",
    image: "https://img.rocket.new/generatedImages/rocket_gen_img_1f194935f-1764716646128.png",
    imageAlt: "Luxurious burgundy silk scarf with geometric pattern draped elegantly showing rich texture and sheen",
    price: 34.99,
    rating: 4.9,
    isNew: true
  },
  {
    id: 4,
    name: "Leather Ankle Boots",
    category: "Footwear",
    image: "https://images.unsplash.com/photo-1643226354613-260043e30011",
    imageAlt: "Brown leather ankle boots with low heel and side zipper displayed on white background showing quality craftsmanship",
    price: 129.99,
    rating: 4.7,
    isNew: false
  },
  {
    id: 5,
    name: "Gold Chain Necklace",
    category: "Jewelry",
    image: "https://images.unsplash.com/photo-1708220040954-a89dd8317a9e",
    imageAlt: "Delicate gold chain necklace with minimalist pendant displayed on white jewelry stand showing elegant design",
    price: 89.99,
    rating: 4.8,
    isNew: true
  },
  {
    id: 6,
    name: "Structured Leather Handbag",
    category: "Bags",
    image: "https://images.unsplash.com/photo-1713425886495-8243c9933b00",
    imageAlt: "Burgundy structured leather handbag with gold hardware and shoulder strap photographed against clean white background",
    price: 159.99,
    rating: 4.9,
    isNew: false
  }];


  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 1000);

    return () => clearTimeout(timer);
  }, []);

  const handleDownload = (quality) => {
    showToast(`Downloading image in ${quality} quality...`, 'success');
    setTimeout(() => {
      showToast('Image downloaded successfully!', 'success');
    }, 2000);
  };

  const handleSave = () => {
    showToast('Saved to your closet successfully!', 'success', 4000, {
      label: 'View Closet',
      onClick: () => navigate('/my-closet')
    });
  };

  const handleTryAnother = () => {
    navigate('/upload-page');
  };

  const handleShare = (platform) => {
    showToast(`Sharing to ${platform}...`, 'info');
  };

  const handleSelectRecommendation = (item) => {
    showToast(`Selected ${item?.name}. Try it on?`, 'info', 5000, {
      label: 'Try On',
      onClick: () => navigate('/upload-page')
    });
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background">
        <NavigationBar />
        <div className="pt-16">
          <div className="max-w-[1400px] mx-auto px-4 md:px-6 lg:px-8 py-8 md:py-12">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 md:gap-8">
              <div className="space-y-4">
                <div className="skeleton w-full aspect-[3/4] rounded-lg" />
              </div>
              <div className="space-y-4">
                <div className="skeleton h-64 rounded-lg" />
                <div className="skeleton h-48 rounded-lg" />
              </div>
            </div>
          </div>
        </div>
      </div>);

  }

  return (
    <div className="min-h-screen bg-background">
      <NavigationBar />
      <div className="pt-16">
        <div className="max-w-[1400px] mx-auto px-4 md:px-6 lg:px-8 py-8 md:py-12 lg:py-16">
          <div className="mb-8 md:mb-12">
            <div className="flex items-center space-x-3 mb-3">
              <div className="w-10 h-10 md:w-12 md:h-12 bg-success/10 rounded-full flex items-center justify-center">
                <Icon name="CheckCircle2" size={24} color="var(--color-success)" />
              </div>
              <h1 className="text-2xl md:text-3xl lg:text-4xl font-heading font-semibold text-foreground">
                Your Virtual Try-On Results
              </h1>
            </div>
            <p className="text-sm md:text-base text-muted-foreground ml-0 md:ml-[60px]">
              See how the outfit looks on you with AI-powered visualization
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 md:gap-8 lg:gap-12 mb-8 md:mb-12">
            <div className="space-y-6">
              <ComparisonSlider
                beforeImage={mockResultData?.beforeImage}
                beforeImageAlt={mockResultData?.beforeImageAlt}
                afterImage={mockResultData?.afterImage}
                afterImageAlt={mockResultData?.afterImageAlt} />

            </div>

            <div className="space-y-6">
              <FitScoreCard
                score={mockResultData?.fitScore}
                analysis={mockResultData?.analysis} />


              <ActionButtons
                onDownload={handleDownload}
                onSave={handleSave}
                onTryAnother={handleTryAnother}
                onShare={handleShare} />

            </div>
          </div>

          <RecommendationsSection
            recommendations={mockRecommendations}
            onSelectRecommendation={handleSelectRecommendation} />


          <div className="mt-8 md:mt-12 bg-primary/5 rounded-lg p-6 md:p-8 border border-primary/10">
            <div className="flex flex-col md:flex-row items-start md:items-center space-y-4 md:space-y-0 md:space-x-4">
              <div className="flex-shrink-0">
                <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center">
                  <Icon name="Info" size={24} color="var(--color-primary)" />
                </div>
              </div>
              <div className="flex-1">
                <h4 className="text-base md:text-lg font-heading font-semibold text-foreground mb-2">
                  How accurate is this?
                </h4>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Our AI technology analyzes body proportions, lighting, and fabric characteristics to create realistic visualizations. While highly accurate, actual fit may vary based on fabric stretch and personal preferences. We recommend checking size charts and reading reviews before purchasing.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
      <footer className="bg-card border-t border-border mt-12 md:mt-16">
        <div className="max-w-[1400px] mx-auto px-4 md:px-6 lg:px-8 py-8 md:py-12">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <Icon name="Sparkles" size={24} color="var(--color-primary)" />
                <span className="text-lg font-heading font-semibold text-foreground">
                  VirtualTryOn Studio
                </span>
              </div>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Experience the future of online shopping with AI-powered virtual try-on technology.
              </p>
            </div>

            <div>
              <h5 className="text-sm font-heading font-semibold text-foreground mb-4">
                Quick Links
              </h5>
              <ul className="space-y-2">
                <li>
                  <button
                    onClick={() => navigate('/landing-page')}
                    className="text-sm text-muted-foreground hover:text-foreground transition-colors duration-base">

                    Home
                  </button>
                </li>
                <li>
                  <button
                    onClick={() => navigate('/my-closet')}
                    className="text-sm text-muted-foreground hover:text-foreground transition-colors duration-base">

                    My Closet
                  </button>
                </li>
                <li>
                  <button
                    onClick={() => navigate('/profile-settings')}
                    className="text-sm text-muted-foreground hover:text-foreground transition-colors duration-base">

                    Profile
                  </button>
                </li>
              </ul>
            </div>

            <div>
              <h5 className="text-sm font-heading font-semibold text-foreground mb-4">
                Support
              </h5>
              <ul className="space-y-2">
                <li className="text-sm text-muted-foreground">Help Center</li>
                <li className="text-sm text-muted-foreground">Privacy Policy</li>
                <li className="text-sm text-muted-foreground">Terms of Service</li>
              </ul>
            </div>
          </div>

          <div className="mt-8 pt-8 border-t border-border text-center">
            <p className="text-sm text-muted-foreground">
              &copy; {new Date()?.getFullYear()} VirtualTryOn Studio. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>);

};

const ResultsPage = () => {
  return (
    <ToastProvider>
      <ResultsPageContent />
    </ToastProvider>);

};

export default ResultsPage;