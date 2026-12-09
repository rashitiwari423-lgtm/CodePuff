import React from 'react';
import { findOnboardingBuddyById } from '../../data/buddiesData';
import { getMoodMeta, normalizeMood } from '../../data/characterMoods';
import { useOptionalEquipment } from '../../context/EquipmentContext';
import {
  BuddyBackEquipmentLayer,
  BuddyFrontEquipmentLayer,
  PortraitEquipmentLayer,
} from './BuddyEquipmentOverlays';

/**
 * Unified expressive face overlay shared across all 5 CodePuff buddies
 * for all 11 states: normal, talking, happy, excited, thinking, oops,
 * proud, bored, grumpy, sad, sick.
 */
function BuddyFaceExpression({ mood = 'normal', cx = 100, eyeY = 92, cheekY = 104, isAnimal = false, noseColor = '#F472B6' }) {
  const leftEyeX = cx - 18;
  const rightEyeX = cx + 18;
  const mouthY = eyeY + 18;

  const renderEyes = () => {
    switch (mood) {
      case 'happy':
      case 'excited':
      case 'proud':
        return (
          <>
            <path d={`M${leftEyeX - 8} ${eyeY + 2} Q${leftEyeX} ${eyeY - 9} ${leftEyeX + 8} ${eyeY + 2}`} stroke="#231D3F" strokeWidth="4" strokeLinecap="round" fill="none" />
            <path d={`M${rightEyeX - 8} ${eyeY + 2} Q${rightEyeX} ${eyeY - 9} ${rightEyeX + 8} ${eyeY + 2}`} stroke="#231D3F" strokeWidth="4" strokeLinecap="round" fill="none" />
          </>
        );
      case 'bored':
        return (
          <>
            <line x1={leftEyeX - 7} y1={eyeY} x2={leftEyeX + 7} y2={eyeY} stroke="#231D3F" strokeWidth="3.5" strokeLinecap="round" />
            <line x1={rightEyeX - 7} y1={eyeY} x2={rightEyeX + 7} y2={eyeY} stroke="#231D3F" strokeWidth="3.5" strokeLinecap="round" />
            <path d={`M${leftEyeX - 6} ${eyeY - 12} Q${leftEyeX} ${eyeY - 14} ${leftEyeX + 6} ${eyeY - 12}`} stroke="#231D3F" strokeWidth="2.5" strokeLinecap="round" fill="none" />
            <path d={`M${rightEyeX - 6} ${eyeY - 12} Q${rightEyeX} ${eyeY - 14} ${rightEyeX + 6} ${eyeY - 12}`} stroke="#231D3F" strokeWidth="2.5" strokeLinecap="round" fill="none" />
          </>
        );
      case 'grumpy':
        return (
          <>
            <circle cx={leftEyeX} cy={eyeY + 1} r="5.5" fill="#231D3F" />
            <circle cx={rightEyeX} cy={eyeY + 1} r="5.5" fill="#231D3F" />
            <circle cx={leftEyeX - 1.5} cy={eyeY - 1} r="1.8" fill="#FFFFFF" />
            <circle cx={rightEyeX - 1.5} cy={eyeY - 1} r="1.8" fill="#FFFFFF" />
            <path d={`M${leftEyeX - 9} ${eyeY - 12} L${leftEyeX + 6} ${eyeY - 6}`} stroke="#231D3F" strokeWidth="3.6" strokeLinecap="round" />
            <path d={`M${rightEyeX + 9} ${eyeY - 12} L${rightEyeX - 6} ${eyeY - 6}`} stroke="#231D3F" strokeWidth="3.6" strokeLinecap="round" />
          </>
        );
      case 'sad':
        return (
          <>
            <circle cx={leftEyeX} cy={eyeY + 2} r="6.5" fill="#231D3F" />
            <circle cx={rightEyeX} cy={eyeY + 2} r="6.5" fill="#231D3F" />
            <circle cx={leftEyeX - 2} cy={eyeY} r="2.2" fill="#FFFFFF" />
            <circle cx={rightEyeX - 2} cy={eyeY} r="2.2" fill="#FFFFFF" />
            <path d={`M${leftEyeX - 8} ${eyeY - 7} L${leftEyeX + 5} ${eyeY - 12}`} stroke="#231D3F" strokeWidth="3" strokeLinecap="round" />
            <path d={`M${rightEyeX + 8} ${eyeY - 7} L${rightEyeX - 5} ${eyeY - 12}`} stroke="#231D3F" strokeWidth="3" strokeLinecap="round" />
            {/* Cute tear drop */}
            <path d={`M${rightEyeX + 9} ${eyeY + 6} C${rightEyeX + 12} ${eyeY + 12} ${rightEyeX + 12} ${eyeY + 16} ${rightEyeX + 8} ${eyeY + 16} C${rightEyeX + 5} ${eyeY + 16} ${rightEyeX + 5} ${eyeY + 12} ${rightEyeX + 9} ${eyeY + 6}Z`} fill="#7DD3FC" />
          </>
        );
      case 'sick':
      case 'oops':
        return (
          <>
            <path d={`M${leftEyeX - 6} ${eyeY - 4} L${leftEyeX + 4} ${eyeY + 1} L${leftEyeX - 6} ${eyeY + 5}`} stroke="#231D3F" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
            <path d={`M${rightEyeX + 6} ${eyeY - 4} L${rightEyeX - 4} ${eyeY + 1} L${rightEyeX + 6} ${eyeY + 5}`} stroke="#231D3F" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
          </>
        );
      case 'thinking':
        return (
          <>
            <circle cx={leftEyeX} cy={eyeY - 2} r="6" fill="#231D3F" />
            <circle cx={rightEyeX} cy={eyeY - 2} r="6" fill="#231D3F" />
            <circle cx={leftEyeX + 2} cy={eyeY - 4} r="2.2" fill="#FFFFFF" />
            <circle cx={rightEyeX + 2} cy={eyeY - 4} r="2.2" fill="#FFFFFF" />
            <path d={`M${leftEyeX - 7} ${eyeY - 12} Q${leftEyeX} ${eyeY - 15} ${leftEyeX + 7} ${eyeY - 12}`} stroke="#231D3F" strokeWidth="2.8" strokeLinecap="round" fill="none" />
            <path d={`M${rightEyeX - 7} ${eyeY - 14} Q${rightEyeX} ${eyeY - 18} ${rightEyeX + 7} ${eyeY - 13}`} stroke="#231D3F" strokeWidth="2.8" strokeLinecap="round" fill="none" />
          </>
        );
      case 'talking':
      case 'normal':
      default:
        return (
          <>
            <circle cx={leftEyeX} cy={eyeY} r="6.5" fill="#231D3F" />
            <circle cx={rightEyeX} cy={eyeY} r="6.5" fill="#231D3F" />
            <circle cx={leftEyeX - 2} cy={eyeY - 2.2} r="2.3" fill="#FFFFFF" />
            <circle cx={rightEyeX - 2} cy={eyeY - 2.2} r="2.3" fill="#FFFFFF" />
            <path
              d={`M${leftEyeX - 7} ${eyeY - 12} Q${leftEyeX} ${mood === 'talking' ? eyeY - 16 : eyeY - 13} ${leftEyeX + 7} ${eyeY - 12}`}
              stroke="#231D3F"
              strokeWidth="2.8"
              strokeLinecap="round"
              fill="none"
            />
            <path
              d={`M${rightEyeX - 7} ${eyeY - 12} Q${rightEyeX} ${mood === 'talking' ? eyeY - 16 : eyeY - 13} ${rightEyeX + 7} ${eyeY - 12}`}
              stroke="#231D3F"
              strokeWidth="2.8"
              strokeLinecap="round"
              fill="none"
            />
          </>
        );
    }
  };

  const renderMouth = () => {
    switch (mood) {
      case 'excited':
      case 'happy':
      case 'talking':
      case 'proud':
        return (
          <g>
            <path
              d={`M${cx - 12} ${mouthY - 2} Q${cx} ${mouthY + 14} ${cx + 12} ${mouthY - 2} Z`}
              fill="#9F1239"
              stroke="#231D3F"
              strokeWidth="2.2"
              strokeLinejoin="round"
            />
            <ellipse cx={cx} cy={mouthY + 5} rx="6" ry="3.2" fill="#FB7185" />
          </g>
        );
      case 'bored':
        return (
          <ellipse cx={cx} cy={mouthY + 3} rx="6" ry="7" fill="#9F1239" stroke="#231D3F" strokeWidth="2.2" />
        );
      case 'oops':
        return (
          <path
            d={`M${cx - 9} ${mouthY + 3} Q${cx - 4} ${mouthY - 1} ${cx} ${mouthY + 3} Q${cx + 4} ${mouthY + 7} ${cx + 9} ${mouthY + 2}`}
            stroke="#231D3F"
            strokeWidth="3"
            strokeLinecap="round"
            fill="none"
          />
        );
      case 'grumpy':
      case 'sad':
      case 'sick':
        return (
          <path
            d={`M${cx - 10} ${mouthY + 6} Q${cx} ${mouthY - 3} ${cx + 10} ${mouthY + 6}`}
            stroke="#231D3F"
            strokeWidth="3.2"
            strokeLinecap="round"
            fill="none"
          />
        );
      case 'thinking':
        return (
          <circle cx={cx + 3} cy={mouthY + 3} r="3.5" fill="#9F1239" stroke="#231D3F" strokeWidth="2" />
        );
      case 'normal':
      default:
        return (
          <path
            d={`M${cx - 9} ${mouthY} Q${cx} ${mouthY + 8} ${cx + 9} ${mouthY}`}
            stroke="#231D3F"
            strokeWidth="3.2"
            strokeLinecap="round"
            fill="none"
          />
        );
    }
  };

  return (
    <g>
      {/* Rosy Cheeks */}
      <circle cx={cx - 26} cy={cheekY} r="7" fill="#F9A8D4" opacity={mood === 'sick' ? 0.35 : 0.75} />
      <circle cx={cx + 26} cy={cheekY} r="7" fill="#F9A8D4" opacity={mood === 'sick' ? 0.35 : 0.75} />

      {renderEyes()}

      {/* Cute triangle/button nose */}
      {isAnimal ? (
        <polygon points={`${cx - 5},${eyeY + 8} ${cx + 5},${eyeY + 8} ${cx},${eyeY + 14}`} fill={noseColor} />
      ) : (
        <ellipse cx={cx} cy={eyeY + 10} rx="4" ry="5" fill={noseColor} opacity="0.8" />
      )}

      {renderMouth()}
    </g>
  );
}

