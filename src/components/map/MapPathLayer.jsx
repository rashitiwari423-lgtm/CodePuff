import React from 'react';

/**
 * Glowing curved adventure trail connecting:
 * Logic Garden (1) -> Loop Lake (2) -> Function Forest (3) -> Algorithm Castle (4) -> Bug Boss Arena (5).
 */
export default function MapPathLayer() {
  const fullPath =
    'M 165 188 Q 320 132 480 154 Q 645 162 800 195 C 835 305, 580 288, 365 415 Q 540 455 710 422';

  const waypoints = [
    { x: 318, y: 152 },
    { x: 642, y: 168 },
    { x: 605, y: 318 },
    { x: 540, y: 438 },
  ];

  return (
    <svg
      viewBox="0 0 1000 600"
      preserveAspectRatio="none"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="pointer-events-none absolute inset-0 z-10 h-full w-full"
      aria-hidden="true"
    >
      {/* Soft warm outer aura */}
      <path
        d={fullPath}
        stroke="#FFE89E"
        strokeWidth="20"
        strokeLinecap="round"
        opacity="0.45"
        className="animate-puff-glow"
      />
      {/* Main cream-gold trail */}
      <path
        d={fullPath}
        stroke="#FFF8E2"
        strokeWidth="10"
        strokeLinecap="round"
      />
      {/* Playful dashed center guide */}
      <path
        d={fullPath}
        stroke="#E9B8F5"
        strokeWidth="3.5"
        strokeLinecap="round"
        strokeDasharray="10 12"
      />

      {/* Glowing Waypoint Orbs along path */}
      {waypoints.map((pt, idx) => (
        <g key={idx}>
          <circle cx={pt.x} cy={pt.y} r="13" fill="#FFE89E" opacity="0.5" />
          <circle
            cx={pt.x}
            cy={pt.y}
            r="6.5"
            fill="#FFFDF5"
            stroke="#EC9AC0"
            strokeWidth="2.5"
          />
        </g>
      ))}
    </svg>
  );
}
