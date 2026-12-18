import React, { useEffect, useState } from 'react';
import {
  X,
  Bookmark,
  Check,
  ExternalLink,
  ZoomIn,
  ZoomOut,
  ChevronLeft,
  ChevronRight,
  Globe,
  Plus,
} from 'lucide-react';
import { JapanesePin, UserBoard } from '../types';
import { ArchivalArtworkPlate } from './ArchivalArtworkPlate';
import { SakuraBlossomIcon, ToriiDivider } from './JapaneseMotifs';

interface PinDetailModalProps {
  pin: JapanesePin | null;
  boards: UserBoard[];
  onClose: () => void;
  onTogglePinInBoard: (boardId: string, pinId: string) => void;
  onCreateBoardFromModal: (pinId: string) => void;
  onNavigatePin: (direction: 'prev' | 'next') => void;
}

export const PinDetailModal: React.FC<PinDetailModalProps> = ({
  pin,
  boards,
  onClose,
  onTogglePinInBoard,
  onCreateBoardFromModal,
  onNavigatePin,
}) => {
  const [zoomed, setZoomed] = useState(false);
  const [imageError, setImageError] = useState(false);
  const [showBoardMenu, setShowBoardMenu] = useState(false);

  useEffect(() => {
    setZoomed(false);
    setImageError(false);
    setShowBoardMenu(false);
  }, [pin?.id]);

  useEffect(() => {
    if (!pin) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft') onNavigatePin('prev');
      if (e.key === 'ArrowRight') onNavigatePin('next');
    };
    window.addEventListener('keydown', handleKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', handleKey);
      document.body.style.overflow = '';
    };
  }, [pin, onClose, onNavigatePin]);

  if (!pin) return null;

  const boardsContainingPin = boards.filter((b) => b.pinIds.includes(pin.id));
  const isSavedAnywhere = boardsContainingPin.length > 0;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-[#2A1B15]/70 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="pin-detail-title"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-6xl max-h-[92vh] bg-[#FAF5F0] border border-[#DFCFC4] rounded-2xl overflow-hidden flex flex-col lg:flex-row"
      >
        {/* Top-right Close & Navigation controls */}
        <div className="absolute top-3.5 right-3.5 z-30 flex items-center gap-2">
          <button
            type="button"
            onClick={() => onNavigatePin('prev')}
            aria-label="Obra anterior"
            className="w-10 h-10 rounded-full bg-[#FAF5F0]/90 border border-[#DFCFC4] text-[#5C4033] hover:text-[#36241C] hover:bg-[#F3EAE2] flex items-center justify-center transition-colors cursor-pointer"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <button
            type="button"
            onClick={() => onNavigatePin('next')}
            aria-label="Siguiente obra"
            className="w-10 h-10 rounded-full bg-[#FAF5F0]/90 border border-[#DFCFC4] text-[#5C4033] hover:text-[#36241C] hover:bg-[#F3EAE2] flex items-center justify-center transition-colors cursor-pointer"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
          <button
            type="button"
            onClick={onClose}
            aria-label="Cerrar ficha histórica"
            className="w-10 h-10 rounded-full bg-[#FAF5F0]/95 border border-[#DFCFC4] text-[#36241C] hover:bg-[#F9E6EA] hover:border-[#B8506B] flex items-center justify-center transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Left Column: Visual Media Showcase */}
        <div className="lg:w-[48%] bg-[#F2E8DF] border-b lg:border-b-0 lg:border-r border-[#E4D5CB] p-5 sm:p-8 flex flex-col justify-between max-h-[45vh] lg:max-h-[92vh]">
          <div className="relative flex-1 flex items-center justify-center overflow-hidden rounded-xl bg-[#FAF5F0] border border-[#E4D5CB]">
            {pin.imageUrl && !imageError ? (
              <img
                src={pin.imageUrl}
                alt={`${pin.title} (${pin.year})`}
                referrerPolicy="no-referrer"
                onError={() => setImageError(true)}
                className={`max-h-full w-full object-contain transition-transform duration-300 ease-out ${
                  zoomed ? 'scale-125 cursor-zoom-out' : 'scale-100 cursor-zoom-in'
                }`}
                onClick={() => setZoomed((z) => !z)}
              />
            ) : (
              <div
                onClick={() => setZoomed((z) => !z)}
                className={`w-full h-full min-h-[280px] transition-transform duration-300 ease-out ${
                  zoomed ? 'scale-110 cursor-zoom-out' : 'scale-100 cursor-zoom-in'
                }`}
              >
                <ArchivalArtworkPlate
                  variant={pin.svgVariant}
                  japaneseTitle={pin.japaneseTitle}
                  year={pin.year}
                  accessionNumber={pin.accessionNumber}
                />
              </div>
            )}

            <button
              type="button"
              onClick={() => setZoomed((z) => !z)}
              aria-label={zoomed ? 'Reducir vista' : 'Ampliar imagen'}
              className="absolute bottom-3 right-3 px-3 py-1.5 rounded-lg bg-[#FAF5F0]/90 border border-[#DFCFC4] text-xs font-medium text-[#5C4033] hover:text-[#36241C] inline-flex items-center gap-1.5 cursor-pointer"
            >
              {zoomed ? (
                <>
                  <ZoomOut className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Vista normal</span>
                </>
              ) : (
                <>
                  <ZoomIn className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Ampliar</span>
                </>
              )}
            </button>
          </div>

          {/* Museum Figure Caption */}
          <p className="mt-3 text-xs text-[#7C6256] font-editorial italic flex items-center justify-between gap-4">
            <span>
              Fig. {pin.accessionNumber} — {pin.location}
            </span>
            <span className="font-mono-tabular not-italic">{pin.year}</span>
          </p>
        </div>

        {/* Right Column: Historical Context, Ficha Técnica & External Webs */}
        <div className="lg:w-[52%] overflow-y-auto p-6 sm:p-8 lg:pr-10 space-y-6">
          {/* Save to Board Bar */}
          <div className="flex flex-wrap items-center justify-between gap-3 pr-28 lg:pr-32">
            <div className="flex items-center gap-2 text-xs text-[#7C6256]">
              <SakuraBlossomIcon className="w-4 h-4 shrink-0" />
              <span>{pin.category}</span>
              <span aria-hidden="true">·</span>
              <span>{pin.era}</span>
            </div>

            <div className="relative">
              <button
                type="button"
                onClick={() => setShowBoardMenu((s) => !s)}
                className={`px-4 py-2 rounded-lg text-xs font-medium inline-flex items-center gap-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  isSavedAnywhere
                    ? 'bg-[#5C4033] text-[#FAF5F0] hover:bg-[#493227]'
                    : 'bg-[#B8506B] text-white hover:bg-[#9C3F57]'
                }`}
              >
                {isSavedAnywhere ? (
                  <>
                    <Check className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>
                      Guardado en {boardsContainingPin.length}{' '}
                      {boardsContainingPin.length === 1 ? 'tablero' : 'tableros'}
                    </span>
                  </>
                ) : (
                  <>
                    <Bookmark className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Guardar en tablero</span>
                  </>
                )}
              </button>

              {showBoardMenu && (
                <div className="absolute right-0 mt-2 w-64 rounded-xl bg-[#FAF5F0] border border-[#D9C7BA] shadow-lg p-2 z-40">
                  <p className="px-2.5 py-1.5 text-xs font-medium text-[#7C6256]">
                    Elegir tablero
                  </p>
                  <div className="max-h-48 overflow-y-auto divide-y divide-[#EFE3D8]">
                    {boards.map((board) => {
                      const inBoard = board.pinIds.includes(pin.id);
                      return (
                        <button
                          key={board.id}
                          type="button"
                          onClick={() => onTogglePinInBoard(board.id, pin.id)}
                          className="w-full px-2.5 py-2 text-left text-sm flex items-center justify-between gap-2 hover:bg-[#F3EAE2] rounded-lg transition-colors cursor-pointer"
                        >
                          <span className="truncate text-[#36241C] font-medium">
                            {board.name}
                          </span>
                          <span
                            className={`text-xs shrink-0 ${
                              inBoard ? 'text-[#B8506B] font-semibold' : 'text-[#7C6256]'
                            }`}
                          >
                            {inBoard ? 'Guardado' : 'Añadir'}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setShowBoardMenu(false);
                      onCreateBoardFromModal(pin.id);
                    }}
                    className="mt-1.5 w-full px-2.5 py-2 text-xs font-medium text-[#B8506B] hover:bg-[#F9E6EA] rounded-lg flex items-center gap-1.5 transition-colors cursor-pointer"
                  >
                    <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Crear nuevo tablero</span>
                  </button>
                </div>
              )}
            </div>
          </div>

          {/* Titles */}
          <div>
            <p className="text-sm text-[#B8506B] font-medium tracking-wide">
              {pin.japaneseTitle} <span className="text-[#8B6E60] font-normal">· {pin.romaji}</span>
            </p>
            <h2
              id="pin-detail-title"
              className="mt-1 font-editorial text-3xl sm:text-4xl font-semibold text-[#36241C] leading-tight text-balance"
            >
              {pin.title}
            </h2>
            <p className="mt-2 text-sm text-[#6B4C3E]">
              {pin.authorOrMaker} · {pin.mediumOrType}
            </p>
          </div>

          <ToriiDivider />

          {/* Historical Context Essay */}
          <section aria-labelledby="history-heading" className="space-y-3.5">
            <h3
              id="history-heading"
              className="font-editorial text-xl font-semibold text-[#36241C]"
            >
              Hechos Reales y Contexto
            </h3>
            <div className="space-y-3 text-[15px] leading-relaxed text-[#463128] max-w-prose">
              {pin.historicalContext.map((paragraph, idx) => (
                <p
                  key={idx}
                  className={
                    idx === 0
                      ? 'first-letter:font-editorial first-letter:text-4xl first-letter:font-semibold first-letter:float-left first-letter:mr-2.5 first-letter:leading-none first-letter:text-[#B8506B]'
                      : ''
                  }
                >
                  {paragraph}
                </p>
              ))}
            </div>
            <div className="pt-2 border-t border-b border-[#E4D5CB] py-3">
              <p className="font-editorial italic text-base text-[#5C4033]">
                “{pin.curatorialNote}”
              </p>
            </div>
          </section>

          {/* Archival Technical Metadata Definition List */}
          <section aria-labelledby="specs-heading">
            <h3
              id="specs-heading"
              className="font-editorial text-xl font-semibold text-[#36241C] mb-3"
            >
              Ficha Histórica
            </h3>
            <dl className="divide-y divide-[#E4D5CB] border-t border-b border-[#E4D5CB]">
              {pin.archivalDetails.map((item) => (
                <div
                  key={item.label}
                  className="py-2.5 grid grid-cols-1 sm:grid-cols-3 gap-1 sm:gap-4 text-sm"
                >
                  <dt className="font-medium text-[#7C6256]">{item.label}</dt>
                  <dd className="sm:col-span-2 text-[#36241C]">{item.value}</dd>
                </div>
              ))}
            </dl>
          </section>

          {/* Curated External Websites Section */}
          <section aria-labelledby="external-links-heading" className="pt-1">
            <div className="flex items-center justify-between gap-4 mb-3">
              <h3
                id="external-links-heading"
                className="font-editorial text-xl font-semibold text-[#36241C]"
              >
                Más información en otras webs
              </h3>
              <span className="text-xs text-[#7C6256]">Fuentes recomendadas</span>
            </div>

            <div className="space-y-2.5">
              {pin.externalResources.map((resource) => (
                <a
                  key={resource.url}
                  href={resource.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group block p-3.5 rounded-xl bg-[#F3EAE2]/70 hover:bg-[#F9E6EA]/75 border border-[#E4D5CB] hover:border-[#D9A2B0] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B8506B]"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0">
                      <div className="flex items-center gap-2 text-xs text-[#7C6256]">
                        <Globe className="w-3.5 h-3.5 text-[#B8506B] shrink-0" aria-hidden="true" />
                        <span className="font-medium text-[#5C4033]">{resource.source}</span>
                        <span aria-hidden="true">·</span>
                        <span>{resource.language}</span>
                      </div>
                      <p className="mt-1 text-sm font-semibold text-[#36241C] group-hover:text-[#B8506B] transition-colors">
                        {resource.title}
                      </p>
                      <p className="mt-0.5 text-xs text-[#6B4C3E] leading-relaxed">
                        {resource.description}
                      </p>
                    </div>
                    <ExternalLink
                      className="w-4 h-4 text-[#7C6256] group-hover:text-[#B8506B] shrink-0 mt-1 transition-colors"
                      aria-hidden="true"
                    />
                  </div>
                </a>
              ))}

              {/* Dynamic secondary web search options */}
              <div className="flex flex-wrap items-center gap-x-5 gap-y-2 pt-1">
                <a
                  href={`https://es.wikipedia.org/w/index.php?search=${encodeURIComponent(pin.title)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-[#B8506B] hover:text-[#9C3F57] transition-colors"
                >
                  <span>Buscar más en Wikipedia (ES)</span>
                  <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
                <a
                  href={`https://commons.wikimedia.org/w/index.php?search=${encodeURIComponent(pin.romaji)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-[#5C4033] hover:text-[#B8506B] transition-colors"
                >
                  <span>Explorar archivo fotográfico en Wikimedia</span>
                  <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
};