/**
 * Mood environment accents matching PDF Page 24 & Phase 8 charts
 * (sparkles, Proud crown, Thinking ?, Oops !, Grumpy mark, Bored Zzz, Sick ice-cap & thermometer).
 */
function MoodOverlays({ mood }) {
  if (mood === 'proud') {
    return (
      <g>
        {/* Celebration Crown */}
        <polygon
          points="80,22 86,6 95,16 100,4 105,16 114,6 120,22"
          fill="#FACC15"
          stroke="#D97706"
          strokeWidth="2"
          strokeLinejoin="round"
        />
        <circle cx="100" cy="14" r="2.2" fill="#EC4899" />
        {/* Sparkles */}
        <path d="M26 52 L29 59 L36 62 L29 65 L26 72 L23 65 L16 62 L23 59 Z" fill="#FACC15" />
        <path d="M172 46 L175 53 L182 56 L175 59 L172 66 L169 59 L162 56 L169 53 Z" fill="#FACC15" />
        <circle cx="38" cy="40" r="3" fill="#F472B6" />
        <circle cx="164" cy="36" r="3.5" fill="#38BDF8" />
      </g>
    );
  }
  if (mood === 'excited') {
    return (
      <g>
        <path d="M26 52 L29 59 L36 62 L29 65 L26 72 L23 65 L16 62 L23 59 Z" fill="#FACC15" />
        <path d="M172 46 L175 53 L182 56 L175 59 L172 66 L169 59 L162 56 L169 53 Z" fill="#FACC15" />
        <circle cx="38" cy="40" r="3" fill="#F472B6" />
        <circle cx="164" cy="36" r="3.5" fill="#38BDF8" />
      </g>
    );
  }
  if (mood === 'thinking') {
    return (
      <g>
        <circle cx="152" cy="54" r="4" fill="#CBD5E1" />
        <circle cx="164" cy="42" r="6" fill="#E2E8F0" />
        <ellipse cx="176" cy="26" rx="14" ry="10" fill="#FFFFFF" stroke="#F59E0B" strokeWidth="2.2" />
        <text x="176" y="30" textAnchor="middle" fontSize="12" fontWeight="900" fill="#D97706">?</text>
      </g>
    );
  }
  if (mood === 'oops') {
    return (
      <g>
        {/* Crisp red Oops ! accent + gentle sweat drop */}
        <circle cx="162" cy="34" r="11" fill="#FEE2E2" stroke="#EF4444" strokeWidth="2" />
        <text x="162" y="39" textAnchor="middle" fontSize="14" fontWeight="900" fill="#DC2626">!</text>
        <path d="M36 62 C32 70 32 76 36 76 C40 76 40 70 36 62 Z" fill="#60A5FA" />
      </g>
    );
  }
  if (mood === 'bored') {
    return (
      <g fill="#6366F1" fontWeight="800">
        <text x="148" y="54" fontSize="12">Z</text>
        <text x="158" y="42" fontSize="14">z</text>
        <text x="169" y="30" fontSize="16">z</text>
      </g>
    );
  }
  if (mood === 'grumpy') {
    return (
      <g>
        {/* Comic Anger Mark + Puff */}
        <path d="M154 28 L160 34 M164 26 L158 32 M162 36 L168 42" stroke="#EF4444" strokeWidth="2.8" strokeLinecap="round" />
        <circle cx="156" cy="60" r="6" fill="#E2E8F0" stroke="#94A3B8" strokeWidth="1.5" />
        <circle cx="164" cy="56" r="5" fill="#E2E8F0" stroke="#94A3B8" strokeWidth="1.5" />
      </g>
    );
  }
  if (mood === 'sick') {
    return (
      <g>
        {/* Soft Blue Ice-Pack resting on forehead + Thermometer by mouth (PDF Page 24) */}
        <ellipse cx="100" cy="34" rx="20" ry="9" fill="#BAE6FD" stroke="#0284C7" strokeWidth="2.2" />
        <path d="M84 34 Q100 29 116 34" stroke="#7DD3FC" strokeWidth="2" strokeLinecap="round" fill="none" />
        <circle cx="100" cy="24" r="4.5" fill="#7DD3FC" stroke="#0284C7" strokeWidth="1.8" />
        <g transform="translate(110 100) rotate(-22)">
          <rect x="0" y="-2.5" width="24" height="5" rx="2.5" fill="#FFFFFF" stroke="#64748B" strokeWidth="1.4" />
          <line x1="6" y1="0" x2="18" y2="0" stroke="#EF4444" strokeWidth="2" strokeLinecap="round" />
          <circle cx="3" cy="0" r="3" fill="#EF4444" />
        </g>
        <circle cx="32" cy="144" r="6" fill="#94A3B8" opacity="0.45" />
        <circle cx="166" cy="136" r="7" fill="#94A3B8" opacity="0.45" />
      </g>
    );
  }
  return null;
}

