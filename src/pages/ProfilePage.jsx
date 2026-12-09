import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Award, Backpack, LogIn, LogOut, Pencil, ShoppingBag, Sparkles, UserPlus } from 'lucide-react';
import PlayerStats from '../components/profile/PlayerStats';
import AchievementGrid from '../components/profile/AchievementGrid';
import EditProfileModal from '../components/profile/EditProfileModal';
import ThemeSwitcherCard from '../components/profile/ThemeSwitcherCard';
import PdfBottomNav from '../components/layout/PdfBottomNav';
import PdfDesktopHeader from '../components/layout/PdfDesktopHeader';
import { BuddyPortrait } from '../components/characters/BuddyCharacter';
import { TinyBunnyIcon } from '../components/common/GameIcon';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';
import { useToast } from '../context/ToastContext';
import { useSound } from '../hooks/useSound';

export default function ProfilePage() {
  const navigate = useNavigate();
  const {
    user,
    profile,
    stats,
    achievements,
    authLoading,
    claimAchievement,
    editProfile,
    logout,
  } = useAuth();
  const { theme, activeBuddyId, activeBuddy, playerName } = useTheme();
  const { showToast } = useToast();
  const { playSound } = useSound();

  const [isEditOpen, setIsEditOpen] = useState(false);
  const [claimingId, setClaimingId] = useState(null);
  const [claimNotice, setClaimNotice] = useState('');

  const pdf = theme.pdf || {};
  const isSpace = theme.id === 'space';
  const accentColor = pdf.accentColor || '#EC4899';

  const handleClaim = async (achievement) => {
    setClaimNotice('');
    setClaimingId(achievement.id);
    try {
      const result = await claimAchievement(achievement);
      if (result.ok) {
        playSound('achievement');
        setClaimNotice(
          `🎉 Claimed +${achievement.rewardXp} XP from ${achievement.title}!`
        );
        showToast({
          type: 'achievement',
          message: `🏆 Claimed +${achievement.rewardXp} XP!`,
        });
      }
    } catch (err) {
      console.error('Failed to claim achievement:', err);
      showToast({
        type: 'error',
        message: 'Something went wrong. Please try again 💗',
      });
    } finally {
      setClaimingId(null);
    }
  };

  const handleSaveProfile = async (updates) => {
    await editProfile(updates);
    playSound('correct');
    showToast({ type: 'success', message: '✨ Profile updated!' });
  };

  const handleLogout = async () => {
    await logout();
    navigate('/login');
  };

  if (authLoading) {
    return (
      <div
        className="flex min-h-screen items-center justify-center pb-24"
        style={{ backgroundColor: pdf.pageBg || '#F7EEFC' }}
      >
        <div className="flex items-center gap-3 rounded-full bg-white px-6 py-3 shadow-sm">
          <TinyBunnyIcon className="h-8 w-8 animate-pulse" />
          <span className="font-[var(--font-display)] text-base font-bold text-[#231D3F]">
            Loading your buddy profile...
          </span>
        </div>
        <PdfBottomNav />
      </div>
    );
  }

  // Guest Explorer Profile View
  if (!user || !profile) {
    return (
      <div
        className="relative flex min-h-screen w-full flex-col overflow-x-hidden pb-24 transition-colors duration-300 md:pb-10"
        style={{ backgroundColor: pdf.pageBg || '#F7EEFC' }}
      >
        <PdfDesktopHeader />

        <div className="mx-auto flex w-full max-w-[430px] flex-1 flex-col gap-4 px-4 pt-5 md:grid md:max-w-[1040px] md:grid-cols-12 md:items-start md:gap-6 md:px-6 md:py-7">
          <div
            data-theme-isolated="true"
            className="flex flex-col items-center rounded-[2rem] bg-white p-6 text-center shadow-[0_12px_28px_-8px_rgba(30,27,75,0.14)] md:col-span-5"
          >
            <BuddyPortrait
              buddyId={activeBuddyId}
              mood="happy"
              className="h-24 w-24 rounded-3xl shadow-sm"
            />
            <h1 className="mt-3 font-[var(--font-display)] text-2xl font-extrabold text-[#231D3F]">
              {playerName}
            </h1>
            <p className="mt-1 text-sm font-bold text-[#6E5C89]">
              Playing with {activeBuddy.name} ({theme.name} theme). Sign in to sync across devices!
            </p>

            <div className="mt-5 grid w-full grid-cols-2 gap-2.5">
              <button
                type="button"
                onClick={() => navigate('/login')}
                style={{ backgroundColor: accentColor }}
                className="flex min-h-[46px] cursor-pointer items-center justify-center gap-1.5 rounded-full px-4 py-2 font-[var(--font-display)] text-sm font-extrabold text-white shadow-sm active:scale-95"
              >
                <LogIn className="h-4 w-4" />
                <span>Log In</span>
              </button>
              <button
                type="button"
                onClick={() => navigate('/signup')}
                className="flex min-h-[46px] cursor-pointer items-center justify-center gap-1.5 rounded-full border-2 border-[#E2D6F5] bg-[#FAF6FF] px-4 py-2 font-[var(--font-display)] text-sm font-extrabold text-[#231D3F] active:scale-95"
              >
                <UserPlus className="h-4 w-4" />
                <span>Sign Up</span>
              </button>
            </div>

            <button
              type="button"
              onClick={() => navigate('/choose-buddy')}
              className="mt-3 flex min-h-[44px] w-full cursor-pointer items-center justify-center gap-1.5 rounded-full bg-[#F5EEFF] px-4 py-2 font-[var(--font-display)] text-sm font-bold text-[#5B3E82] active:scale-95"
            >
              <Sparkles className="h-4 w-4" />
              <span>Pick My Buddy!</span>
            </button>

            <div className="mt-2.5 grid w-full grid-cols-2 gap-2.5">
              <button
                type="button"
                onClick={() => navigate('/shop')}
                className="flex min-h-[42px] cursor-pointer items-center justify-center gap-1.5 rounded-full bg-[#FFF5FA] px-3 py-2 font-[var(--font-display)] text-xs font-extrabold text-[#B82D6F] ring-1 ring-[#F4B3D1] active:scale-95"
              >
                <ShoppingBag className="h-3.5 w-3.5" />
                <span>Puff Shop</span>
              </button>
              <button
                type="button"
                onClick={() => navigate('/backpack')}
                className="flex min-h-[42px] cursor-pointer items-center justify-center gap-1.5 rounded-full bg-[#FAF6FF] px-3 py-2 font-[var(--font-display)] text-xs font-extrabold text-[#5B3E82] ring-1 ring-[#DFCEFA] active:scale-95"
              >
                <Backpack className="h-3.5 w-3.5" />
                <span>Backpack</span>
              </button>
            </div>
          </div>

          <div data-theme-isolated="true" className="md:col-span-7">
            <ThemeSwitcherCard />
          </div>
        </div>

        <PdfBottomNav />
      </div>
    );
  }

  return (
    <div
      className="relative flex min-h-screen w-full flex-col overflow-x-hidden pb-24 transition-colors duration-300 md:pb-10"
      style={{ backgroundColor: pdf.pageBg || '#F7EEFC' }}
    >
      <PdfDesktopHeader />

      <div className="mx-auto flex w-full max-w-[430px] flex-1 flex-col gap-4 px-4 pt-5 md:grid md:max-w-[1140px] md:grid-cols-12 md:items-start md:gap-6 md:px-6 md:py-7">
        {/* Left Column on Desktop: Buddy Card + Theme Switcher */}
        <div className="flex flex-col gap-4 md:col-span-5">
          {/* Top Buddy Card */}
          <section
            data-theme-isolated="true"
            className="rounded-[2rem] bg-white p-5 shadow-[0_12px_28px_-8px_rgba(30,27,75,0.14)]"
          >
            <div className="flex items-center gap-3.5">
              <BuddyPortrait
                buddyId={activeBuddyId}
                mood="happy"
                className="h-18 w-18 rounded-2xl shadow-sm"
              />
              <div className="min-w-0 flex-1">
                <h1 className="truncate font-[var(--font-display)] text-2xl font-extrabold text-[#231D3F]">
                  {profile.name || 'Coder'}
                </h1>
                <p className="text-xs font-bold text-[#6E5C89]">
                  Level {profile.level ?? 1} &bull; {profile.xp ?? 0} XP &bull; ❤️ {profile.hearts ?? 5}
                </p>
              </div>
            </div>

            <div className="mt-4 grid grid-cols-3 gap-2">
              <button
                type="button"
                onClick={() => navigate('/choose-buddy?edit=1')}
                className="flex min-h-[40px] cursor-pointer items-center justify-center gap-1 rounded-full bg-[#F5EEFF] px-2.5 py-1.5 font-[var(--font-display)] text-xs font-bold text-[#5B3E82] active:scale-95"
              >
                <Sparkles className="h-3.5 w-3.5" />
                <span>Buddy</span>
              </button>
              <button
                type="button"
                onClick={() => setIsEditOpen(true)}
                className="flex min-h-[40px] cursor-pointer items-center justify-center gap-1 rounded-full bg-[#F5EEFF] px-2.5 py-1.5 font-[var(--font-display)] text-xs font-bold text-[#5B3E82] active:scale-95"
              >
                <Pencil className="h-3.5 w-3.5" />
                <span>Edit</span>
              </button>
              <button
                type="button"
                onClick={handleLogout}
                className="flex min-h-[40px] cursor-pointer items-center justify-center gap-1 rounded-full bg-[#FFE4E8] px-2.5 py-1.5 font-[var(--font-display)] text-xs font-bold text-[#BE123C] active:scale-95"
              >
                <LogOut className="h-3.5 w-3.5" />
                <span>Log Out</span>
              </button>
            </div>

            <div className="mt-2.5 grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => navigate('/shop')}
                className="flex min-h-[40px] cursor-pointer items-center justify-center gap-1 rounded-full bg-[#FFF5FA] px-3 py-1.5 font-[var(--font-display)] text-xs font-extrabold text-[#B82D6F] ring-1 ring-[#F4B3D1] active:scale-95"
              >
                <ShoppingBag className="h-3.5 w-3.5" />
                <span>Puff Shop</span>
              </button>
              <button
                type="button"
                onClick={() => navigate('/backpack')}
                className="flex min-h-[40px] cursor-pointer items-center justify-center gap-1 rounded-full bg-[#FAF6FF] px-3 py-1.5 font-[var(--font-display)] text-xs font-extrabold text-[#5B3E82] ring-1 ring-[#DFCEFA] active:scale-95"
              >
                <Backpack className="h-3.5 w-3.5" />
                <span>Backpack</span>
              </button>
            </div>
          </section>

          <div data-theme-isolated="true">
            <ThemeSwitcherCard />
          </div>
        </div>

        {/* Right Column on Desktop: Stats + Achievements */}
        <div className="flex flex-col gap-4 md:col-span-7">
          <div data-theme-isolated="true" className="rounded-[1.75rem] bg-white p-4 shadow-xs">
            <div className="mb-3 flex items-center justify-between">
              <h2 className="font-[var(--font-display)] text-base font-extrabold text-[#231D3F]">
                My Stats
              </h2>
              <button
                type="button"
                onClick={() => navigate('/achievements')}
                className="inline-flex cursor-pointer items-center gap-1 text-xs font-extrabold"
                style={{ color: accentColor }}
              >
                <Award className="h-3.5 w-3.5" />
                <span>Badges</span>
              </button>
            </div>
            <PlayerStats stats={stats} />
          </div>

          {claimNotice && (
            <div
              role="status"
              className="rounded-2xl border-2 border-[#8ADBA3] bg-[#EBFFF1] px-4 py-2.5 text-center font-[var(--font-display)] text-sm font-bold text-[#1E6B3E]"
            >
              {claimNotice}
            </div>
          )}

          <div data-theme-isolated="true" className="rounded-[1.75rem] bg-white p-4 shadow-xs">
            <AchievementGrid
              achievements={achievements}
              claimingId={claimingId}
              onClaim={handleClaim}
            />
          </div>

          {isSpace && <div className="h-1" />}
        </div>
      </div>

      <EditProfileModal
        isOpen={isEditOpen}
        initialName={profile?.name || ''}
        initialCharacter={profile?.character || 'bunny'}
        onClose={() => setIsEditOpen(false)}
        onSave={handleSaveProfile}
      />

      <PdfBottomNav />
    </div>
  );
}
