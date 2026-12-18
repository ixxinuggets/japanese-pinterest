import React, { useState } from 'react';
import { Bookmark, Check, ArrowUpRight } from 'lucide-react';
import { JapanesePin } from '../types';
import { ArchivalArtworkPlate } from './ArchivalArtworkPlate';

interface MasonryPinCardProps {
  pin: JapanesePin;
  isSaved: boolean;
  onOpenDetail: (pin: JapanesePin) => void;
  onToggleQuickSave: (pinId: string, e: React.MouseEvent) => void;
}

const ASPECT_CLASSES: Record<JapanesePin['aspectRatio'], string> = {
  '3/4': 'aspect-[3/4]',
  '4/3': 'aspect-[4/3]',
  '4/5': 'aspect-[4/5]',
  '1/1': 'aspect-square',
  '16/10': 'aspect-[16/10]',
};

export const MasonryPinCard: React.FC<MasonryPinCardProps> = ({
  pin,
  isSaved,
  onOpenDetail,
  onToggleQuickSave,
}) => {
  const [imageError, setImageError] = useState(false);

  return (
    <article className="masonry-item group">
      <div
        onClick={() => onOpenDetail(pin)}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            onOpenDetail(pin);
          }
        }}
        role="button"
        tabIndex={0}
        aria-label={`Ver historia de ${pin.title}`}
        className="relative w-full overflow-hidden rounded-2xl bg-[#F3EAE2] border border-[#E4D5CB] transition-transform duration-200 ease-out hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B8506B] cursor-pointer"
      >
        <div className={`relative w-full ${ASPECT_CLASSES[pin.aspectRatio]} overflow-hidden`}>
          {pin.imageUrl && !imageError ? (
            <img
              src={pin.imageUrl}
              alt={`${pin.title} — ${pin.japaneseTitle}`}
              referrerPolicy="no-referrer"
              loading="lazy"
              onError={() => setImageError(true)}
              className="w-full h-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.03]"
            />
          ) : (
            <div className="w-full h-full transition-transform duration-300 ease-out group-hover:scale-[1.02]">
              <ArchivalArtworkPlate
                variant={pin.svgVariant}
                japaneseTitle={pin.japaneseTitle}
                year={pin.year}
                accessionNumber={pin.accessionNumber}
              />
            </div>
          )}

          {/* Subtle measured hover scrim */}
          <div className="absolute inset-0 bg-gradient-to-t from-[#241610]/75 via-[#241610]/15 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none" />

          {/* Quick Pinterest Save action on hover / when saved */}
          <div className="absolute top-3 right-3 z-10 flex items-center gap-2">
            <button
              type="button"
              onClick={(e) => onToggleQuickSave(pin.id, e)}
              aria-label={isSaved ? 'Quitar de guardados' : 'Guardar en tablero'}
              className={`px-3.5 py-2 rounded-lg text-xs font-medium inline-flex items-center gap-1.5 transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                isSaved
                  ? 'bg-[#5C4033] text-[#FAF5F0] opacity-100'
                  : 'bg-[#B8506B] text-white opacity-0 group-hover:opacity-100 focus:opacity-100 hover:bg-[#9C3F57]'
              }`}
            >
              {isSaved ? (
                <>
                  <Check className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Guardado</span>
                </>
              ) : (
                <>
                  <Bookmark className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Guardar</span>
                </>
              )}
            </button>
          </div>

          {/* Hover bottom prompt */}
          <div className="absolute inset-x-3 bottom-3 z-10 flex items-center justify-between text-white opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none">
            <span className="text-xs font-medium tracking-wide">
              Leer contexto histórico
            </span>
            <ArrowUpRight className="w-4 h-4 shrink-0" aria-hidden="true" />
          </div>
        </div>
      </div>

      {/* Unboxed editorial metadata below the visual frame */}
      <div className="pt-2.5 px-1">
        <div className="flex items-baseline justify-between gap-2">
          <h3
            onClick={() => onOpenDetail(pin)}
            className="font-editorial text-lg font-semibold leading-snug text-[#36241C] hover:text-[#B8506B] transition-colors cursor-pointer"
          >
            {pin.title}
          </h3>
        </div>
        <div className="mt-1 flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs text-[#7C6256]">
          <span>{pin.category}</span>
          <span aria-hidden="true">·</span>
          <span>{pin.era}</span>
          <span aria-hidden="true">·</span>
          <span className="font-mono-tabular">{pin.year}</span>
        </div>
      </div>
    </article>
  );
};
