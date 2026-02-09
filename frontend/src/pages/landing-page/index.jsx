import React, { useEffect } from 'react';
import NavigationBar from '../../components/ui/NavigationBar';
import HeroSection from './components/HeroSection';
import ProcessSteps from './components/ProcessSteps';
import DemoGallery from './components/DemoGallery';
import TrustSignals from './components/TrustSignals';
import CTASection from './components/CTASection';
import Footer from './components/Footer';

const LandingPage = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen bg-background">
      <NavigationBar />
      
      <main className="pt-16">
        <HeroSection />
        <ProcessSteps />
        <DemoGallery />
        <TrustSignals />
        <CTASection />
      </main>

      <Footer />
    </div>
  );
};

export default LandingPage;