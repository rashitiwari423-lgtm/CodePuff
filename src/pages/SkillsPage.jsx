import React, { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Check, Lock, Sparkles } from 'lucide-react';
import GameShell from '../components/layout/GameShell';
import SkillsHeader from '../components/skills/SkillsHeader';
import SkillTreeCanvas from '../components/skills/SkillTreeCanvas';
import SkillDetailPanel from '../components/skills/SkillDetailPanel';
import MyProgressTab from '../components/skills/MyProgressTab';
import AchievementsTab from '../components/skills/AchievementsTab';
import {
  deriveSkillsFromProgress,
  resolveSkillTree,
} from '../data/skillsData';
import { useAuth } from '../context/AuthContext';

const TABS = [
  { id: 'tree', label: 'Coding Powers', icon: '🎒' },
  { id: 'progress', label: 'Learned', icon: '📊' },
  { id: 'achievements', label: 'Achievements', icon: '🏆' },
];

export default function SkillsPage({ defaultTab = 'tree' }) {
  const navigate = useNavigate();
  const { user, progress, achievements } = useAuth();
  const [activeTab, setActiveTab] = useState(defaultTab);
  const [selectedSkillId, setSelectedSkillId] = useState('basics');
  const [isModalOpen, setIsModalOpen] = useState(false);

  const { skills, overallPercent } = useMemo(() => {
    const derived = deriveSkillsFromProgress(user ? progress : {});
    return resolveSkillTree(derived);
  }, [user, progress]);

  const selectedSkill =
    skills.find((s) => s.id === selectedSkillId) ?? skills[0];

  const unlockedAchCount = achievements.filter((a) => a.unlocked).length;

  const summarySkillIds = ['basics', 'loops', 'conditions', 'functions'];
  const summarySkills = summarySkillIds
    .map((id) => skills.find((s) => s.id === id))
    .filter(Boolean);

  const handleSelectSkill = (id) => {
    setSelectedSkillId(id);
    setIsModalOpen(true);
  };

  const handlePracticeSkill = (skill) => {
    setIsModalOpen(false);
    if (!user) {
      navigate('/login');
      return;
    }
    if (skill?.nextGameLevelId) {
      navigate(`/level/${skill.nextGameLevelId}`);
    } else {
      navigate('/map');
    }
  };

  return (
    <GameShell>
      <div className="flex flex-1 flex-col bg-[#F7ECFC]">
        <SkillsHeader />

        <div className="mx-auto flex w-full max-w-[1320px] flex-1 flex-col gap-4 px-4 py-4 lg:px-6 lg:py-5">
          {/* Compact Top Tabs */}
          <div className="flex items-center gap-2 overflow-x-auto pb-1 sm:flex-wrap sm:justify-center">
            {TABS.map((tab) => {
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  className={`inline-flex min-h-[44px] shrink-0 cursor-pointer items-center gap-1.5 rounded-full border px-4 py-1.5 font-[var(--font-display)] text-sm font-semibold transition-all duration-150 ${
                    isActive
                      ? 'border-[#E7B5D4] bg-[#F8EBF6] text-[#9A235C] shadow-xs'
                      : 'border-[#E5DAFA] bg-[#FFFDF9]/85 text-[#5B3E82] hover:bg-[#FAF5FF]'
                  }`}
                >
                  <span aria-hidden="true">{tab.icon}</span>
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>

          {activeTab === 'tree' && (
            <div className="grid grid-cols-1 items-start gap-4 lg:grid-cols-12">
              {/* Left: Connected Adventure Skill Journey */}
              <div className="lg:col-span-7">
                <SkillTreeCanvas
                  skills={skills}
                  selectedSkillId={selectedSkill.id}
                  onSelectSkill={handleSelectSkill}
                />
              </div>

              {/* Right: Compact Coding Power + Achievements Cards */}
              <div className="flex flex-col gap-4 lg:col-span-5">
                {/* Coding Power Card */}
                <section className="rounded-3xl border border-[#DFD1F5] bg-[#FFFDF9]/92 p-4 shadow-[0_12px_28px_-8px_rgba(78,56,118,0.14)]">
                  <div className="flex items-center justify-between gap-2">
                    <h2 className="flex items-center gap-1.5 font-[var(--font-display)] text-base font-bold text-[#45315D]">
                      <Sparkles className="h-4 w-4 text-[#EC549D]" />
                      <span>Coding Power</span>
                    </h2>
                    <span className="font-[var(--font-display)] text-base font-bold tabular-nums text-[#B83978]">
                      {overallPercent}%
                    </span>
                  </div>

                  <div className="mt-2.5 h-3 w-full overflow-hidden rounded-full bg-[#EFE6FC]">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-[#EC549D] to-[#9B7CF6] transition-all duration-300"
                      style={{ width: `${overallPercent}%` }}
                    />
                  </div>

                  <div className="mt-3.5 grid grid-cols-2 gap-2.5">
                    {summarySkills.map((sk) => (
                      <button
                        key={sk.id}
                        type="button"
                        onClick={() => handleSelectSkill(sk.id)}
                        className="flex cursor-pointer items-center justify-between gap-2 rounded-2xl border border-[#E8DDF9] bg-[#FBF8FF] px-3 py-2 text-left transition-colors hover:border-[#D4BEF5] hover:bg-[#F3EAFF]"
                      >
                        <span className="truncate text-xs font-bold text-[#45315D]">
                          {sk.icon} {sk.name}
                        </span>
                        <span className="shrink-0 rounded-full bg-[#FFFDF9] px-2 py-0.5 text-[11px] font-extrabold tabular-nums text-[#5B3E82]">
                          {sk.progress}%
                        </span>
                      </button>
                    ))}
                  </div>
                </section>

                {/* Achievements Preview Card */}
                <section className="rounded-3xl border border-[#DFD1F5] bg-[#FFFDF9]/92 p-4 shadow-[0_12px_28px_-8px_rgba(78,56,118,0.14)]">
                  <div className="flex items-center justify-between gap-2">
                    <h2 className="font-[var(--font-display)] text-base font-bold text-[#45315D]">
                      🏆 Achievements
                    </h2>
                    <span className="rounded-full border border-[#E5DAFA] bg-[#FAF6FF] px-2.5 py-0.5 text-[11px] font-bold text-[#6E5693]">
                      {unlockedAchCount} / {achievements.length} Unlocked
                    </span>
                  </div>

                  <div className="mt-3 grid grid-cols-3 gap-2.5">
                    {achievements.slice(0, 6).map((ach) => (
                      <button
                        key={ach.id}
                        type="button"
                        onClick={() => setActiveTab('achievements')}
                        title={ach.description}
                        className={`relative flex cursor-pointer flex-col items-center rounded-2xl border p-2.5 text-center transition-transform hover:-translate-y-0.5 ${
                          ach.unlocked
                            ? 'border-[#F2C6DC] bg-[#FFF5FA]'
                            : 'border-[#E7DCF7] bg-[#F7F3FD] opacity-65'
                        }`}
                      >
                        <span
                          className={`absolute top-1.5 right-1.5 flex h-4.5 w-4.5 items-center justify-center rounded-full text-white ${
                            ach.unlocked ? 'bg-[#4EBA72]' : 'bg-[#8A75AA]'
                          }`}
                        >
                          {ach.unlocked ? (
                            <Check className="h-2.5 w-2.5" strokeWidth={3} />
                          ) : (
                            <Lock className="h-2.5 w-2.5" />
                          )}
                        </span>

                        <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#E8DDF9] bg-[#FFFDF9] text-xl">
                          {ach.icon}
                        </span>
                        <span className="mt-1.5 line-clamp-2 text-[11px] font-bold leading-tight text-[#45315D]">
                          {ach.title}
                        </span>
                      </button>
                    ))}
                  </div>
                </section>
              </div>
            </div>
          )}

          {activeTab === 'progress' && (
            <div className="mx-auto w-full max-w-[820px]">
              <MyProgressTab
                skills={skills}
                onSelectSkill={handleSelectSkill}
              />
            </div>
          )}

          {activeTab === 'achievements' && (
            <div className="mx-auto w-full max-w-[820px]">
              <AchievementsTab achievements={achievements} />
            </div>
          )}
        </div>
      </div>

      {/* Skill Info Game Modal */}
      <SkillDetailPanel
        isOpen={isModalOpen}
        skill={selectedSkill}
        onClose={() => setIsModalOpen(false)}
        onPractice={handlePracticeSkill}
      />
    </GameShell>
  );
}
