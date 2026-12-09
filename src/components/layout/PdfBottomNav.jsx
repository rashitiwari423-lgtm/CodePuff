import React from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { Backpack, Home, Map, ScrollText } from 'lucide-react';
import { useTheme } from '../../context/ThemeContext';

function RoomArchIcon({ className = 'h-4.5 w-4.5' }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d="M5 19V11C5 7.134 8.134 4 12 4C15.866 4 19 7.134 19 11V19C19 19.552 18.552 20 18 20H6C5.448 20 5 19.552 5 19Z" />
      <path d="M9 14H15" />
    </svg>
  );
}

const NAV_ITEMS = [
  {
    to: '/',
    label: 'Home',
    Icon: Home,
    match: (p) => p === '/' || p === '/home',
  },
  {
    to: '/worlds',
    label: 'Worlds',
    Icon: Map,
    match: (p) => p.startsWith('/worlds') || p.startsWith('/map') || p.startsWith('/world'),
  },
  {
    to: '/quests',
    label: 'Quests',
    Icon: ScrollText,
    match: (p) => p.startsWith('/quests') || p.startsWith('/achievements'),
  },
  {
    to: '/backpack',
    label: 'Backpack',
    Icon: Backpack,
    match: (p) => p.startsWith('/backpack') || p.startsWith('/skills') || p.startsWith('/lab'),
  },
  {
    to: '/room',
    label: 'Room',
    Icon: RoomArchIcon,
    match: (p) => p.startsWith('/room') || p.startsWith('/shop'),
  },
];

/**
 * Floating 5-tab mobile bottom pill navigation bar (Home, Worlds, Quests, Backpack, Room).
 */
export default function PdfBottomNav() {
  const { pathname } = useLocation();
  const { theme } = useTheme();
  const activeBg = theme?.pdf?.navActiveColor || theme?.colors?.primary || '#EC4899';

  return (
    <nav
      aria-label="Primary navigation"
      data-theme-isolated="true"
      className="fixed inset-x-0 bottom-3 z-40 mx-auto flex w-[calc(100%-20px)] max-w-[412px] items-center justify-between gap-1 rounded-[1.75rem] bg-white/96 px-2 py-1.5 shadow-[0_12px_32px_-8px_rgba(30,27,75,0.22)] backdrop-blur-md md:hidden"
    >
      {NAV_ITEMS.map(({ to, label, Icon, match }) => {
        const active = match(pathname);
        return (
          <NavLink
            key={to}
            to={to}
            aria-label={label}
            aria-current={active ? 'page' : undefined}
            className="flex min-h-[48px] min-w-0 flex-1 flex-col items-center justify-center gap-0.5 rounded-2xl px-1 py-1.5 transition-transform duration-150 active:scale-95"
            style={
              active
                ? { backgroundColor: activeBg, color: '#FFFFFF' }
                : { color: '#6E5C89' }
            }
          >
            <Icon className="h-4.5 w-4.5 shrink-0" strokeWidth={2.2} />
            <span className="truncate font-[var(--font-display)] text-[10px] font-bold leading-none">
              {label}
            </span>
          </NavLink>
        );
      })}
    </nav>
  );
}
