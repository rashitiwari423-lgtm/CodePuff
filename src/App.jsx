import React, { useEffect, useRef, useState } from 'react';
import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import { ThemeProvider } from './context/ThemeContext';
import { EquipmentProvider } from './context/EquipmentContext';
import { ToastProvider } from './context/ToastContext';
import { isValidThemeId, resolveOnboardingRoute } from './themes/themesConfig';
import HomePage from './pages/HomePage';
import CharacterSelectionPage from './pages/CharacterSelectionPage';
import ThemeSelectionPage from './pages/ThemeSelectionPage';
import MapPage from './pages/MapPage';
import LoginPage from './pages/LoginPage';
import SignupPage from './pages/SignupPage';
import LevelPage from './pages/LevelPage';
import RoundPage from './pages/RoundPage';
import CallBuddyPage from './pages/CallBuddyPage';
import WorldLevelsPage from './pages/WorldLevelsPage';
import SkillsPage from './pages/SkillsPage';
import RoomPage from './pages/RoomPage';
import ShopPage from './pages/ShopPage';
import ProfilePage from './pages/ProfilePage';
import QuestsPage from './pages/QuestsPage';
import BackpackPage from './pages/BackpackPage';
import AchievementsPage from './pages/AchievementsPage';
import BossBattlePage from './pages/BossBattlePage';
import CodeLabPage from './pages/CodeLabPage';
import AchievementUnlockPopup from './components/profile/AchievementUnlockPopup';
import LoadingScreen from './components/common/LoadingScreen';
import ErrorBoundary from './components/common/ErrorBoundary';
import { TinyBunnyIcon } from './components/common/GameIcon';

function ProtectedRoute({ children, allowWithoutTheme = false }) {
  const { isAuthenticated, authLoading, profile } = useAuth();

  if (authLoading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#F9F1FE] text-[#45315D]">
        <div className="flex items-center gap-3 rounded-full border-2 border-[#E6D8FA] bg-[#FFFDF9] px-5 py-2.5 shadow-sm">
          <TinyBunnyIcon className="h-7 w-7 animate-pulse" />
          <span className="font-[var(--font-display)] text-sm font-bold text-[#5B3E82]">
            Opening Puffland...
          </span>
        </div>
      </div>
    );
  }

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  if (!allowWithoutTheme && profile && !isValidThemeId(profile.theme)) {
    return <Navigate to={resolveOnboardingRoute(profile)} replace />;
  }

  return children;
}

function GlobalAchievementToast() {
  const { recentUnlockedAchievement, dismissUnlockedAchievement } = useAuth();
  return (
    <AchievementUnlockPopup
      achievement={recentUnlockedAchievement}
      onDismiss={dismissUnlockedAchievement}
    />
  );
}

function RouteErrorBoundary({ children }) {
  const { pathname } = useLocation();
  return <ErrorBoundary resetKey={pathname}>{children}</ErrorBoundary>;
}

function AppBootGate({ children }) {
  const { authLoading } = useAuth();
  const [progress, setProgress] = useState(0);
  const [isFadingOut, setIsFadingOut] = useState(false);
  const [showSplash, setShowSplash] = useState(true);
  const authReadyRef = useRef(!authLoading);

  useEffect(() => {
    authReadyRef.current = !authLoading;
  }, [authLoading]);

  useEffect(() => {
    const MIN_DURATION_MS = 1650;
    const FADE_DURATION_MS = 400;
    const startTime = performance.now();
    let finishStart = null;
    let rafId = null;
    let fadeTimer = null;
    let unmountTimer = null;

    const tick = (now) => {
      const elapsed = now - startTime;
      const baseRatio = Math.min(1, elapsed / MIN_DURATION_MS);
      // Ease-out curve toward 88% while waiting for timer & Firebase Auth
      const easedBase = (1 - Math.pow(1 - baseRatio, 2)) * 88;

      if (elapsed >= MIN_DURATION_MS && authReadyRef.current) {
        if (finishStart === null) {
          finishStart = now;
        }
        const finishRatio = Math.min(1, (now - finishStart) / 240);
        const nextProgress = 88 + finishRatio * 12;
        setProgress(nextProgress);

        if (finishRatio >= 1) {
          fadeTimer = window.setTimeout(() => {
            setIsFadingOut(true);
            unmountTimer = window.setTimeout(() => {
              setShowSplash(false);
            }, FADE_DURATION_MS);
          }, 120);
          return;
        }
      } else {
        setProgress(easedBase);
      }

      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);

    return () => {
      if (rafId !== null) window.cancelAnimationFrame(rafId);
      if (fadeTimer !== null) window.clearTimeout(fadeTimer);
      if (unmountTimer !== null) window.clearTimeout(unmountTimer);
    };
  }, []);

  return (
    <>
      {children}
      {showSplash && (
        <LoadingScreen progress={progress} isFadingOut={isFadingOut} />
      )}
    </>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <ThemeProvider>
        <EquipmentProvider>
          <ToastProvider>
            <BrowserRouter>
            <AppBootGate>
              <GlobalAchievementToast />
              <RouteErrorBoundary>
                <Routes>
                  <Route path="/" element={<HomePage />} />
                  <Route path="/home" element={<Navigate to="/" replace />} />
                <Route path="/login" element={<LoginPage />} />
                <Route path="/signup" element={<SignupPage />} />
                <Route path="/choose-buddy" element={<CharacterSelectionPage />} />
                <Route
                  path="/choose-theme"
                  element={<ThemeSelectionPage />}
                />
                <Route path="/theme-selection" element={<Navigate to="/choose-theme" replace />} />
              <Route path="/worlds" element={<MapPage />} />
              <Route path="/map" element={<MapPage />} />
              <Route path="/round/:lessonId" element={<RoundPage />} />
              <Route path="/call" element={<CallBuddyPage />} />
              <Route
                path="/level/:levelId"
                element={
                  <ProtectedRoute>
                    <LevelPage />
                  </ProtectedRoute>
                }
              />
              <Route path="/world/:worldId" element={<WorldLevelsPage />} />
              <Route path="/quests" element={<QuestsPage />} />
              <Route path="/backpack" element={<BackpackPage />} />
              <Route path="/skills" element={<SkillsPage key="skills" defaultTab="tree" />} />
              <Route path="/achievements" element={<AchievementsPage />} />
              <Route path="/lab" element={<CodeLabPage />} />
              <Route path="/room" element={<RoomPage key="room" defaultOpen={false} />} />
              <Route path="/shop" element={<ShopPage />} />
              <Route path="/profile" element={<ProfilePage />} />
              <Route
                path="/boss/:bossId"
                element={
                  <ProtectedRoute>
                    <BossBattlePage />
                  </ProtectedRoute>
                }
              />
              <Route path="/boss" element={<Navigate to="/boss/nullbug" replace />} />
                  <Route path="*" element={<Navigate to="/" replace />} />
                </Routes>
              </RouteErrorBoundary>
            </AppBootGate>
          </BrowserRouter>
        </ToastProvider>
        </EquipmentProvider>
      </ThemeProvider>
    </AuthProvider>
  );
}
