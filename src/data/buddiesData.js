import { normalizeThemeId } from '../themes/themesConfig';

/**
 * Central buddy character specifications mapped to PDF Pages 10 and 19–24.
 */
export const BUDDY_STATES = [
  'normal',
  'talking',
  'happy',
  'excited',
  'thinking',
  'oops',
  'proud',
  'bored',
  'grumpy',
  'sad',
  'sick',
];

export const BUDDY_SPECS = {
  bunny: {
    id: 'bunny',
    name: 'Bunny',
    themeId: 'bunny',
    tagline: 'Bunny theme · call buddy & guide',
    callBg: '#231D3F',
    callHeaderBg: '#E395FE',
    portraitBg: '#F6E8FF',
  },
  zap: {
    id: 'zap',
    name: 'Zap',
    themeId: 'hero',
    tagline: 'Hero theme · call buddy & guide',
    callBg: '#231D3F',
    callHeaderBg: '#7CB8FF',
    portraitBg: '#1C2554',
  },
  sparkle: {
    id: 'sparkle',
    name: 'Sparkle',
    themeId: 'unicorn',
    tagline: 'Unicorn theme · call buddy & guide',
    callBg: '#231D3F',
    callHeaderBg: '#F7B1EA',
    portraitBg: '#F7D7FA',
  },
  nova: {
    id: 'nova',
    name: 'Nova',
    themeId: 'space',
    tagline: 'Space theme · call buddy & guide',
    callBg: '#231D3F',
    callHeaderBg: '#38358A',
    portraitBg: '#1F2458',
  },
  coral: {
    id: 'coral',
    name: 'Coral',
    themeId: 'ocean',
    tagline: 'Ocean theme · call buddy & guide',
    callBg: '#231D3F',
    callHeaderBg: '#5EC3E8',
    portraitBg: '#C8EFFC',
  },
};

const THEME_TO_BUDDY = {
  bunny: 'bunny',
  hero: 'zap',
  superhero: 'zap',
  unicorn: 'sparkle',
  space: 'nova',
  ocean: 'coral',
};

export function getThemeBuddy(themeId) {
  const normalized = normalizeThemeId(themeId) || 'bunny';
  const buddyKey = THEME_TO_BUDDY[normalized] || 'bunny';
  return BUDDY_SPECS[buddyKey];
}

/**
 * Onboarding Category Buddies matching PDF Page 10 ("Pick your buddy!").
 */
export const ONBOARDING_BUDDY_CATEGORIES = [
  { id: 'heroes', label: 'Heroes', themeDefault: 'hero' },
  { id: 'animals', label: 'Animals', themeDefault: 'bunny' },
  { id: 'space', label: 'Space', themeDefault: 'space' },
  { id: 'ocean', label: 'Ocean', themeDefault: 'ocean' },
];