/**
 * Full-body reusable character supporting all 5 theme buddies AND all 24 onboarding variants across all canonical moods (PDF Page 24).
 */
export function BuddyCharacter({
  buddyId = 'bunny',
  mood: rawMood = 'happy',
  equippedItems: equippedItemsProp,
  showEquipped = true,
  className = 'w-28 h-auto',
  ariaLabel,
}) {
  const equipmentCtx = useOptionalEquipment();
  const resolvedEquipped = showEquipped
    ? (equippedItemsProp ?? equipmentCtx?.equippedItems ?? {})
    : {};
  const mood = normalizeMood(rawMood);
  const moodMeta = getMoodMeta(mood);
  const onboardingVariant = findOnboardingBuddyById(buddyId);
  const rawBase =
    onboardingVariant?.baseBuddy ||
    (buddyId === 'hero'
      ? 'zap'
      : buddyId === 'unicorn'
        ? 'sparkle'
        : buddyId === 'space'
          ? 'nova'
          : buddyId === 'ocean'
            ? 'coral'
            : buddyId);
  const isRobot = onboardingVariant?.variant === 'robot';
  const key = isRobot ? 'robot' : rawBase;
  const label = ariaLabel || `${onboardingVariant?.name || key} buddy feeling ${mood}`;

  const motionClass = moodMeta.motionClass || '';
  const buddyEyeY = isRobot
    ? 72
    : key === 'sparkle'
      ? 85
      : key === 'nova'
        ? 86
        : key === 'coral'
          ? 90
          : 88;

  return (
    <svg
      viewBox="0 0 200 225"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      data-buddy-mood={mood}
      className={`transition-transform duration-300 ease-out ${motionClass} ${className}`}
      role="img"
      aria-label={label}
    >
      {/* Soft Ground Shadow */}
      <ellipse cx="100" cy="212" rx="44" ry="8" fill="#1E1B4B" opacity="0.16" />

      {/* Back Gear Layer (Cape, Wings, Backpack) */}
      <BuddyBackEquipmentLayer backId={resolvedEquipped?.back} />

      {/* 0. ROBOT VARIANT (Beep / Orbit) */}
      {isRobot && (
        <g>
          <line x1="100" y1="18" x2="100" y2="38" stroke="#E2E8F0" strokeWidth="5" strokeLinecap="round" />
          <circle cx="100" cy="15" r="7" fill={rawBase === 'nova' ? '#38BDF8' : '#E11D48'} />
          <rect x="74" y="176" width="18" height="28" rx="7" fill="#64748B" />
          <rect x="108" y="176" width="18" height="28" rx="7" fill="#64748B" />
          <rect x="68" y="196" width="26" height="12" rx="6" fill={rawBase === 'nova' ? '#38BDF8' : '#2DD4BF'} />
          <rect x="106" y="196" width="26" height="12" rx="6" fill={rawBase === 'nova' ? '#38BDF8' : '#2DD4BF'} />
          <rect x="66" y="128" width="68" height="54" rx="18" fill={rawBase === 'nova' ? '#E2E8F0' : '#94A3B8'} stroke="#475569" strokeWidth="2.5" />
          <rect x="82" y="142" width="36" height="24" rx="8" fill="#0F172A" />
          <circle cx="100" cy="154" r="6" fill={rawBase === 'nova' ? '#38BDF8' : '#2DD4BF'} />
          <ellipse cx="54" cy="150" rx="10" ry="18" transform="rotate(16 54 150)" fill="#CBD5E1" />
          <ellipse cx="146" cy="150" rx="10" ry="18" transform="rotate(-16 146 150)" fill="#CBD5E1" />
          <rect x="56" y="38" width="88" height="78" rx="22" fill="#CBD5E1" stroke="#64748B" strokeWidth="2.5" />
          <rect x="68" y="52" width="64" height="48" rx="14" fill="#0F172A" />
          <path d="M78 70 Q85 60 92 70" stroke={onboardingVariant?.visor || '#2DD4BF'} strokeWidth="4.5" strokeLinecap="round" fill="none" />
          <path d="M108 70 Q115 60 122 70" stroke={onboardingVariant?.visor || '#2DD4BF'} strokeWidth="4.5" strokeLinecap="round" fill="none" />
          <path d="M84 86 Q100 96 116 86" stroke={onboardingVariant?.visor || '#2DD4BF'} strokeWidth="4" strokeLinecap="round" fill="none" />
        </g>
      )}

      {/* 1. BUNNY & ANIMAL FRIENDS (Bunny, Fox, Bear, Cat, Panda) */}
      {!isRobot && (key === 'bunny' || !['zap', 'sparkle', 'nova', 'coral'].includes(key)) && (
        <g>
          {/* Ears: Round (Bear/Panda), Pointed (Fox/Cat), or Bunny */}
          {onboardingVariant?.earType === 'round' ? (
            <>
              <circle cx="64" cy="52" r="18" fill={onboardingVariant.fur || '#FFFFFF'} stroke="#E5D5F2" strokeWidth="2.5" />
              <circle cx="136" cy="52" r="18" fill={onboardingVariant.fur || '#FFFFFF'} stroke="#E5D5F2" strokeWidth="2.5" />
              <circle cx="64" cy="52" r="9" fill={onboardingVariant.innerEar || '#FDA4AF'} />
              <circle cx="136" cy="52" r="9" fill={onboardingVariant.innerEar || '#FDA4AF'} />
            </>
          ) : onboardingVariant?.earType === 'pointed' ? (
            <>
              <polygon points="54,72 62,28 88,58" fill={onboardingVariant.fur || '#FFFFFF'} stroke="#E5D5F2" strokeWidth="2.5" strokeLinejoin="round" />
              <polygon points="61,66 66,40 82,58" fill={onboardingVariant.innerEar || '#FDA4AF'} />
              <polygon points="146,72 138,28 112,58" fill={onboardingVariant.fur || '#FFFFFF'} stroke="#E5D5F2" strokeWidth="2.5" strokeLinejoin="round" />
              <polygon points="139,66 134,40 118,58" fill={onboardingVariant.innerEar || '#FDA4AF'} />
            </>
          ) : (
            <>
              <rect
                x="64"
                y="14"
                width="24"
                height="58"
                rx="12"
                transform={mood === 'sad' ? 'rotate(-24 76 48)' : 'rotate(-6 76 48)'}
                fill={onboardingVariant?.fur || '#FFFFFF'}
                stroke="#E5D5F2"
                strokeWidth="3"
              />
              <rect
                x="70"
                y="22"
                width="12"
                height="40"
                rx="6"
                transform={mood === 'sad' ? 'rotate(-24 76 48)' : 'rotate(-6 76 48)'}
                fill={onboardingVariant?.innerEar || '#FDA4AF'}
              />
              <rect
                x="112"
                y="14"
                width="24"
                height="58"
                rx="12"
                transform={mood === 'sad' ? 'rotate(24 124 48)' : 'rotate(6 124 48)'}
                fill={onboardingVariant?.fur || '#FFFFFF'}
                stroke="#E5D5F2"
                strokeWidth="3"
              />
              <rect
                x="118"
                y="22"
                width="12"
                height="40"
                rx="6"
                transform={mood === 'sad' ? 'rotate(24 124 48)' : 'rotate(6 124 48)'}
                fill={onboardingVariant?.innerEar || '#FDA4AF'}
              />
            </>
          )}

          {/* Feet & Purple Sneakers */}
          <rect x="70" y="188" width="24" height="18" rx="9" fill="#7C3AED" />
          <rect x="106" y="188" width="24" height="18" rx="9" fill="#7C3AED" />
          <rect x="68" y="200" width="28" height="8" rx="4" fill="#FFFFFF" />
          <rect x="104" y="200" width="28" height="8" rx="4" fill="#FFFFFF" />

          {/* Pink Hoodie Torso */}
          <rect x="64" y="128" width="72" height="62" rx="26" fill="#F472B6" stroke="#DB2777" strokeWidth="2.5" />
          <path d="M80 156 H120 V176 C120 182 80 182 80 176 Z" fill="#EC4899" opacity="0.55" />

          {/* Arms (raised on excited/proud) */}
          <ellipse
            cx={mood === 'excited' ? 52 : 56}
            cy={mood === 'excited' ? 128 : 154}
            rx="11"
            ry="20"
            transform={mood === 'excited' ? 'rotate(-42 52 128)' : 'rotate(16 56 154)'}
            fill="#F472B6"
            stroke="#DB2777"
            strokeWidth="2.5"
          />
          <ellipse
            cx={mood === 'excited' || mood === 'proud' ? 148 : 144}
            cy={mood === 'excited' || mood === 'proud' ? 128 : 154}
            rx="11"
            ry="20"
            transform={mood === 'excited' || mood === 'proud' ? 'rotate(42 148 128)' : 'rotate(-16 144 154)'}
            fill="#F472B6"
            stroke="#DB2777"
            strokeWidth="2.5"
          />

          {/* Animal Head */}
          <ellipse cx="100" cy="94" rx="46" ry="38" fill={onboardingVariant?.fur || '#FFFFFF'} stroke="#E5D5F2" strokeWidth="3" />
          {onboardingVariant?.pandaSpots && (
            <>
              <ellipse cx="82" cy="88" rx="11" ry="9" transform="rotate(-15 82 88)" fill="#CBD5E1" opacity="0.65" />
              <ellipse cx="118" cy="88" rx="11" ry="9" transform="rotate(15 118 88)" fill="#CBD5E1" opacity="0.65" />
            </>
          )}
          <BuddyFaceExpression mood={mood} cx={100} eyeY={88} cheekY={100} isAnimal noseColor={onboardingVariant?.earType ? '#1E293B' : '#F472B6'} />

          {/* Yellow Bowtie */}
          <polygon points="82,126 100,134 82,142" fill="#FACC15" stroke="#CA8A04" strokeWidth="2" strokeLinejoin="round" />
          <polygon points="118,126 100,134 118,142" fill="#FACC15" stroke="#CA8A04" strokeWidth="2" strokeLinejoin="round" />
          <circle cx="100" cy="134" r="5" fill="#FDE047" stroke="#CA8A04" strokeWidth="2" />

          {/* Sick tissue accent */}
          {mood === 'sick' && (
            <path d="M98 106 L124 126 L108 134 Z" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="2" />
          )}
        </g>
      )}

      {/* 2. ZAP & HERO VARIANTS */}
      {!isRobot && key === 'zap' && (
        <g>
          {/* Flowing Orange Hero Cape */}
          <path d="M58 130 L34 196 Q100 182 166 196 L142 130 Z" fill="#F59E0B" stroke="#D97706" strokeWidth="2.5" strokeLinejoin="round" />

          {/* Legs & Hero Boots */}
          <rect x="74" y="176" width="18" height="28" rx="6" fill="#1E1B4B" />
          <rect x="108" y="176" width="18" height="28" rx="6" fill="#1E1B4B" />
          <rect x="70" y="196" width="24" height="12" rx="6" fill="#F59E0B" />
          <rect x="106" y="196" width="24" height="12" rx="6" fill="#F59E0B" />

          {/* Hero Suit Torso */}
          <rect x="66" y="128" width="68" height="54" rx="20" fill="#7C3AED" stroke="#5B21B6" strokeWidth="2.5" />
          {/* Lightning Bolt / Star Emblem */}
          <polygon points="103,140 93,154 101,154 97,168 109,151 101,151" fill="#FACC15" />

          {/* Hero Arms */}
          <ellipse
            cx={mood === 'excited' ? 50 : 56}
            cy={mood === 'excited' ? 124 : 150}
            rx="10"
            ry="19"
            transform={mood === 'excited' ? 'rotate(-45 50 124)' : 'rotate(16 56 150)'}
            fill={onboardingVariant?.skin || '#C48A62'}
          />
          <ellipse
            cx={mood === 'excited' || mood === 'proud' ? 150 : 144}
            cy={mood === 'excited' || mood === 'proud' ? 124 : 150}
            rx="10"
            ry="19"
            transform={mood === 'excited' || mood === 'proud' ? 'rotate(45 150 124)' : 'rotate(-16 144 150)'}
            fill={onboardingVariant?.skin || '#C48A62'}
          />

          {/* Spiky / Crown Hair + Head */}
          {onboardingVariant?.hairStyle === 'crown' ? (
            <polygon points="62,64 72,30 86,52 100,24 114,52 128,30 138,64" fill="#F59E0B" />
          ) : (
            <polygon points="62,64 70,34 86,52 100,28 114,52 130,34 138,64" fill={onboardingVariant?.hair || '#172554'} />
          )}
          <circle cx="100" cy="88" r="39" fill={onboardingVariant?.skin || '#C48A62'} />

          {/* Domino Mask */}
          <path d="M59 80 Q100 88 141 80 L137 98 Q100 94 63 98 Z" fill={onboardingVariant?.mask || '#14B8A6'} />

          <BuddyFaceExpression mood={mood} cx={100} eyeY={88} cheekY={100} noseColor="#9A6141" />
        </g>
      )}

      {/* 3. SPARKLE (Unicorn theme — Gold Horn + Rainbow Mane) */}
      {!isRobot && key === 'sparkle' && (
        <g>
          {/* Rainbow Tail */}
          <path d="M138 156 Q172 150 166 184" stroke="#EC4899" strokeWidth="10" strokeLinecap="round" fill="none" />
          <path d="M138 164 Q168 162 162 192" stroke="#FACC15" strokeWidth="8" strokeLinecap="round" fill="none" />
          <path d="M136 170 Q164 172 156 198" stroke="#38BDF8" strokeWidth="7" strokeLinecap="round" fill="none" />

          {/* Legs & Lavender Hooves */}
          <rect x="72" y="176" width="20" height="30" rx="9" fill="#FFFFFF" stroke="#E9D5FF" strokeWidth="2.5" />
          <rect x="108" y="176" width="20" height="30" rx="9" fill="#FFFFFF" stroke="#E9D5FF" strokeWidth="2.5" />
          <rect x="72" y="196" width="20" height="11" rx="5" fill="#A855F7" />
          <rect x="108" y="196" width="20" height="11" rx="5" fill="#A855F7" />

          {/* Unicorn Torso */}
          <rect x="64" y="128" width="72" height="58" rx="28" fill="#FFFFFF" stroke="#E9D5FF" strokeWidth="3" />
          <ellipse cx="100" cy="158" rx="18" ry="18" fill="#F3E8FF" />

          {/* Rainbow Mane flowing side */}
          <path d="M134 62 Q158 92 146 138" stroke="#EC4899" strokeWidth="10" strokeLinecap="round" fill="none" />
          <path d="M130 70 Q150 98 140 138" stroke="#FACC15" strokeWidth="8" strokeLinecap="round" fill="none" />
          <path d="M126 78 Q142 104 134 136" stroke="#38BDF8" strokeWidth="6" strokeLinecap="round" fill="none" />

          {/* Arms */}
          <ellipse cx="56" cy="152" rx="10" ry="18" transform="rotate(18 56 152)" fill="#FFFFFF" stroke="#E9D5FF" strokeWidth="2.5" />
          <ellipse cx="144" cy="152" rx="10" ry="18" transform="rotate(-18 144 152)" fill="#FFFFFF" stroke="#E9D5FF" strokeWidth="2.5" />

          {/* Ears & Golden Spiral Horn */}
          <polygon points="62,64 72,38 82,60" fill="#FFFFFF" stroke="#E9D5FF" strokeWidth="2.5" strokeLinejoin="round" />
          <polygon points="138,64 128,38 118,60" fill="#FFFFFF" stroke="#E9D5FF" strokeWidth="2.5" strokeLinejoin="round" />
          <polygon points="100,14 91,56 109,56" fill="#F59E0B" stroke="#D97706" strokeWidth="2" strokeLinejoin="round" />
          <line x1="95" y1="36" x2="106" y2="32" stroke="#FDE047" strokeWidth="2.5" strokeLinecap="round" />
          <line x1="93" y1="47" x2="108" y2="43" stroke="#FDE047" strokeWidth="2.5" strokeLinecap="round" />

          {/* Unicorn Head + Pink Snout */}
          <ellipse cx="100" cy="92" rx="42" ry="38" fill="#FFFFFF" stroke="#E9D5FF" strokeWidth="3" />
          <ellipse cx="100" cy="108" rx="22" ry="13" fill="#FCE7F3" />
          <BuddyFaceExpression mood={mood} cx={100} eyeY={85} cheekY={100} isAnimal noseColor="#EC4899" />
        </g>
      )}

      {/* 4. NOVA & SPACE VARIANTS */}
      {!isRobot && key === 'nova' && (
        <g>
          {/* Antenna */}
          <line x1="100" y1="22" x2="100" y2="42" stroke="#E2E8F0" strokeWidth="4" strokeLinecap="round" />
          <circle cx="100" cy="20" r="6" fill={onboardingVariant?.visor || '#F97316'} />

          {/* Astronaut Legs & Boots */}
          <rect x="70" y="176" width="22" height="28" rx="9" fill="#F1F5F9" stroke="#CBD5E1" strokeWidth="2" />
          <rect x="108" y="176" width="22" height="28" rx="9" fill="#F1F5F9" stroke="#CBD5E1" strokeWidth="2" />
          <rect x="68" y="196" width="26" height="12" rx="6" fill="#94A3B8" />
          <rect x="106" y="196" width="26" height="12" rx="6" fill="#94A3B8" />

          {/* Astronaut Torso + Star Badge */}
          <rect x="64" y="128" width="72" height="56" rx="22" fill="#F8FAFC" stroke="#CBD5E1" strokeWidth="2.5" />
          <rect x="86" y="142" width="28" height="24" rx="6" fill="#E2E8F0" />
          <circle cx="100" cy="154" r="9" fill="#2563EB" />
          <polygon points="100,147 102,152 107,152 103,155 104,160 100,157 96,160 97,155 93,152 98,152" fill="#FFFFFF" />

          {/* Arms */}
          <ellipse cx="54" cy="150" rx="11" ry="19" transform="rotate(18 54 150)" fill="#F8FAFC" stroke="#CBD5E1" strokeWidth="2.5" />
          <ellipse cx="146" cy="150" rx="11" ry="19" transform="rotate(-18 146 150)" fill="#F8FAFC" stroke="#CBD5E1" strokeWidth="2.5" />

          {/* Outer Glass Helmet */}
          <circle cx="100" cy="86" r="48" fill="#1E1B4B" fillOpacity="0.4" stroke={onboardingVariant?.visor || '#FFFFFF'} strokeWidth="4.5" />
          {/* Curly Hair + Face */}
          <circle cx="100" cy="70" r="34" fill="#1E293B" />
          <circle cx="100" cy="88" r="34" fill={onboardingVariant?.skin || '#8D583E'} />
          <BuddyFaceExpression mood={mood} cx={100} eyeY={86} cheekY={98} noseColor="#6B3F28" />

          {/* Helmet Collar */}
          <rect x="70" y="122" width="60" height="12" rx="6" fill={onboardingVariant?.visor || '#F97316'} />
        </g>
      )}

      {/* 5. CORAL & OCEAN VARIANTS */}
      {!isRobot && key === 'coral' && (
        <g>
          {/* Fluffy Ocean Hair Back */}
          <circle cx="64" cy="96" r="22" fill={onboardingVariant?.hair || '#0D9488'} />
          <circle cx="136" cy="96" r="22" fill={onboardingVariant?.hair || '#0D9488'} />
          <circle cx="100" cy="40" r="18" fill={onboardingVariant?.hair || '#14B8A6'} />

          {/* Legs & Teal Sneakers */}
          <rect x="74" y="176" width="18" height="28" rx="8" fill={onboardingVariant?.skin || '#F3CFA9'} />
          <rect x="108" y="176" width="18" height="28" rx="8" fill={onboardingVariant?.skin || '#F3CFA9'} />
          <rect x="70" y="196" width="24" height="12" rx="6" fill={onboardingVariant?.hair || '#14B8A6'} />
          <rect x="106" y="196" width="24" height="12" rx="6" fill={onboardingVariant?.hair || '#14B8A6'} />

          {/* Ocean Wave Top & Shorts */}
          <rect x="66" y="128" width="68" height="54" rx="20" fill="#1E3A8A" />
          <path d="M66 150 Q84 142 100 150 Q116 158 134 150 L134 164 L66 164 Z" fill={onboardingVariant?.hair || '#14B8A6'} />
          <circle cx="110" cy="140" r="4" fill="#FACC15" />

          {/* Arms */}
          <ellipse cx="56" cy="150" rx="10" ry="18" transform="rotate(18 56 150)" fill={onboardingVariant?.skin || '#F3CFA9'} />
          <ellipse cx="144" cy="150" rx="10" ry="18" transform="rotate(-18 144 150)" fill={onboardingVariant?.skin || '#F3CFA9'} />

          {/* Head & Hair Bangs */}
          <circle cx="100" cy="88" r="38" fill={onboardingVariant?.skin || '#F3CFA9'} />
          <path d="M62 84 C62 52 138 52 138 84 C122 66 78 66 62 84 Z" fill={onboardingVariant?.hair || '#14B8A6'} />

          {/* Pink Seashell Clip */}
          <polygon points="122,42 136,36 134,50" fill="#F472B6" stroke="#FFFFFF" strokeWidth="1.5" strokeLinejoin="round" />

          {/* Yellow Goggles on Forehead */}
          <circle cx="84" cy="64" r="11" fill="#BAE6FD" stroke="#FACC15" strokeWidth="4" />
          <circle cx="114" cy="64" r="11" fill="#BAE6FD" stroke="#FACC15" strokeWidth="4" />
          <line x1="95" y1="64" x2="103" y2="64" stroke="#FACC15" strokeWidth="4" />

          <BuddyFaceExpression mood={mood} cx={100} eyeY={90} cheekY={102} noseColor="#D69F78" />
        </g>
      )}

      {/* Equipped Outfit, Head, Face, Accessory, Pet & Special Effects */}
      <BuddyFrontEquipmentLayer equipped={resolvedEquipped} eyeY={buddyEyeY} />

      {/* Render mood overlays in front of character geometry so ice-pack, crown, and badges are never occluded */}
      <MoodOverlays mood={mood} />
    </svg>
  );
}

