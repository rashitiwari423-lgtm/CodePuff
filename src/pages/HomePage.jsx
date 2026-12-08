import React from 'react';
import { Navigate } from 'react-router-dom';
import FantasyHeroScene from '../components/home/FantasyHeroScene';
import { useAuth } from '../context/AuthContext';
import { isValidThemeId } from '../themes/themesConfig';

export default function HomePage() {
  const { isAuthenticated, authLoading, profile } = useAuth();

  if (!authLoading && isAuthenticated && profile && !isValidThemeId(profile.theme)) {
    return <Navigate to="/choose-theme" replace />;
  }

  return (
    <div className="wp-themed-page-bg min-h-screen w-full overflow-x-hidden bg-[#F7ECFC] text-[#45315D]">
      <FantasyHeroScene />
    </div>
  );
}
