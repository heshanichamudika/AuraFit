import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import NavigationBar from '../../components/ui/NavigationBar';
import { useToast } from '../../components/ui/ToastNotification';
import AccountSettingsCard from './components/AccountSettingsCard';
import StylePreferencesCard from './components/StylePreferencesCard';
import SizeInformationCard from './components/SizeInformationCard';
import TryOnHistoryCard from './components/TryOnHistoryCard';
import NotificationPreferencesCard from './components/NotificationPreferencesCard';
import PrivacySettingsCard from './components/PrivacySettingsCard';
import DarkModeToggleCard from './components/DarkModeToggleCard';

const ProfileSettings = () => {
  const navigate = useNavigate();
  const { showToast } = useToast();

  const [userEmail, setUserEmail] = useState('sarah.johnson@email.com');
  const [selectedStyles, setSelectedStyles] = useState(['casual', 'bohemian']);
  const [sizeInfo, setSizeInfo] = useState({
    tops: 'm',
    bottoms: 'm',
    dresses: 'm',
    outerwear: 'l'
  });
  const [notificationPreferences, setNotificationPreferences] = useState({
    newFeatures: true,
    styleRecommendations: true,
    accountSecurity: true,
    weeklyDigest: false,
    promotions: false
  });
  const [privacySettings, setPrivacySettings] = useState({
    dataCollection: true,
    personalizedAds: true,
    shareWithPartners: false,
    publicProfile: false
  });

  const tryOnHistory = [
  {
    id: 1,
    garmentName: 'Floral Summer Dress',
    thumbnail: "https://images.unsplash.com/photo-1564027695807-3721870e7ac8",
    thumbnailAlt: 'Elegant floral summer dress with pink and white patterns on light background',
    date: new Date(2025, 11, 26, 14, 30),
    fitScore: 92,
    background: 'outdoor'
  },
  {
    id: 2,
    garmentName: 'Classic Denim Jacket',
    thumbnail: "https://img.rocket.new/generatedImages/rocket_gen_img_14e979a36-1764650961060.png",
    thumbnailAlt: 'Classic blue denim jacket with button closure and chest pockets on white background',
    date: new Date(2025, 11, 26, 10, 15),
    fitScore: 88,
    background: 'white'
  },
  {
    id: 3,
    garmentName: 'Striped Cotton T-Shirt',
    thumbnail: "https://img.rocket.new/generatedImages/rocket_gen_img_16cd2cdc1-1765541081006.png",
    thumbnailAlt: 'Casual striped cotton t-shirt with navy and white horizontal stripes on gray background',
    date: new Date(2025, 11, 25, 16, 45),
    fitScore: 95,
    background: 'gray'
  },
  {
    id: 4,
    garmentName: 'Bohemian Maxi Skirt',
    thumbnail: "https://img.rocket.new/generatedImages/rocket_gen_img_1ae2f672d-1764678418111.png",
    thumbnailAlt: 'Flowing bohemian maxi skirt with colorful ethnic patterns and embroidered details on outdoor setting',
    date: new Date(2025, 11, 24, 11, 20),
    fitScore: 90,
    background: 'outdoor'
  },
  {
    id: 5,
    garmentName: 'Formal Blazer',
    thumbnail: "https://img.rocket.new/generatedImages/rocket_gen_img_15f3767ae-1764657201731.png",
    thumbnailAlt: 'Professional black formal blazer with notched lapels and single button closure on white background',
    date: new Date(2025, 11, 23, 9, 0),
    fitScore: 87,
    background: 'indoor'
  }];


  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const handleUpdateEmail = (newEmail) => {
    setUserEmail(newEmail);
    showToast('Email address updated successfully', 'success');
  };

  const handleUpdatePassword = () => {
    showToast('Password changed successfully', 'success');
  };

  const handleUpdateStyles = (newStyles) => {
    setSelectedStyles(newStyles);
    showToast('Style preferences saved successfully', 'success');
  };

  const handleUpdateSizes = (newSizes) => {
    setSizeInfo(newSizes);
    showToast('Size information updated successfully', 'success');
  };

  const handleUpdateNotifications = (newPreferences) => {
    setNotificationPreferences(newPreferences);
    showToast('Notification preferences saved', 'success');
  };

  const handleUpdatePrivacy = (newSettings) => {
    setPrivacySettings(newSettings);
    showToast('Privacy settings updated successfully', 'success');
  };

  const handleViewResult = (id) => {
    navigate('/results-page', { state: { historyId: id } });
  };

  const handleDeleteHistoryItem = (id) => {
    showToast('Try-on deleted from history', 'success', 3000, {
      label: 'Undo',
      onClick: () => {
        showToast('Try-on restored', 'info');
      }
    });
  };

  return (
    <div className="min-h-screen bg-background">
      <NavigationBar />

      <main className="pt-24 pb-12 px-4 md:px-6 lg:px-8">
        <div className="max-w-[1400px] mx-auto">
          <div className="mb-8 md:mb-12">
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-heading font-semibold text-foreground mb-3">
              Profile Settings
            </h1>
            <p className="text-base md:text-lg text-muted-foreground">
              Manage your account, preferences, and privacy settings
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 md:gap-8">
            <div className="space-y-6 md:space-y-8">
              <AccountSettingsCard
                userEmail={userEmail}
                onUpdateEmail={handleUpdateEmail}
                onUpdatePassword={handleUpdatePassword} />


              <StylePreferencesCard
                selectedStyles={selectedStyles}
                onUpdateStyles={handleUpdateStyles} />


              <SizeInformationCard
                sizeInfo={sizeInfo}
                onUpdateSizes={handleUpdateSizes} />

            </div>

            <div className="space-y-6 md:space-y-8">
              <DarkModeToggleCard />

              <NotificationPreferencesCard
                preferences={notificationPreferences}
                onUpdatePreferences={handleUpdateNotifications} />


              <PrivacySettingsCard
                privacySettings={privacySettings}
                onUpdatePrivacy={handleUpdatePrivacy} />

            </div>
          </div>

          <div className="mt-6 md:mt-8">
            <TryOnHistoryCard
              history={tryOnHistory}
              onViewResult={handleViewResult}
              onDeleteItem={handleDeleteHistoryItem} />

          </div>
        </div>
      </main>
    </div>);

};

export default ProfileSettings;