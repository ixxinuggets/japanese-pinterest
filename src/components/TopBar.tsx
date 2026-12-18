import React from 'react';
import { SakuraBlossomIcon } from './JapaneseMotifs';

export type ActiveView = 'explore' | 'boards' | 'timeline';

interface TopBarProps {
  activeView: ActiveView;
  onSelectView: (view: ActiveView) => void;
  onOpenCreateBoard: () => void;
  onSelectCollectionCategory: () => void;
}

export const TopBar: React.FC<TopBarProps> = ({
  activeView,
  onSelectView,
  onOpenCreateBoard,
  onSelectCollectionCategory,
}) => {
  return (
    <header className="sticky top-0 z-30 bg-[#FAF5F0]/95 backdrop-blur-md border-b border-[#E4D5CB]">
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single text element Brand wordmark */}
        <button
          type="button"
          onClick={() => onSelectView('explore')}
          className="flex items-center gap-2.5 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B8506B] rounded-md whitespace-nowrap shrink-0 cursor-pointer"
        >
          <SakuraBlossomIcon className="w-5 h-5 shrink-0" />
          <span className="font-editorial text-2xl font-semibold tracking-tight text-[#36241C] whitespace-nowrap shrink-0">
            Sakura Archive
          </span>
        </button>

        {/* Zone 2: 4 concise single-line nav links */}
        <nav
          aria-label="Navegación principal"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-[#6B4C3E]"
        >
          <button
            type="button"
            onClick={() => onSelectView('explore')}
            className={`py-1 border-b-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              activeView === 'explore'
                ? 'border-[#B8506B] text-[#36241C]'
                : 'border-transparent hover:text-[#36241C] hover:border-[#D9C7BA]'
            }`}
          >
            Explorar
          </button>
          <button
            type="button"
            onClick={() => onSelectView('boards')}
            className={`py-1 border-b-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              activeView === 'boards'
                ? 'border-[#B8506B] text-[#36241C]'
                : 'border-transparent hover:text-[#36241C] hover:border-[#D9C7BA]'
            }`}
          >
            Mis Tableros
          </button>
          <button
            type="button"
            onClick={() => onSelectView('timeline')}
            className={`py-1 border-b-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              activeView === 'timeline'
                ? 'border-[#B8506B] text-[#36241C]'
                : 'border-transparent hover:text-[#36241C] hover:border-[#D9C7BA]'
            }`}
          >
            Línea Temporal
          </button>
          <button
            type="button"
            onClick={onSelectCollectionCategory}
            className="py-1 border-b-2 border-transparent hover:text-[#36241C] hover:border-[#D9C7BA] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            Colecciones
          </button>
        </nav>

        {/* Zone 3: 1 primary action */}
        <div className="flex items-center shrink-0">
          <button
            type="button"
            onClick={onOpenCreateBoard}
            className="px-4 py-2 text-sm font-medium text-white bg-[#B8506B] hover:bg-[#9C3F57] rounded-lg transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B8506B] focus-visible:ring-offset-2 focus-visible:ring-offset-[#FAF5F0] cursor-pointer"
          >
            Crear tablero
          </button>
        </div>
      </div>
    </header>
  );
};
