import React from "react";
import { BrowserRouter, Routes as RouterRoutes, Route } from "react-router-dom";
import ScrollToTop from "components/ScrollToTop";
import ErrorBoundary from "components/ErrorBoundary";
import NotFound from "pages/NotFound";
import ResultsPage from './pages/results-page';
import ProcessingPage from './pages/processing-page';
import LandingPage from './pages/landing-page';
import UploadPage from './pages/upload-page';
import ProfileSettings from './pages/profile-settings';
import MyCloset from './pages/my-closet';

const Routes = () => {
  return (
    <BrowserRouter>
      <ErrorBoundary>
      <ScrollToTop />
      <RouterRoutes>
        {/* Define your route here */}
        <Route path="/" element={<LandingPage />} />
        <Route path="/results-page" element={<ResultsPage />} />
        <Route path="/processing-page" element={<ProcessingPage />} />
        <Route path="/landing-page" element={<LandingPage />} />
        <Route path="/upload-page" element={<UploadPage />} />
        <Route path="/profile-settings" element={<ProfileSettings />} />
        <Route path="/my-closet" element={<MyCloset />} />
        <Route path="*" element={<NotFound />} />
      </RouterRoutes>
      </ErrorBoundary>
    </BrowserRouter>
  );
};

export default Routes;
