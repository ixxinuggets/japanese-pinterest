import React from 'react';
import { SvgPlateVariant } from '../types';

interface ArchivalArtworkPlateProps {
  variant: SvgPlateVariant;
  japaneseTitle: string;
  year: string;
  accessionNumber: string;
}

/**
 * Custom museum-grade vector archival plates in warm washi browns and soft sakura pinks.
 * Used both for dedicated archival plate entries and as zero-broken-image fallbacks.
 */
export const ArchivalArtworkPlate: React.FC<ArchivalArtworkPlateProps> = ({
  variant,
  japaneseTitle,
  year,
  accessionNumber,
}) => {
  return (
    <div className="relative w-full h-full bg-[#F4EAE1] flex flex-col justify-between overflow-hidden select-none">
      {/* Subtle Washi Paper Border */}
      <div className="absolute inset-2.5 border border-[#D9C7BA] pointer-events-none z-10" />

      {/* Vertical Japanese Stamp Seal (Hanko) */}
      <div className="absolute top-5 right-5 z-10 flex flex-col items-end gap-1.5">
        <span className="font-mono-tabular text-[10px] tracking-wider text-[#7C6256]">
          {year}
        </span>
        <div
          className="px-1.5 py-2 border border-[#B8506B]/70 bg-[#FAF5F0]/80 text-[#B8506B] text-[10px] leading-tight font-medium tracking-widest"
          style={{ writingMode: 'vertical-rl' }}
        >
          {japaneseTitle.slice(0, 6)}
        </div>
      </div>

      {/* Main SVG Composition */}
      <div className="w-full h-full flex items-center justify-center p-4">
        {renderPlateSvg(variant)}
      </div>

      {/* Bottom Archival Plate Caption */}
      <div className="relative z-10 px-5 pb-4 pt-1 flex items-center justify-between text-[10px] font-mono-tabular text-[#7C6256]">
        <span>{accessionNumber}</span>
        <span>LÁMINA DE ARCHIVO</span>
      </div>
    </div>
  );
};