/**
 * Square/close-up expressive portrait matching PDF Pages 1, 5, 7, 10–14, 19–23.
 * Supports normal, talking, happy (plus custom onboarding avatar variants).
 */
export function BuddyPortrait({
  buddyId = 'bunny',
  mood = 'normal',
  equippedItems: equippedItemsProp,
  showEquipped = true,
  className = 'w-14 h-14 rounded-2xl',
  showCallBadge = false,
  ariaLabel,
}) {
  const equipmentCtx = useOptionalEquipment();
  const resolvedEquipped = showEquipped
    ? (equippedItemsProp ?? equipmentCtx?.equippedItems ?? {})
    : {};
  const onboardingVariant = findOnboardingBuddyById(buddyId);
  const resolvedBase =
    onboardingVariant?.baseBuddy ||
    (buddyId === 'hero'
      ? 'zap'
      : buddyId === 'unicorn'
        ? 'sparkle'
        : buddyId === 'space'
          ? 'nova'
          : buddyId === 'ocean'
            ? 'coral'
            : buddyId);

  const bg =
    onboardingVariant?.bg ||
    (resolvedBase === 'zap' || resolvedBase === 'nova'
      ? '#1F1B42'
      : resolvedBase === 'sparkle'
        ? '#F7E3FC'
        : resolvedBase === 'coral'
          ? '#D6F3FC'
          : '#F7E9FD');

  return (
    <div className={`relative inline-flex shrink-0 items-center justify-center overflow-hidden ${className}`} style={{ backgroundColor: bg }}>
      <svg viewBox="0 0 140 140" fill="none" className="h-full w-full" role="img" aria-label={ariaLabel || `${resolvedBase} portrait`}>
        {onboardingVariant?.variant === 'robot' ? (
          <g>
            <line x1="70" y1="16" x2="70" y2="34" stroke="#E2E8F0" strokeWidth="5" />
            <circle cx="70" cy="14" r="7" fill="#E11D48" />
            <rect x="30" y="34" width="80" height="72" rx="20" fill="#CBD5E1" />
            <rect x="42" y="48" width="56" height="44" rx="12" fill="#0F172A" />
            <path d="M52 64 Q58 56 64 64" stroke="#2DD4BF" strokeWidth="4.5" strokeLinecap="round" fill="none" />
            <path d="M76 64 Q82 56 88 64" stroke="#2DD4BF" strokeWidth="4.5" strokeLinecap="round" fill="none" />
            <path d="M56 78 Q70 88 84 78" stroke="#2DD4BF" strokeWidth="4" strokeLinecap="round" fill="none" />
          </g>
        ) : resolvedBase === 'zap' ? (
          <g>
            <path d="M22 140 C26 112 114 112 118 140 Z" fill="#7C3AED" />
            <path d="M26 122 L12 140 L34 140 Z" fill="#F59E0B" />
            <path d="M114 122 L128 140 L106 140 Z" fill="#F59E0B" />
            {onboardingVariant?.hairStyle === 'crown' ? (
              <polygon points="32,54 42,20 56,42 70,16 84,42 98,20 108,54" fill="#F59E0B" />
            ) : (
              <polygon points="32,54 44,24 58,42 70,18 84,42 96,24 108,54" fill={onboardingVariant?.hair || '#172554'} />
            )}
            <circle cx="70" cy="76" r="36" fill={onboardingVariant?.skin || '#C48A62'} />
            <path d="M32 66 Q70 76 108 66 L104 86 Q70 82 36 86 Z" fill={onboardingVariant?.mask || '#14B8A6'} />
            <BuddyFaceExpression mood={mood} cx={70} eyeY={76} cheekY={90} noseColor="#9A6141" />
          </g>
        ) : resolvedBase === 'sparkle' ? (
          <g>
            <path d="M26 140 C30 112 110 112 114 140 Z" fill="#E9D5FF" />
            <path d="M98 46 Q124 82 114 136" stroke="#EC4899" strokeWidth="10" strokeLinecap="round" fill="none" />
            <path d="M94 56 Q116 88 108 136" stroke="#FACC15" strokeWidth="8" strokeLinecap="round" fill="none" />
            <polygon points="70,8 61,44 79,44" fill="#F59E0B" />
            <polygon points="36,52 44,28 54,48" fill="#FFFFFF" stroke="#E9D5FF" strokeWidth="2" />
            <polygon points="104,52 96,28 86,48" fill="#FFFFFF" stroke="#E9D5FF" strokeWidth="2" />
            <ellipse cx="70" cy="78" rx="34" ry="34" fill="#FFFFFF" />
            <ellipse cx="70" cy="96" rx="20" ry="12" fill="#FCE7F3" />
            <BuddyFaceExpression mood={mood} cx={70} eyeY={70} cheekY={84} isAnimal noseColor="#EC4899" />
          </g>
        ) : resolvedBase === 'nova' ? (
          <g>
            <path d="M20 140 C26 112 114 112 120 140 Z" fill="#F8FAFC" />
            <rect x="46" y="106" width="48" height="10" rx="5" fill="#F97316" />
            <circle cx="70" cy="70" r="44" fill="#1E1B4B" stroke="#FFFFFF" strokeWidth="5" />
            <circle cx="70" cy="54" r="30" fill="#1E293B" />
            <circle cx="70" cy="72" r="30" fill={onboardingVariant?.skin || '#8D583E'} />
            <BuddyFaceExpression mood={mood} cx={70} eyeY={70} cheekY={84} noseColor="#6B3F28" />
          </g>
        ) : resolvedBase === 'coral' ? (
          <g>
            <path d="M22 140 C26 112 114 112 118 140 Z" fill="#1E3A8A" />
            <path d="M26 128 Q70 116 114 128 L118 140 L22 140 Z" fill="#14B8A6" />
            <circle cx="70" cy="30" r="16" fill={onboardingVariant?.hair || '#14B8A6'} />
            <circle cx="38" cy="82" r="20" fill={onboardingVariant?.hair || '#0D9488'} />
            <circle cx="102" cy="82" r="20" fill={onboardingVariant?.hair || '#0D9488'} />
            <circle cx="70" cy="76" r="34" fill={onboardingVariant?.skin || '#F3CFA9'} />
            <path d="M36 70 C36 42 104 42 104 70 C90 54 50 54 36 70 Z" fill={onboardingVariant?.hair || '#14B8A6'} />
            <circle cx="56" cy="54" r="10" fill="#BAE6FD" stroke="#FACC15" strokeWidth="3.5" />
            <circle cx="84" cy="54" r="10" fill="#BAE6FD" stroke="#FACC15" strokeWidth="3.5" />
            <BuddyFaceExpression mood={mood} cx={70} eyeY={78} cheekY={92} noseColor="#D69F78" />
          </g>
        ) : (
          /* Bunny & Animal friends */
          <g>
            <path d="M24 140 C28 112 112 112 116 140 Z" fill="#F472B6" />
            {onboardingVariant?.earType === 'round' ? (
              <>
                <circle cx="40" cy="38" r="15" fill={onboardingVariant.fur || '#FFFFFF'} stroke="#E5D5F2" strokeWidth="2" />
                <circle cx="100" cy="38" r="15" fill={onboardingVariant.fur || '#FFFFFF'} stroke="#E5D5F2" strokeWidth="2" />
                <circle cx="40" cy="38" r="8" fill={onboardingVariant.innerEar || '#FDA4AF'} />
                <circle cx="100" cy="38" r="8" fill={onboardingVariant.innerEar || '#FDA4AF'} />
              </>
            ) : onboardingVariant?.earType === 'pointed' ? (
              <>
                <polygon points="32,62 40,22 62,48" fill={onboardingVariant.fur || '#FFFFFF'} stroke="#E5D5F2" strokeWidth="2" strokeLinejoin="round" />
                <polygon points="38,56 43,32 56,48" fill={onboardingVariant.innerEar || '#FDA4AF'} />
                <polygon points="108,62 100,22 78,48" fill={onboardingVariant.fur || '#FFFFFF'} stroke="#E5D5F2" strokeWidth="2" strokeLinejoin="round" />
                <polygon points="102,56 97,32 84,48" fill={onboardingVariant.innerEar || '#FDA4AF'} />
              </>
            ) : (
              <>
                <rect x="42" y="10" width="18" height="46" rx="9" fill={onboardingVariant?.fur || '#FFFFFF'} stroke="#E5D5F2" strokeWidth="2" />
                <rect x="47" y="16" width="8" height="32" rx="4" fill={onboardingVariant?.innerEar || '#FDA4AF'} />
                <rect x="80" y="10" width="18" height="46" rx="9" fill={onboardingVariant?.fur || '#FFFFFF'} stroke="#E5D5F2" strokeWidth="2" />
                <rect x="85" y="16" width="8" height="32" rx="4" fill={onboardingVariant?.innerEar || '#FDA4AF'} />
              </>
            )}
            <ellipse cx="70" cy="78" rx="36" ry="34" fill={onboardingVariant?.fur || '#FFFFFF'} stroke="#E5D5F2" strokeWidth="2.5" />
            {onboardingVariant?.pandaSpots && (
              <>
                <ellipse cx="52" cy="74" rx="9" ry="7.5" transform="rotate(-15 52 74)" fill="#CBD5E1" opacity="0.65" />
                <ellipse cx="88" cy="74" rx="9" ry="7.5" transform="rotate(15 88 74)" fill="#CBD5E1" opacity="0.65" />
              </>
            )}
            <BuddyFaceExpression mood={mood} cx={70} eyeY={74} cheekY={88} isAnimal noseColor={onboardingVariant?.earType ? '#1E293B' : '#F472B6'} />
          </g>
        )}

        {/* Equipped Portrait Outfit Collar, Head Gear & Glasses */}
        <PortraitEquipmentLayer
          equipped={resolvedEquipped}
          eyeY={
            onboardingVariant?.variant === 'robot'
              ? 64
              : resolvedBase === 'zap'
                ? 76
                : resolvedBase === 'coral'
                  ? 78
                  : resolvedBase === 'sparkle' || resolvedBase === 'nova'
                    ? 70
                    : 74
          }
        />
      </svg>

      {showCallBadge && (
        <span className="absolute right-1.5 bottom-1.5 flex h-6 w-6 items-center justify-center rounded-full border-2 border-white bg-[#22C55E] text-[11px] text-white shadow-sm">
          📞
        </span>
      )}
    </div>
  );
}

/**
 * Unified Phase 8 Character component resolving theme/character + canonical mood.
 */
export function Character({ character = 'bunny', buddyId, mood = 'happy', ...rest }) {
  return <BuddyCharacter buddyId={buddyId || character} mood={mood} {...rest} />;
}
