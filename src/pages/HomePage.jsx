import React from 'react';
import { Navigate } from 'react-router-dom';
import PdfHomeScreen from '../components/home/PdfHomeScreen';
import { useAuth } from '../context/AuthContext';
import { isValidThemeId, resolveOnboardingRoute } from '../themes/themesConfig';

export default function HomePage() {
  const { isAuthenticated, authLoading, profile } = useAuth();

  if (!authLoading && isAuthenticated && profile && !isValidThemeId(profile.theme)) {
    return <Navigate to={resolveOnboardingRoute(profile)} replace />;
  }

  return <PdfHomeScreen />;
}