function renderPlateSvg(variant: SvgPlateVariant): React.ReactNode {
  switch (variant) {
    case 'itsukushima':
      return (
        <svg viewBox="0 0 320 400" className="w-full h-full" aria-hidden="true">
          <defs>
            <linearGradient id="skyItsu" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#F8DCE3" />
              <stop offset="60%" stopColor="#FAF2EC" />
              <stop offset="100%" stopColor="#DFCFC4" />
            </linearGradient>
          </defs>
          <rect width="320" height="400" fill="url(#skyItsu)" rx="4" />
          {/* Distant Misty Mountains */}
          <path
            d="M0 245 Q65 190 135 225 T270 205 L320 220 L320 265 L0 265 Z"
            fill="#C7B2A5"
            opacity="0.65"
          />
          <path
            d="M0 258 Q95 220 185 245 T320 235 L320 270 L0 270 Z"
            fill="#9E8274"
            opacity="0.45"
          />
          {/* Sun / Soft Sakura Halo */}
          <circle cx="220" cy="112" r="36" fill="#F2BFC9" opacity="0.7" />
          {/* Water Reflections */}
          <rect x="0" y="265" width="320" height="135" fill="#EADAD0" />
          {[282, 302, 326, 352].map((y, i) => (
            <path
              key={y}
              d={`M20 ${y} Q110 ${y - 4} 200 ${y} T300 ${y}`}
              stroke="#B99C8E"
              strokeWidth={1.2}
              fill="none"
              opacity={0.45 - i * 0.08}
            />
          ))}
          {/* Great Floating Torii */}
          <path
            d="M66 155 Q160 174 254 155 L248 145 Q160 162 72 145 Z"
            fill="#B8506B"
          />
          <rect x="92" y="182" width="136" height="9" fill="#A6465F" />
          {/* Main Pillars */}
          <rect x="112" y="160" width="14" height="122" fill="#B8506B" />
          <rect x="194" y="160" width="14" height="122" fill="#B8506B" />
          {/* Ryobu Support Pillars */}
          <rect x="96" y="185" width="8" height="95" fill="#8C3E52" />
          <rect x="134" y="185" width="8" height="95" fill="#8C3E52" />
          <rect x="178" y="185" width="8" height="95" fill="#8C3E52" />
          <rect x="216" y="185" width="8" height="95" fill="#8C3E52" />
          {/* Crossbeams */}
          <rect x="86" y="220" width="66" height="6" fill="#5C4033" />
          <rect x="168" y="220" width="66" height="6" fill="#5C4033" />
          {/* Reflection */}
          <rect x="112" y="286" width="14" height="65" fill="#B8506B" opacity="0.22" />
          <rect x="194" y="286" width="14" height="65" fill="#B8506B" opacity="0.22" />
          {/* Foreground Sakura Branch */}
          <path
            d="M0 78 Q55 96 104 82"
            stroke="#5C4033"
            strokeWidth="2.8"
            fill="none"
          />
          {[
            [36, 86],
            [62, 74],
            [88, 86],
            [18, 66],
          ].map(([cx, cy], idx) => (
            <circle key={idx} cx={cx} cy={cy} r="10" fill="#F2BAC7" opacity="0.9" />
          ))}
        </svg>
      );

    case 'kinkakuji':
      return (
        <svg viewBox="0 0 320 380" className="w-full h-full" aria-hidden="true">
          <rect width="320" height="380" fill="#F6ECE4" rx="4" />
          {/* Pine hills backdrop */}
          <path
            d="M0 190 Q80 120 175 155 T320 140 L320 250 L0 250 Z"
            fill="#CBB8AA"
            opacity="0.5"
          />
          {/* Pond Mirror */}
          <rect x="0" y="252" width="320" height="128" fill="#E3D2C6" />
          {/* Golden Pavilion 3 tiers */}
          {/* Top roof + Phoenix */}
          <circle cx="160" cy="82" r="4.5" fill="#C9963B" />
          <path d="M160 86 L160 98" stroke="#8C6226" strokeWidth="2" />
          <path d="M108 132 Q160 98 212 132 Z" fill="#5C4033" />
          <rect x="126" y="132" width="68" height="34" fill="#E2B75B" stroke="#8C6226" />
          {/* Middle tier */}
          <path d="M88 172 Q160 148 232 172 Z" fill="#5C4033" />
          <rect x="108" y="172" width="104" height="36" fill="#E8C26E" stroke="#8C6226" />
          {/* Bottom Heian white tier */}
          <path d="M74 214 Q160 194 246 214 Z" fill="#5C4033" />
          <rect x="98" y="214" width="124" height="38" fill="#FAF5F0" stroke="#7A5A4B" />
          {/* Pond reflection */}
          <rect
            x="106"
            y="262"
            width="108"
            height="68"
            fill="#D9B462"
            opacity="0.28"
          />
          {/* Sakura frame */}
          <circle cx="48" cy="110" r="22" fill="#F2C2CE" opacity="0.82" />
          <circle cx="72" cy="130" r="16" fill="#E9A8B7" opacity="0.8" />
          <path d="M0 102 Q44 114 82 126" stroke="#5C4033" strokeWidth="2.5" fill="none" />
        </svg>
      );

    case 'hanami_bento':
      return (
        <svg viewBox="0 0 320 320" className="w-full h-full" aria-hidden="true">
          <rect width="320" height="320" fill="#F8ECE8" rx="4" />
          {/* Red-pink Hanami cloth */}
          <rect x="34" y="42" width="252" height="236" rx="12" fill="#E9BEC8" opacity="0.55" />
          {/* Wooden Jubako Box */}
          <rect
            x="64"
            y="72"
            width="136"
            height="136"
            rx="10"
            fill="#4F352A"
            stroke="#36241C"
            strokeWidth="3"
          />
          {/* 4 Quadrants inside Bento */}
          <rect x="74" y="82" width="54" height="54" rx="4" fill="#FAF5F0" />
          <rect x="136" y="82" width="54" height="54" rx="4" fill="#F5E6DB" />
          <rect x="74" y="144" width="54" height="54" rx="4" fill="#F5E6DB" />
          <rect x="136" y="144" width="54" height="54" rx="4" fill="#FAF5F0" />
          {/* Onigiri */}
          <path d="M101 92 L84 124 L118 124 Z" fill="#FFFFFF" stroke="#D5C5B9" />
          <rect x="93" y="114" width="16" height="10" fill="#3A2820" />
          {/* Tamagoyaki & Sakura motif */}
          <rect x="145" y="96" width="36" height="14" rx="3" fill="#E9BE6B" />
          <rect x="145" y="114" width="36" height="14" rx="3" fill="#E0B057" />
          {/* Pink & brown delicacies */}
          <circle cx="94" cy="170" r="10" fill="#E69EB0" />
          <circle cx="110" cy="176" r="8" fill="#8EA876" />
          <circle cx="162" cy="170" r="13" fill="#D4748B" />
          {/* Sanshoku Dango Skewer */}
          <line x1="232" y1="90" x2="232" y2="234" stroke="#6B4C3E" strokeWidth="3.5" strokeLinecap="round" />
          <circle cx="232" cy="112" r="16" fill="#EEB6C4" stroke="#C7748A" />
          <circle cx="232" cy="144" r="16" fill="#FAF5F0" stroke="#D8C7BA" />
          <circle cx="232" cy="176" r="16" fill="#9BB082" stroke="#6D8256" />
          {/* Scattered Petals */}
          <ellipse cx="76" cy="238" rx="8" ry="4" transform="rotate(-24 76 238)" fill="#E399AC" />
          <ellipse cx="144" cy="248" rx="7" ry="3.5" transform="rotate(18 144 248)" fill="#E399AC" />
        </svg>
      );

    case 'suirokaku':
      return (
        <svg viewBox="0 0 360 270" className="w-full h-full" aria-hidden="true">
          <rect width="360" height="270" fill="#F4EAE1" rx="4" />
          {/* Maple & Sakura foliage */}
          <circle cx="52" cy="68" r="44" fill="#EBBCC8" opacity="0.7" />
          <circle cx="308" cy="58" r="48" fill="#C9A896" opacity="0.5" />
          {/* Brick Aqueduct Bridge */}
          <rect x="20" y="72" width="320" height="22" fill="#9E5649" />
          <rect x="20" y="94" width="320" height="14" fill="#B56A5B" />
          {/* Pillars & Roman Arches */}
          {[32, 104, 176, 248, 314].map((x) => (
            <rect key={x} x={x} y="108" width="22" height="132" fill="#8C483C" />
          ))}
          {[54, 126, 198, 270].map((x) => (
            <path
              key={x}
              d={`M${x} 145 A25 32 0 0 1 ${x + 50} 145 L${x + 50} 108 L${x} 108 Z`}
              fill="#9E5649"
            />
          ))}
          {/* Stone path under arches */}
          <path d="M0 240 L360 240 L360 270 L0 270 Z" fill="#D5C2B5" />
          <path d="M120 240 L195 240 L265 270 L55 270 Z" fill="#B59B8C" opacity="0.65" />
        </svg>
      );

    case 'samurai_portrait':
      return (
        <svg viewBox="0 0 320 400" className="w-full h-full" aria-hidden="true">
          <rect width="320" height="400" fill="#EBDED3" rx="4" />
          {/* Sepia vignette frame */}
          <rect x="28" y="28" width="264" height="344" fill="#E2D1C3" stroke="#9B7E6E" strokeWidth="1.5" />
          {/* Studio Backdrop Arch */}
          <ellipse cx="160" cy="186" rx="95" ry="125" fill="#D6C0B0" opacity="0.6" />
          {/* Samurai Silhouette */}
          {/* Topknot Mage */}
          <rect x="150" y="88" width="20" height="22" rx="6" fill="#3A2820" />
          {/* Head */}
          <ellipse cx="160" cy="134" rx="28" ry="34" fill="#C9A894" stroke="#5C4033" strokeWidth="1.5" />
          {/* Traditional Kimono & Haori Coat */}
          <path d="M92 340 L114 196 L160 174 L206 196 L228 340 Z" fill="#4B3429" />
          <path d="M134 180 L160 232 L186 180" fill="#FAF5F0" stroke="#5C4033" strokeWidth="1.5" />
          {/* Hakama lines */}
          <line x1="140" y1="260" x2="132" y2="340" stroke="#36241C" strokeWidth="2" />
          <line x1="180" y1="260" x2="188" y2="340" stroke="#36241C" strokeWidth="2" />
          {/* Daisho Katana & Wakizashi */}
          <line x1="94" y1="218" x2="218" y2="278" stroke="#2B1C16" strokeWidth="6" strokeLinecap="round" />
          <circle cx="122" cy="231" r="6" fill="#B88E4A" />
          <line x1="106" y1="242" x2="196" y2="282" stroke="#5C4033" strokeWidth="4" strokeLinecap="round" />
        </svg>
      );

    case 'rinpa_screen':
      return (
        <svg viewBox="0 0 400 250" className="w-full h-full" aria-hidden="true">
          <rect width="400" height="250" fill="#EAD095" rx="4" />
          {/* 6 Folding Screen Panels */}
          {[66, 133, 200, 267, 334].map((x) => (
            <line key={x} x1={x} y1="18" x2={x} y2="232" stroke="#9C7A3C" strokeWidth="1.5" opacity="0.65" />
          ))}
          <rect x="14" y="18" width="372" height="214" fill="none" stroke="#5C4033" strokeWidth="4" />
          {/* Sweeping Rinpa River Stream */}
          <path
            d="M16 196 Q110 156 195 190 T384 166 L384 230 L16 230 Z"
            fill="#C79F63"
            opacity="0.45"
          />
          {/* Stylized Sakura Tree Trunk */}
          <path
            d="M84 230 Q92 160 138 118 Q182 78 260 66"
            stroke="#5C4033"
            strokeWidth="12"
            strokeLinecap="round"
            fill="none"
          />
          <path
            d="M138 118 Q195 124 248 112"
            stroke="#5C4033"
            strokeWidth="6"
            strokeLinecap="round"
            fill="none"
          />
          {/* White & Sakura Blossoms */}
          {[
            [154, 92, 22, '#F7DCE3'],
            [198, 72, 26, '#FAF5F0'],
            [248, 66, 20, '#EFB9C7'],
            [282, 86, 18, '#FAF5F0'],
            [224, 114, 17, '#F3C5D1'],
            [116, 108, 16, '#FAF5F0'],
          ].map(([cx, cy, r, fill], idx) => (
            <circle
              key={idx}
              cx={cx as number}
              cy={cy as number}
              r={r as number}
              fill={fill as string}
              opacity="0.92"
            />
          ))}
        </svg>
      );

    case 'edo_soba':
      return (
        <svg viewBox="0 0 320 380" className="w-full h-full" aria-hidden="true">
          <rect width="320" height="380" fill="#3D2B24" rx="4" />
          {/* Warm Lantern Glow */}
          <circle cx="220" cy="96" r="68" fill="#F2B8C6" opacity="0.22" />
          {/* Chochin Paper Lantern */}
          <line x1="220" y1="20" x2="220" y2="52" stroke="#D9C7BA" strokeWidth="2" />
          <ellipse cx="220" cy="94" rx="30" ry="42" fill="#F9E6EA" stroke="#8C483C" strokeWidth="2" />
          <rect x="206" y="48" width="28" height="8" fill="#36241C" />
          <rect x="206" y="132" width="28" height="8" fill="#36241C" />
          <text
            x="220"
            y="102"
            textAnchor="middle"
            fill="#5C4033"
            fontSize="22"
            fontWeight="bold"
          >
            蕎麦
          </text>
          {/* Wooden Yatai Roof & Noren Curtain */}
          <path d="M24 176 L160 144 L296 176 Z" fill="#6B4C3E" />
          {[36, 98, 160, 222].map((x) => (
            <rect
              key={x}
              x={x}
              y="176"
              width="56"
              height="48"
              fill="#B8506B"
              stroke="#36241C"
              strokeWidth="1.5"
            />
          ))}
          {/* Counter & Soba Bowl */}
          <rect x="36" y="256" width="248" height="16" fill="#8C624D" />
          <path d="M116 256 A44 34 0 0 0 204 256 Z" fill="#FAF5F0" />
          {/* Chopsticks */}
          <line x1="176" y1="224" x2="228" y2="206" stroke="#E5C8A8" strokeWidth="3" strokeLinecap="round" />
          <line x1="176" y1="230" x2="232" y2="216" stroke="#E5C8A8" strokeWidth="3" strokeLinecap="round" />
          {/* Steam */}
          <path d="M144 236 Q138 220 148 206" stroke="#F7DCE3" strokeWidth="2" fill="none" opacity="0.7" />
          <path d="M164 232 Q170 216 160 202" stroke="#F7DCE3" strokeWidth="2" fill="none" opacity="0.7" />
        </svg>
      );

    case 'tokyo_station':
      return (
        <svg viewBox="0 0 400 250" className="w-full h-full" aria-hidden="true">
          <rect width="400" height="250" fill="#F6EAE5" rx="4" />
          {/* Soft Sakura Sky */}
          <circle cx="318" cy="64" r="32" fill="#F2C2CE" opacity="0.75" />
          {/* Central Wing & Octagonal Domes */}
          <path d="M54 104 L84 56 L114 104 Z" fill="#6E5A54" />
          <path d="M286 104 L316 56 L346 104 Z" fill="#6E5A54" />
          {/* Main Red Brick Facade */}
          <rect x="44" y="104" width="312" height="106" fill="#A65347" />
          {/* White Granite Tatsuno Stripes */}
          <rect x="44" y="128" width="312" height="6" fill="#F3EAE2" />
          <rect x="44" y="168" width="312" height="6" fill="#F3EAE2" />
          {/* Central Entrance Pediment */}
          <rect x="164" y="92" width="72" height="118" fill="#8C4238" />
          <path d="M158 92 L200 66 L242 92 Z" fill="#6E5A54" />
          {/* Arched Windows */}
          {[64, 96, 134, 248, 284, 316].map((x) => (
            <rect key={x} x={x} y="140" width="14" height="22" rx="7" fill="#FAF5F0" />
          ))}
          <rect x="184" y="146" width="32" height="64" rx="16" fill="#3A2820" />
          {/* Plaza */}
          <rect x="0" y="210" width="400" height="40" fill="#DECBC0" />
        </svg>
      );

    default:
      return (
        <svg viewBox="0 0 320 320" className="w-full h-full" aria-hidden="true">
          <rect width="320" height="320" fill="#F3E5E7" rx="4" />
          <circle cx="160" cy="145" r="56" fill="#E8B8C5" />
          <path d="M60 245 Q160 190 260 245" stroke="#5C4033" strokeWidth="3" fill="none" />
        </svg>
      );
  }
}