export const ONBOARDING_BUDDIES = {
  heroes: [
    {
      id: 'zap-teal',
      baseBuddy: 'zap',
      name: 'Zap',
      bg: '#1D1A42',
      skin: '#C48A62',
      hair: '#172554',
      hairStyle: 'spiky',
      mask: '#14B8A6',
    },
    {
      id: 'zap-shadow',
      baseBuddy: 'zap',
      name: 'Blaze',
      bg: '#1D1A42',
      skin: '#F3CFA9',
      hair: '#78350F',
      hairStyle: 'spiky',
      mask: '#1F2937',
    },
    {
      id: 'zap-bolt',
      baseBuddy: 'zap',
      name: 'Flash',
      bg: '#1D1A42',
      skin: '#6B3F28',
      hair: '#172554',
      hairStyle: 'spiky',
      mask: '#FFFFFF',
    },
    {
      id: 'zap-crown',
      baseBuddy: 'zap',
      name: 'Sunny',
      bg: '#1D1A42',
      skin: '#C48A62',
      hair: '#F59E0B',
      hairStyle: 'crown',
      mask: '#EC4899',
    },
    {
      id: 'robo-hero',
      baseBuddy: 'zap',
      name: 'Beep',
      bg: '#1D1A42',
      variant: 'robot',
    },
    {
      id: 'zap-ruby',
      baseBuddy: 'zap',
      name: 'Ruby',
      bg: '#1D1A42',
      skin: '#D69F78',
      hair: '#172554',
      hairStyle: 'spiky',
      mask: '#E11D48',
    },
  ],
  animals: [
    { id: 'bunny', baseBuddy: 'bunny', name: 'Bunny', bg: '#F7E7FD' },
    { id: 'sparkle', baseBuddy: 'sparkle', name: 'Sparkle', bg: '#F7DDFC' },
    { id: 'animal-fox', baseBuddy: 'bunny', name: 'Pip Fox', bg: '#FFEAD5', fur: '#F97316', innerEar: '#FED7AA', earType: 'pointed' },
    { id: 'animal-bear', baseBuddy: 'bunny', name: 'Cocoa', bg: '#F5E6D8', fur: '#A16207', innerEar: '#FDE68A', earType: 'round' },
    { id: 'animal-cat', baseBuddy: 'bunny', name: 'Mochi', bg: '#E0F2FE', fur: '#94A3B8', innerEar: '#FBCFE8', earType: 'pointed' },
    { id: 'animal-panda', baseBuddy: 'bunny', name: 'Bamboo', bg: '#DCFCE7', fur: '#FFFFFF', innerEar: '#1E293B', earType: 'round', pandaSpots: true },
  ],
  space: [
    { id: 'nova', baseBuddy: 'nova', name: 'Nova', bg: '#1D1E4C', skin: '#8D583E' },
    { id: 'nova-sky', baseBuddy: 'nova', name: 'Astro', bg: '#1D1E4C', skin: '#F3CFA9', visor: '#38BDF8' },
    { id: 'nova-luna', baseBuddy: 'nova', name: 'Luna', bg: '#1D1E4C', skin: '#C48A62', visor: '#C084FC' },
    { id: 'nova-star', baseBuddy: 'nova', name: 'Comet', bg: '#1D1E4C', skin: '#6B3F28', visor: '#FACC15' },
    { id: 'nova-bot', baseBuddy: 'nova', name: 'Orbit', bg: '#1D1E4C', variant: 'robot', visor: '#38BDF8' },
    { id: 'nova-sunny', baseBuddy: 'nova', name: 'Nebula', bg: '#1D1E4C', skin: '#E7B48E', visor: '#F472B6' },
  ],
  ocean: [
    { id: 'coral', baseBuddy: 'coral', name: 'Coral', bg: '#CFF3FC', hair: '#14B8A6' },
    { id: 'coral-aqua', baseBuddy: 'coral', name: 'Pearl', bg: '#E0F7FA', hair: '#06B6D4', skin: '#C48A62' },
    { id: 'coral-kelp', baseBuddy: 'coral', name: 'Splash', bg: '#CCFBF1', hair: '#0D9488', skin: '#8D583E' },
    { id: 'coral-sky', baseBuddy: 'coral', name: 'Ripple', bg: '#E0F2FE', hair: '#0284C7', skin: '#F3CFA9' },
    { id: 'coral-shell', baseBuddy: 'coral', name: 'Breeze', bg: '#FCE7F3', hair: '#EC4899', skin: '#D69F78' },
    { id: 'coral-wave', baseBuddy: 'coral', name: 'Tide', bg: '#DDF6FF', hair: '#2563EB', skin: '#C48A62' },
  ],
};

export function findOnboardingBuddyById(avatarId) {
  if (!avatarId) return null;
  for (const list of Object.values(ONBOARDING_BUDDIES)) {
    const match = list.find((item) => item.id === avatarId);
    if (match) return match;
  }
  return null;
}

export function resolveBuddyMeta(buddyId, fallbackThemeId = 'bunny') {
  const onboarding = findOnboardingBuddyById(buddyId);
  if (onboarding) {
    return {
      ...onboarding,
      baseBuddy: onboarding.baseBuddy,
      name: onboarding.name,
    };
  }
  const direct = BUDDY_SPECS[buddyId];
  if (direct) {
    return {
      ...direct,
      baseBuddy: direct.id,
    };
  }
  const themeBuddy = getThemeBuddy(fallbackThemeId);
  return {
    ...themeBuddy,
    baseBuddy: themeBuddy.id,
  };
}

export const GUEST_BUDDY_STORAGE_KEY = 'codepuff_onboarding_buddy';

export function readGuestOnboardingBuddy() {
  if (typeof window === 'undefined') {
    return { name: '', character: null, buddySelected: false };
  }
  try {
    const raw = localStorage.getItem(GUEST_BUDDY_STORAGE_KEY);
    if (!raw) return { name: '', character: null, buddySelected: false };
    const parsed = JSON.parse(raw);
    return {
      name: typeof parsed?.name === 'string' ? parsed.name : '',
      character: typeof parsed?.character === 'string' ? parsed.character : null,
      buddySelected: Boolean(parsed?.buddySelected ?? parsed?.character),
    };
  } catch {
    return { name: '', character: null, buddySelected: false };
  }
}

export function writeGuestOnboardingBuddy({ name, character, buddySelected = true }) {
  if (typeof window === 'undefined') return;
  try {
    localStorage.setItem(
      GUEST_BUDDY_STORAGE_KEY,
      JSON.stringify({
        name: typeof name === 'string' ? name.trim() : '',
        character: character || 'zap-teal',
        buddySelected: Boolean(buddySelected),
      })
    );
  } catch {
    // ignore storage errors
  }
}
