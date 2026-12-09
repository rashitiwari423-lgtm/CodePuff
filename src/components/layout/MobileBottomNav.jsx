import React from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { Armchair, Backpack, Compass, Home, ScrollText } from 'lucide-react';

const MOBILE_BOTTOM_ITEMS = [
  {
    to: '/',
    label: 'Home',
    Icon: Home,
    match: (p) => p === '/',
  },
  {
    to: '/map',
    label: 'Worlds',
    Icon: Compass,
    match: (p) =>
      p.startsWith('/map') || p.startsWith('/worlds') || p.startsWith('/world') || p.startsWith('/boss'),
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
    Icon: Armchair,
    match: (p) => p.startsWith('/room') || p.startsWith('/shop'),
  },
];

/**
 * Shared fixed bottom navigation bar shown ONLY on mobile (< 768px).
 * Reused across GameShell and MinimalNavHeader so navigation stays unified.
 */
export default function MobileBottomNav() {
  const { pathname } = useLocation();

  return (
    <nav
      aria-label="Mobile bottom navigation"
      style={{
        backgroundColor: 'var(--theme-header-bg)',
        borderColor: 'var(--theme-header-border)',
      }}
      className="fixed inset-x-0 bottom-0 z-40 flex items-center justify-around rounded-t-3xl border-t px-1.5 pt-1.5 pb-1.5 shadow-[0_-8px_24px_-6px_rgba(69,49,93,0.16)] backdrop-blur-md md:hidden"
    >
      {MOBILE_BOTTOM_ITEMS.map((item) => {
        const Icon = item.Icon;
        const active = item.match(pathname);
        return (
          <NavLink
            key={item.to}
            to={item.to}
            style={
              active
                ? {
                    backgroundColor: 'var(--theme-accent-soft)',
                    color: 'var(--theme-accent-text)',
                  }
                : { color: 'var(--theme-text-secondary)' }
            }
            className="flex min-h-[48px] min-w-[56px] flex-col items-center justify-center gap-0.5 rounded-2xl px-2.5 py-1 text-[11px] font-bold transition-transform duration-150 active:scale-95"
          >
            <Icon className="h-5 w-5 shrink-0" strokeWidth={2.3} />
            <span className="leading-none">{item.label}</span>
          </NavLink>
        );
      })}
    </nav>
  );
}
