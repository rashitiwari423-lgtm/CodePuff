import React from 'react';
import { NavLink, useLocation, useNavigate } from 'react-router-dom';
import { Armchair, Backpack, Compass, Heart, Home, ScrollText, ShoppingBag, Star } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useTheme } from '../../context/ThemeContext';
import { useEquipment } from '../../context/EquipmentContext';
import { useSound } from '../../hooks/useSound';
import { BuddyPortrait } from '../characters/BuddyCharacter';

const DESKTOP_NAV_ITEMS = [
  { to: '/', label: 'Home', Icon: Home, match: (p) => p === '/' || p === '/home' },
  { to: '/worlds', label: 'Worlds', Icon: Compass, match: (p) => p.startsWith('/worlds') || p.startsWith('/map') || p.startsWith('/world') },
  { to: '/quests', label: 'Quests', Icon: ScrollText, match: (p) => p.startsWith('/quests') || p.startsWith('/achievements') },
  { to: '/shop', label: 'Shop', Icon: ShoppingBag, match: (p) => p.startsWith('/shop') },
  { to: '/backpack', label: 'Backpack', Icon: Backpack, match: (p) => p.startsWith('/backpack') || p.startsWith('/skills') || p.startsWith('/lab') },
  { to: '/room', label: 'Room', Icon: Armchair, match: (p) => p.startsWith('/room') },
];

/**
 * Horizontal top navigation bar shown exclusively on Tablet & Desktop (>= 768px).
 * Mobile uses PdfBottomNav so mobile stays 100% faithful to the PDF.
 */
export default function PdfDesktopHeader() {
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const { user, profile } = useAuth();
  const { theme, activeBuddyId, playerName } = useTheme();
  const { starsBalance } = useEquipment();
  const { playSound } = useSound();

  const displayName = playerName;
  const totalStars = starsBalance;
  const displayHearts = user ? profile?.hearts ?? 5 : 5;
  const headerBuddyId = activeBuddyId;

  const pdf = theme.pdf || {};
  const activeColor = pdf.accentColor || '#EC4899';

  return (
    <header
      data-theme-isolated="true"
      className="sticky top-0 z-40 hidden w-full border-b border-black/5 bg-white/92 shadow-[0_6px_20px_-8px_rgba(30,27,75,0.12)] backdrop-blur-md md:block"
    >
      <div className="mx-auto flex h-16 max-w-[1280px] items-center justify-between gap-4 px-6">
        {/* Left: CodePuff Brand + Active Buddy Mark */}
        <button
          type="button"
          onClick={() => {
            playSound('click');
            navigate('/');
          }}
          className="flex shrink-0 cursor-pointer items-center gap-2.5 text-left transition-transform active:scale-97"
        >
          <BuddyPortrait
            buddyId={headerBuddyId}
            mood="happy"
            className="h-10 w-10 rounded-xl shadow-xs ring-2 ring-white"
          />
          <span className="font-[var(--font-display)] text-xl font-extrabold tracking-tight text-[#231D3F]">
            Code<span style={{ color: activeColor }}>Puff</span>
          </span>
        </button>

        {/* Center: Clean Horizontal Nav Links */}
        <nav aria-label="Desktop navigation" className="flex items-center gap-1.5">
          {DESKTOP_NAV_ITEMS.map(({ to, label, Icon, match }) => {
            const active = match(pathname);
            return (
              <NavLink
                key={to}
                to={to}
                onClick={() => playSound('click')}
                className="inline-flex items-center gap-1.5 rounded-full px-3.5 py-2 font-[var(--font-display)] text-sm font-bold transition-all duration-150 hover:bg-[#F5EEFF]"
                style={
                  active
                    ? { backgroundColor: activeColor, color: '#FFFFFF' }
                    : { color: '#5E5278' }
                }
              >
                <Icon className="h-4 w-4 shrink-0" strokeWidth={2.2} />
                <span>{label}</span>
              </NavLink>
            );
          })}
        </nav>

        {/* Right: Stars + Hearts + Profile Avatar Pill */}
        <div className="flex shrink-0 items-center gap-2">
          <div
            className="inline-flex items-center gap-1.5 rounded-full border border-[#FDE68A] bg-[#FFFBEB] px-3 py-1.5 text-sm font-extrabold text-[#231D3F]"
            title="Stars Earned"
          >
            <Star className="h-4 w-4 fill-[#F59E0B] text-[#F59E0B]" />
            <span className="tabular-nums">{totalStars}</span>
          </div>

          <div
            className="inline-flex items-center gap-1.5 rounded-full border border-[#FECDD3] bg-[#FFF1F2] px-3 py-1.5 text-sm font-extrabold text-[#231D3F]"
            title="Hearts"
          >
            <Heart className="h-4 w-4 fill-[#F43F5E] text-[#F43F5E]" />
            <span className="tabular-nums">{displayHearts}</span>
          </div>

          <button
            type="button"
            onClick={() => {
              playSound('click');
              navigate('/profile');
            }}
            className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-[#E5DCF5] bg-[#FAF7FE] py-1 pr-3.5 pl-1 transition-colors hover:border-[#EC4899]/50 hover:bg-[#FFF5FA] active:scale-97"
          >
            <BuddyPortrait
              buddyId={headerBuddyId}
              mood="happy"
              className="h-8 w-8 rounded-full"
            />
            <span className="font-[var(--font-display)] text-sm font-bold text-[#231D3F]">
              {displayName}
            </span>
          </button>
        </div>
      </div>
    </header>
  );
}
