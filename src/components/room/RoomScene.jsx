import React from 'react';
import RoomItem from './RoomItem';
import RoomInteraction from './RoomInteraction';
import { BuddyCharacter } from '../characters/BuddyCharacter';
import { useTheme } from '../../context/ThemeContext';
import {
  BlossomFlowerIcon,
  StarSparkleIcon,
  TinyCloudIcon,
} from '../common/GameIcon';

const BASE_COORDS = {
  'coding-desk': { bottom: '18%', left: '78%', zIndex: 20 },
  'pink-coding-chair': { bottom: '14%', left: '78%', zIndex: 23 },
  'cozy-chair': { bottom: '19%', left: '28%', zIndex: 20 },
  'gamer-chair': { bottom: '15%', left: '72%', zIndex: 22 },
  'reading-chair': { bottom: '20%', left: '26%', zIndex: 20 },
  'cozy-sofa': { bottom: '19%', left: '25%', zIndex: 20 },
  'cozy-bean-bag': { bottom: '17%', left: '34%', zIndex: 21 },
  'small-bed': { bottom: '20%', left: '23%', zIndex: 18 },
  'wooden-bench': { bottom: '18%', left: '34%', zIndex: 19 },
  'legendary-coding-chair': { bottom: '16%', left: '73%', zIndex: 22 },

  'cute-rug': { bottom: '6%', left: '50%', zIndex: 10 },
  'rainbow-rug': { bottom: '6%', left: '50%', zIndex: 10 },
  'window-curtain': { bottom: '47%', left: '50%', zIndex: 14 },

  'small-bookshelf': { bottom: '21%', left: '12%', zIndex: 20 },
  laptop: { bottom: '35%', left: '76%', zIndex: 24 },
  'dual-monitor': { bottom: '35%', left: '77%', zIndex: 24 },
  'rgb-keyboard': { bottom: '32%', left: '78%', zIndex: 25 },
  'mini-robot': { bottom: '21%', left: '63%', zIndex: 26 },
  'coding-potion': { bottom: '35%', left: '85%', zIndex: 25 },
  'coffee-cup': { bottom: '35%', left: '84%', zIndex: 25 },

  'tiny-plant': { bottom: '35%', left: '69%', zIndex: 24 },
  'cute-plant': { bottom: '62%', left: '74%', zIndex: 15 },
  'flower-pot': { bottom: '17%', left: '92%', zIndex: 24 },
  'cactus-pot': { bottom: '35%', left: '66%', zIndex: 24 },
  'star-lamp': { bottom: '19%', left: '25%', zIndex: 22 },
  'moon-lamp': { bottom: '23%', left: '87%', zIndex: 22 },
  'golden-coding-lamp': { bottom: '20%', left: '25%', zIndex: 22 },
  'sakura-bonsai': { bottom: '35%', left: '85%', zIndex: 24 },
  'coding-poster': { bottom: '53%', left: '28%', zIndex: 12 },

  'bunny-plush': { bottom: '17%', left: '39%', zIndex: 26 },
  'teddy-plush': { bottom: '17%', left: '30%', zIndex: 26 },
  'cat-plush': { bottom: '17%', left: '64%', zIndex: 26 },
  'fox-plush': { bottom: '17%', left: '61%', zIndex: 26 },
  'magic-star': { bottom: '78%', left: '79%', zIndex: 15 },
  'pastel-balloon': { bottom: '52%', left: '21%', zIndex: 15 },
  'crystal-jar': { bottom: '35%', left: '67%', zIndex: 25 },
};

const SLOT_X = {
  left: '24%',
  center: '50%',
  right: '78%',
};

function computeItemPositionStyle(item, customSlot) {
  const base = BASE_COORDS[item.id] || { bottom: '22%', left: '50%', zIndex: 22 };
  const effectiveSlot = customSlot && customSlot !== item.defaultSlot ? customSlot : null;
  const left =
    item.kind === 'rug' || item.id === 'window-curtain'
      ? '50%'
      : effectiveSlot
        ? SLOT_X[effectiveSlot]
        : base.left;
  return {
    bottom: base.bottom,
    left,
    transform: 'translateX(-50%)',
    zIndex: base.zIndex,
  };
}

