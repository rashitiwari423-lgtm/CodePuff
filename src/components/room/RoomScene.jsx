import React from 'react';
import RoomItem from './RoomItem';
import Character from './Character';
import RoomInteraction from './RoomInteraction';
import {
  BlossomFlowerIcon,
  StarSparkleIcon,
  TinyCloudIcon,
} from '../common/GameIcon';

const BASE_COORDS = {
  'coding-desk': { bottom: '20%', left: '72%', zIndex: 20 },
  'pink-coding-chair': { bottom: '20%', left: '66%', zIndex: 15 },
  'cozy-chair': { bottom: '20%', left: '24%', zIndex: 20 },
  'gamer-chair': { bottom: '20%', left: '66%', zIndex: 16 },
  'reading-chair': { bottom: '21%', left: '26%', zIndex: 20 },
  'cozy-sofa': { bottom: '20%', left: '22%', zIndex: 20 },
  'cozy-bean-bag': { bottom: '17%', left: '20%', zIndex: 21 },
  'small-bed': { bottom: '21%', left: '21%', zIndex: 18 },
  'wooden-bench': { bottom: '18%', left: '34%', zIndex: 19 },
  'legendary-coding-chair': { bottom: '20%', left: '67%', zIndex: 16 },

  'cute-rug': { bottom: '7%', left: '50%', zIndex: 10 },
  'rainbow-rug': { bottom: '7%', left: '50%', zIndex: 10 },

  'small-bookshelf': { bottom: '23%', left: '13%', zIndex: 20 },
  laptop: { bottom: '36%', left: '72%', zIndex: 30 },
  'dual-monitor': { bottom: '36%', left: '71%', zIndex: 30 },
  'rgb-keyboard': { bottom: '33%', left: '73%', zIndex: 31 },
  'mini-robot': { bottom: '23%', left: '61%', zIndex: 26 },
  'coding-potion': { bottom: '36%', left: '83%', zIndex: 31 },
  'coffee-cup': { bottom: '36%', left: '82%', zIndex: 31 },

  'tiny-plant': { bottom: '35%', left: '66%', zIndex: 30 },
  'cute-plant': { bottom: '23%', left: '36%', zIndex: 24 },
  'flower-pot': { bottom: '23%', left: '34%', zIndex: 24 },
  'cactus-pot': { bottom: '36%', left: '61%', zIndex: 30 },
  'star-lamp': { bottom: '23%', left: '90%', zIndex: 22 },
  'moon-lamp': { bottom: '25%', left: '88%', zIndex: 22 },
  'golden-coding-lamp': { bottom: '23%', left: '89%', zIndex: 22 },
  'sakura-bonsai': { bottom: '36%', left: '84%', zIndex: 30 },
  'coding-poster': { bottom: '56%', left: '25%', zIndex: 12 },

  'bunny-plush': { bottom: '18%', left: '37%', zIndex: 26 },
  'teddy-plush': { bottom: '18%', left: '32%', zIndex: 26 },
  'cat-plush': { bottom: '18%', left: '62%', zIndex: 26 },
  'fox-plush': { bottom: '18%', left: '59%', zIndex: 26 },
  'magic-star': { bottom: '58%', left: '72%', zIndex: 15 },
  'pastel-balloon': { bottom: '52%', left: '22%', zIndex: 15 },
  'crystal-jar': { bottom: '36%', left: '60%', zIndex: 31 },
};

const SLOT_X = {
  left: '22%',
  center: '50%',
  right: '78%',
};

function computeItemPositionStyle(item, customSlot) {
  const base = BASE_COORDS[item.id] || { bottom: '22%', left: '50%', zIndex: 22 };
  const effectiveSlot = customSlot && customSlot !== item.defaultSlot ? customSlot : null;
  const left = item.kind === 'rug' ? '50%' : effectiveSlot ? SLOT_X[effectiveSlot] : base.left;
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
  characterId,
  interactionMessage,
  onInteractCharacter,
  onInteractItem,
}) {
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
    <div className="relative flex-1 overflow-hidden rounded-3xl border border-[#DFD1F5] bg-[#FFF4FA] shadow-[0_14px_34px_-10px_rgba(78,56,118,0.18)]">
      {/* 2D Cozy Fantasy Coding Room */}
      <div className="relative h-[340px] w-full overflow-hidden sm:h-[400px] xl:h-[455px]">
        {/* Wallpaper + Baseboard + Warm Wood Floor */}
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
              <StarSparkleIcon className="animate-puff-twinkle absolute top-14 right-[16%] h-4 w-4 opacity-80" fill="#CFEFFF" stroke="#8BD0FA" />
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

        {/* Dynamic Fantasy Window */}
        <div
          aria-hidden="true"
          style={{ backgroundColor: windowSky, borderColor: windowFrame }}
          className="pointer-events-none absolute top-[10%] left-1/2 z-10 h-[39%] w-[27%] min-w-[136px] max-w-[215px] -translate-x-1/2 overflow-hidden rounded-t-full rounded-b-2xl border-4 shadow-inner transition-colors duration-300"
        >
          {windowItem?.id === 'starry-skylight' ? (
            <>
              <StarSparkleIcon className="animate-puff-twinkle absolute top-5 left-4 h-4 w-4" />
              <StarSparkleIcon className="animate-puff-twinkle absolute top-11 right-5 h-3.5 w-3.5" fill="#CFEFFF" stroke="#9AD9FF" />
            </>
          ) : (
            <>
              <TinyCloudIcon className="animate-puff-cloud absolute top-5 left-3 w-14 opacity-95" />
              <TinyCloudIcon className="animate-puff-cloud absolute top-11 right-2 w-12 opacity-90" />
              <BlossomFlowerIcon className="absolute right-4 bottom-2 h-5 w-5 opacity-80" />
            </>
          )}
          <div className="absolute inset-y-0 left-1/2 w-1 -translate-x-1/2 bg-white/75" />
          <div className="absolute inset-x-0 top-[56%] h-1 bg-white/75" />
        </div>

        {/* Equipped & Previewed Room Decorations */}
        {visibleItems.map((item) => {
          const isPreview = !placedSet.has(item.id) && previewSet.has(item.id);
          return (
            <RoomItem
              key={item.id}
              item={item}
              positionStyle={computeItemPositionStyle(item, itemPositions[item.id])}
              isPreview={isPreview}
              onInteract={onInteractItem}
            />
          );
        })}

        {/* Centered Grounded Companion Standing on the Floor/Rug */}
        <div className="absolute bottom-[11%] left-1/2 z-30 -translate-x-1/2">
          <Character characterId={characterId} onClick={onInteractCharacter} />
        </div>

        {/* Interaction Reaction Bubble */}
        <div className="pointer-events-none absolute top-4 left-4 z-40 sm:top-5 sm:left-6">
          <RoomInteraction message={interactionMessage} />
        </div>
      </div>
    </div>
  );
}
