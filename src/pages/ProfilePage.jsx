import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import GameShell from '../components/layout/GameShell';
import ProfileHeader from '../components/profile/ProfileHeader';
import PlayerStats from '../components/profile/PlayerStats';
import AchievementGrid from '../components/profile/AchievementGrid';
import EditProfileModal from '../components/profile/EditProfileModal';
import ThemeSwitcherCard from '../components/profile/ThemeSwitcherCard';
import { TinyBunnyIcon } from '../components/common/GameIcon';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import { useSound } from '../hooks/useSound';

export default function ProfilePage() {
  const navigate = useNavigate();
  const {
    profile,
    stats,
    achievements,
    authLoading,
    claimAchievement,
    editProfile,
    logout,
  } = useAuth();
  const { showToast } = useToast();
  const { playSound } = useSound();

  const [isEditOpen, setIsEditOpen] = useState(false);
  const [claimingId, setClaimingId] = useState(null);
  const [claimNotice, setClaimNotice] = useState('');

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
    const saved = await editProfile(updates);
    playSound('correct');
    showToast({ type: 'success', message: '✨ Profile updated!' });
    return saved;
  };

  const handleLogout = async () => {
    await logout();
    navigate('/login');
  };

  if (authLoading || !profile) {
    return (
      <GameShell>
        <div className="flex flex-1 items-center justify-center bg-[#F7ECFC] py-20">
          <div className="flex items-center gap-3 rounded-full border-2 border-[#E6D8FA] bg-[#FFFDF9] px-6 py-3 shadow-sm">
            <TinyBunnyIcon className="h-8 w-8 animate-pulse" />
            <span className="font-[var(--font-display)] text-base font-bold text-[#5B3E82]">
              Loading your Puffland profile...
            </span>
          </div>
        </div>
      </GameShell>
    );
  }

  return (
    <GameShell>
      <div className="wp-themed-page-bg relative flex flex-1 flex-col bg-[#F7ECFC]">
        <div className="relative z-10 mx-auto flex w-full max-w-[1380px] flex-1 flex-col gap-5 px-4 py-5 lg:px-6">
          <ProfileHeader
            profile={profile}
            onOpenEdit={() => setIsEditOpen(true)}
            onLogout={handleLogout}
          />

          <PlayerStats stats={stats} />

          <ThemeSwitcherCard />

          {claimNotice && (
            <div
              role="status"
              className="rounded-2xl border-2 border-[#8ADBA3] bg-[#EBFFF1] px-4 py-2.5 text-center font-[var(--font-display)] text-sm font-bold text-[#1E6B3E]"
            >
              {claimNotice}
            </div>
          )}

          <AchievementGrid
            achievements={achievements}
            claimingId={claimingId}
            onClaim={handleClaim}
          />
        </div>
      </div>

      <EditProfileModal
        isOpen={isEditOpen}
        initialName={profile?.name || ''}
        initialCharacter={profile?.character || 'bunny'}
        onClose={() => setIsEditOpen(false)}
        onSave={handleSaveProfile}
      />
    </GameShell>
  );
}