export default function RoomScene({
  itemsCatalog,
  placedItems,
  previewItems = [],
  wallpaperItem,
  windowItem,
  itemPositions = {},
  equippedItems = {},
  lampLit = true,
  justPlacedId = null,
  isPipReacting = false,
  pipReactionKey = 0,
  interactionMessage,
  onInteractCharacter,
  onInteractItem,
}) {
  const { activeBuddyId, activeBuddy } = useTheme();
  const previewSet = new Set(previewItems);
  const placedSet = new Set(placedItems);

  const visibleItems = itemsCatalog.filter(
    (item) =>
      item.kind !== 'wallpaper' &&
      item.kind !== 'window' &&
      (placedSet.has(item.id) || previewSet.has(item.id))
  );

  const wallBg = wallpaperItem?.wallColor || '#FDF0F7';
  const stripeColor = wallpaperItem?.stripeColor || '#F6DCF0';
  const trimColor = wallpaperItem?.trimColor || '#FFF9F3';
  const floorBg = wallpaperItem?.floorColor || '#F7E3CA';
  const isDarkWall =
    wallpaperItem?.id === 'night-coding-wallpaper' ||
    wallpaperItem?.id === 'galaxy-wallpaper';

  const windowSky = windowItem?.skyBg || '#DDF2FF';
  const windowFrame = windowItem?.frameBorder || '#DFCEFA';

  return (
    <div className="relative overflow-hidden rounded-[2rem] border-2 border-[#DFD1F5] bg-[#FFF4FA] shadow-[0_16px_36px_-10px_rgba(78,56,118,0.18)]">
      {/* 2D Cozy Fantasy Wonder Bedroom */}
      <div
        data-theme-isolated="true"
        className="relative h-[330px] w-full overflow-hidden sm:h-[400px] lg:h-[445px]"
      >
        {/* Wallpaper + Baseboard + Warm Cream Wooden Floor */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-0">
          <div className="h-[68%] w-full transition-colors duration-300" style={{ backgroundColor: wallBg }} />
          <div
            className="absolute inset-x-0 top-0 h-[68%] opacity-35"
            style={{
              backgroundImage: `repeating-linear-gradient(90deg, transparent, transparent 44px, ${stripeColor} 44px, ${stripeColor} 46px)`,
            }}
          />
          {isDarkWall && (
            <>
              <StarSparkleIcon className="animate-puff-twinkle absolute top-10 left-[14%] h-4 w-4 opacity-80" />
              <StarSparkleIcon
                className="animate-puff-twinkle absolute top-14 right-[16%] h-4 w-4 opacity-80"
                fill="#CFEFFF"
                stroke="#8BD0FA"
              />
            </>
          )}
          <div
            className="h-3 w-full border-y-2 border-[#E3C8E8] transition-colors duration-300"
            style={{ backgroundColor: trimColor }}
          />
          <div className="h-[32%] w-full transition-colors duration-300" style={{ backgroundColor: floorBg }} />
          <div
            className="absolute inset-x-0 bottom-0 h-[30%] opacity-35"
            style={{
              backgroundImage:
                'repeating-linear-gradient(0deg, transparent, transparent 22px, rgba(168,125,90,0.4) 22px, rgba(168,125,90,0.4) 24px)',
            }}
          />
        </div>

        {/* Cute Wall Shelf Accent on Right */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-[35%] right-[12%] z-10 hidden h-3 w-28 rounded-full border-2 border-[#45315D]/70 bg-[#EBC299] shadow-xs sm:block"
        >
          <div className="absolute -top-6 right-4 flex items-end gap-1">
            <span className="inline-block h-6 w-2.5 rounded-t-sm border border-[#45315D] bg-[#B59DF0]" />
            <span className="inline-block h-5 w-2.5 rounded-t-sm border border-[#45315D] bg-[#FF98C3]" />
            <span className="inline-block h-6 w-2.5 rounded-t-sm border border-[#45315D] bg-[#FFE68A]" />
          </div>
        </div>

        {/* Arched Window with Slowly Moving Clouds & Blossom Scenery */}
        <div
          aria-hidden="true"
          style={{ backgroundColor: windowSky, borderColor: windowFrame }}
          className="pointer-events-none absolute top-[10%] left-1/2 z-10 h-[39%] w-[34%] min-w-[140px] max-w-[230px] -translate-x-1/2 overflow-hidden rounded-t-full rounded-b-2xl border-4 shadow-inner transition-colors duration-300"
        >
          {windowItem?.id === 'starry-skylight' ? (
            <>
              <StarSparkleIcon className="animate-puff-twinkle absolute top-5 left-4 h-4 w-4" />
              <StarSparkleIcon
                className="animate-puff-twinkle absolute top-11 right-5 h-3.5 w-3.5"
                fill="#CFEFFF"
                stroke="#9AD9FF"
              />
            </>
          ) : (
            <>
              <TinyCloudIcon className="animate-puff-cloud absolute top-5 left-3 w-14 opacity-95" />
              <TinyCloudIcon
                className="animate-puff-cloud absolute top-11 right-2 w-12 opacity-90"
                style={{ animationDelay: '1.8s' }}
              />
              {/* Soft cherry blossom hill silhouette */}
              <svg viewBox="0 0 180 60" className="absolute inset-x-0 bottom-0 h-12 w-full opacity-90">
                <path d="M0 45 Q45 25 90 42 T180 38 L180 60 L0 60 Z" fill="#C9EFA4" />
                <circle cx="142" cy="24" r="18" fill="#FBCFE8" />
                <circle cx="158" cy="30" r="14" fill="#F9A8D4" />
              </svg>
              <BlossomFlowerIcon className="absolute right-4 bottom-2 h-4 w-4 opacity-85" />
            </>
          )}
          <div className="absolute inset-y-0 left-1/2 w-1 -translate-x-1/2 bg-white/80" />
          <div className="absolute inset-x-0 top-[56%] h-1 bg-white/80" />
        </div>

        {/* Placed & Previewed Room Decorations */}
        {visibleItems.map((item) => {
          const isPreview = !placedSet.has(item.id) && previewSet.has(item.id);
          return (
            <RoomItem
              key={item.id}
              item={item}
              positionStyle={computeItemPositionStyle(item, itemPositions[item.id])}
              isPreview={isPreview}
              justPlaced={justPlacedId === item.id}
              lampLit={lampLit}
              onInteract={onInteractItem}
            />
          );
        })}

        {/* Centered Customized Active Buddy standing on the Room Floor */}
        <div className="absolute bottom-[10%] left-1/2 z-30 -translate-x-1/2">
          <button
            type="button"
            onClick={onInteractCharacter}
            aria-label={`Interact with ${activeBuddy.name}`}
            className="group relative flex cursor-pointer flex-col items-center focus:outline-none"
          >
            {isPipReacting && (
              <div
                key={`room-react-${pipReactionKey}`}
                aria-hidden="true"
                className="pointer-events-none absolute -top-4 inset-x-0 z-30 flex justify-center gap-6"
              >
                <span className="animate-puff-sparkle-pop text-base">✨</span>
                <span className="animate-puff-sparkle-pop text-base">💗</span>
                <span className="animate-puff-sparkle-pop text-sm">⭐</span>
              </div>
            )}
            <div
              key={isPipReacting ? `hop-${pipReactionKey}` : 'idle-room-buddy'}
              className={isPipReacting ? 'animate-puff-pip-hop' : 'animate-puff-float-slow'}
            >
              <BuddyCharacter
                buddyId={activeBuddyId}
                mood={isPipReacting ? 'excited' : 'happy'}
                equippedItems={equippedItems}
                className="h-auto w-[124px] drop-shadow-[0_6px_12px_rgba(69,49,93,0.18)] sm:w-[148px] lg:w-[162px]"
              />
            </div>
          </button>
        </div>

        {/* Helper / Interaction Bubble top-left */}
        <div className="pointer-events-none absolute top-3.5 left-3.5 z-40 sm:top-5 sm:left-5">
          <RoomInteraction message={interactionMessage} />
        </div>
      </div>
    </div>
  );
}
