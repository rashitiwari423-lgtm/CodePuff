import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react';
import { useAuth } from './AuthContext';
import {
  DEFAULT_THEME_ID,
  THEMES,
  getThemeById,
  isValidThemeId,
  normalizeThemeId,
} from '../themes/themesConfig';
import { getThemeBuddy, resolveBuddyMeta } from '../data/buddiesData';

const ThemeContext = createContext(null);

function getThemeStorageKey(uid) {
  return uid ? `wonderpuff_theme_${uid}` : 'wonderpuff_theme_guest';
}

function readCachedTheme(uid) {
  const key = getThemeStorageKey(uid);
  if (!key) return null;
  try {
    const val = localStorage.getItem(key);
    return normalizeThemeId(val);
  } catch {
    return null;
  }
}

function writeCachedTheme(uid, themeId) {
  const key = getThemeStorageKey(uid);
  if (!key) return;
  try {
    localStorage.setItem(key, themeId);
  } catch {
    // Ignore storage quota / privacy mode errors
  }
}

function applyThemeToDocument(theme) {
  if (typeof document === 'undefined' || !theme) return;
  const root = document.documentElement;
  const c = theme.colors;

  root.dataset.theme = theme.id;
  root.style.setProperty('--theme-primary', c.primary);
  root.style.setProperty('--theme-primary-hover', c.primaryHover);
  root.style.setProperty('--theme-primary-dark', c.primaryDark);
  root.style.setProperty('--theme-primary-text', c.primaryText);
  root.style.setProperty('--theme-secondary', c.secondary);
  root.style.setProperty('--theme-background', c.background);
  root.style.setProperty('--theme-background-alt', c.backgroundAlt);
  root.style.setProperty('--theme-surface', c.surface);
  root.style.setProperty('--theme-surface-alt', c.surfaceAlt);
  root.style.setProperty('--theme-surface-muted', c.surfaceMuted);
  root.style.setProperty('--theme-card', c.card);
  root.style.setProperty('--theme-card-border', c.cardBorder);
  root.style.setProperty('--theme-card-border-strong', c.cardBorderStrong);
  root.style.setProperty('--theme-accent', c.accent);
  root.style.setProperty('--theme-accent-soft', c.accentSoft);
  root.style.setProperty('--theme-accent-soft-alt', c.accentSoftAlt);
  root.style.setProperty('--theme-accent-border', c.accentBorder);
  root.style.setProperty('--theme-accent-text', c.accentText);
  root.style.setProperty('--theme-text', c.text);
  root.style.setProperty('--theme-text-secondary', c.textSecondary);
  root.style.setProperty('--theme-text-muted', c.textMuted);
  root.style.setProperty('--theme-button', c.button);
  root.style.setProperty('--theme-button-hover', c.buttonHover);
  root.style.setProperty('--theme-button-text', c.buttonText);
  root.style.setProperty('--theme-button-border', c.buttonBorder);
  root.style.setProperty('--theme-button-shadow', c.buttonShadow);
  root.style.setProperty('--theme-secondary-btn-bg', c.secondaryBtnBg);
  root.style.setProperty('--theme-secondary-btn-hover', c.secondaryBtnHover);
  root.style.setProperty('--theme-secondary-btn-text', c.secondaryBtnText);
  root.style.setProperty('--theme-secondary-btn-border', c.secondaryBtnBorder);
  root.style.setProperty('--theme-secondary-btn-shadow', c.secondaryBtnShadow);
  root.style.setProperty('--theme-sidebar-from', c.sidebarFrom);
  root.style.setProperty('--theme-sidebar-via', c.sidebarVia);
  root.style.setProperty('--theme-sidebar-to', c.sidebarTo);
  root.style.setProperty('--theme-sidebar-border', c.sidebarBorder);
  root.style.setProperty('--theme-sidebar-text', c.sidebarText);
  root.style.setProperty('--theme-nav-active-bg', c.navActiveBg);
  root.style.setProperty('--theme-nav-active-text', c.navActiveText);
  root.style.setProperty('--theme-header-bg', c.headerBg);
  root.style.setProperty('--theme-header-border', c.headerBorder);
  root.style.setProperty('--theme-progress-from', c.progressFrom);
  root.style.setProperty('--theme-progress-to', c.progressTo);
  root.style.setProperty('--theme-pill-bg', c.pillBg);
  root.style.setProperty('--theme-pill-border', c.pillBorder);
  root.style.setProperty('--theme-pill-text', c.pillText);
  root.style.setProperty('--theme-glow', c.glowRgba);
  root.style.setProperty('--theme-bg-gradient', theme.background.gradient);
  root.style.setProperty('--theme-btn-gradient', theme.buttonStyle.gradient);
}

export function ThemeProvider({ children }) {
  const { user, profile, guestBuddy, authLoading, updateUserTheme } = useAuth();
  const [themeId, setThemeId] = useState(DEFAULT_THEME_ID);

  // Sync theme whenever user / saved profile theme changes
  useEffect(() => {
    if (authLoading) return;

    if (!user) {
      setThemeId(readCachedTheme(null) || DEFAULT_THEME_ID);
      return;
    }

    if (isValidThemeId(profile?.theme)) {
      const normalized = normalizeThemeId(profile.theme);
      setThemeId(normalized);
      writeCachedTheme(user.uid, normalized);
      return;
    }

    const cached = readCachedTheme(user.uid);
    if (cached && profile && !profile.theme) {
      // User document explicitly lacks a saved theme — keep default visually until they pick one
      setThemeId(DEFAULT_THEME_ID);
    } else if (cached) {
      setThemeId(cached);
    } else {
      setThemeId(DEFAULT_THEME_ID);
    }
  }, [authLoading, user, profile]);

  const theme = useMemo(() => getThemeById(themeId), [themeId]);

  // Apply CSS custom properties and data-theme attribute globally
  useEffect(() => {
    applyThemeToDocument(theme);
  }, [theme]);

  const hasSavedTheme = Boolean(isValidThemeId(profile?.theme));

  const selectAndSaveTheme = useCallback(
    async (nextThemeId) => {
      const validId = normalizeThemeId(nextThemeId) || DEFAULT_THEME_ID;
      setThemeId(validId);
      writeCachedTheme(user?.uid || null, validId);
      await updateUserTheme(validId);
      return validId;
    },
    [user?.uid, updateUserTheme]
  );

  const themeBuddy = useMemo(() => getThemeBuddy(theme.id), [theme.id]);

  const activeBuddyId = useMemo(() => {
    if (user) {
      if (profile?.buddySelected && profile?.character) {
        return profile.character;
      }
      if (profile?.character && profile.character !== 'bunny') {
        return profile.character;
      }
      return themeBuddy.id;
    }
    if (guestBuddy?.buddySelected && guestBuddy?.character) {
      return guestBuddy.character;
    }
    return themeBuddy.id;
  }, [user, profile?.buddySelected, profile?.character, guestBuddy, themeBuddy.id]);

  const activeBuddy = useMemo(
    () => resolveBuddyMeta(activeBuddyId, theme.id),
    [activeBuddyId, theme.id]
  );

  const playerName = useMemo(() => {
    if (user) return profile?.name || 'Coder';
    return guestBuddy?.name || 'Aarav';
  }, [user, profile?.name, guestBuddy?.name]);

  const value = useMemo(
    () => ({
      themeId: theme.id,
      theme,
      themes: THEMES,
      hasSavedTheme,
      selectAndSaveTheme,
      activeBuddyId,
      activeBuddy,
      playerName,
    }),
    [theme, hasSavedTheme, selectAndSaveTheme, activeBuddyId, activeBuddy, playerName]
  );

  return (
    <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>
  );
}

export function useTheme() {
  const ctx = useContext(ThemeContext);
  if (!ctx) {
    throw new Error('useTheme must be used inside a ThemeProvider');
  }
  return ctx;
}
