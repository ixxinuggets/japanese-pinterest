import React, { useState } from 'react';
import { Trash2, Plus, ArrowLeft } from 'lucide-react';
import { JapanesePin, UserBoard } from '../types';
import { MasonryPinCard } from './MasonryPinCard';
import { SakuraBlossomIcon, ToriiDivider } from './JapaneseMotifs';

interface BoardsViewProps {
  boards: UserBoard[];
  allPins: JapanesePin[];
  onOpenDetail: (pin: JapanesePin) => void;
  onToggleQuickSave: (pinId: string, e: React.MouseEvent) => void;
  onOpenCreateBoard: () => void;
  onDeleteBoard: (boardId: string) => void;
  onExploreAll: () => void;
}

export const BoardsView: React.FC<BoardsViewProps> = ({
  boards,
  allPins,
  onOpenDetail,
  onToggleQuickSave,
  onOpenCreateBoard,
  onDeleteBoard,
  onExploreAll,
}) => {
  const [selectedBoardId, setSelectedBoardId] = useState<string | null>(null);

  const selectedBoard = boards.find((b) => b.id === selectedBoardId) || null;
  const savedPinIdSet = new Set(boards.flatMap((b) => b.pinIds));

  if (selectedBoard) {
    const boardPins = allPins.filter((p) => selectedBoard.pinIds.includes(p.id));
    return (
      <section className="max-w-[1440px] mx-auto px-5 sm:px-8 py-10 space-y-8">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <button
              type="button"
              onClick={() => setSelectedBoardId(null)}
              className="inline-flex items-center gap-1.5 text-sm font-medium text-[#B8506B] hover:text-[#9C3F57] transition-colors cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" aria-hidden="true" />
              <span>Volver a mis tableros</span>
            </button>
            <h2 className="mt-2 font-editorial text-3xl sm:text-4xl font-semibold text-[#36241C]">
              {selectedBoard.name}
            </h2>
            {selectedBoard.description && (
              <p className="mt-1 text-sm text-[#6B4C3E]">
                {selectedBoard.description}
              </p>
            )}
          </div>

          <div className="flex items-center gap-3">
            <span className="text-xs font-mono-tabular text-[#7C6256]">
              {boardPins.length} {boardPins.length === 1 ? 'obra guardada' : 'obras guardadas'}
            </span>
            {boards.length > 1 && (
              <button
                type="button"
                onClick={() => {
                  onDeleteBoard(selectedBoard.id);
                  setSelectedBoardId(null);
                }}
                className="px-3.5 py-2 rounded-lg border border-[#E4D5CB] text-xs font-medium text-[#7C6256] hover:text-[#B8506B] hover:border-[#B8506B] inline-flex items-center gap-1.5 transition-colors cursor-pointer"
              >
                <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Eliminar tablero</span>
              </button>
            )}
          </div>
        </div>

        <ToriiDivider />

        {boardPins.length === 0 ? (
          <div className="py-16 text-center max-w-md mx-auto space-y-4">
            <SakuraBlossomIcon className="w-8 h-8 mx-auto" />
            <h3 className="font-editorial text-2xl font-semibold text-[#36241C]">
              Este tablero aún está vacío
            </h3>
            <p className="text-sm text-[#6B4C3E]">
              Explora la galería histórica y guarda estampas, fotografías o arquitectura en este tablero.
            </p>
            <button
              type="button"
              onClick={onExploreAll}
              className="px-5 py-2.5 rounded-lg bg-[#B8506B] hover:bg-[#9C3F57] text-white text-sm font-medium transition-colors cursor-pointer"
            >
              Explorar galería
            </button>
          </div>
        ) : (
          <div className="masonry-grid">
            {boardPins.map((pin) => (
              <MasonryPinCard
                key={pin.id}
                pin={pin}
                isSaved={savedPinIdSet.has(pin.id)}
                onOpenDetail={onOpenDetail}
                onToggleQuickSave={onToggleQuickSave}
              />
            ))}
          </div>
        )}
      </section>
    );
  }

  return (
    <section className="max-w-[1440px] mx-auto px-5 sm:px-8 py-10 space-y-8">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-xs font-medium tracking-widest uppercase text-[#B8506B]">
            Archivo Personal
          </p>
          <h2 className="mt-1 font-editorial text-4xl font-semibold text-[#36241C]">
            Mis Tableros de Japón
          </h2>
          <p className="mt-2 text-sm text-[#6B4C3E] max-w-xl">
            Colecciones guardadas en este navegador para estudiar estilos artísticos, templos, gastronomía tradicional y obras de ingeniería.
          </p>
        </div>

        <button
          type="button"
          onClick={onOpenCreateBoard}
          className="px-4 py-2.5 rounded-lg bg-[#B8506B] hover:bg-[#9C3F57] text-white text-sm font-medium inline-flex items-center gap-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
        >
          <Plus className="w-4 h-4" aria-hidden="true" />
          <span>Nuevo tablero</span>
        </button>
      </div>

      <ToriiDivider />

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {boards.map((board) => {
          const boardPins = allPins.filter((p) => board.pinIds.includes(p.id));
          const previewImagePin = boardPins.find((p) => p.imageUrl);
          return (
            <button
              key={board.id}
              type="button"
              onClick={() => setSelectedBoardId(board.id)}
              className="group text-left rounded-2xl bg-[#F3EAE2]/70 hover:bg-[#F9E6EA]/60 border border-[#E4D5CB] hover:border-[#D9A2B0] overflow-hidden transition-colors flex flex-col cursor-pointer"
            >
              <div className="h-44 w-full bg-[#EADAD0] border-b border-[#E4D5CB] overflow-hidden relative flex items-center justify-center">
                {previewImagePin?.imageUrl ? (
                  <img
                    src={previewImagePin.imageUrl}
                    alt={board.name}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                ) : (
                  <div className="flex flex-col items-center gap-2 text-[#8B6E60]">
                    <SakuraBlossomIcon className="w-7 h-7" />
                    <span className="text-xs font-medium">
                      {boardPins.length === 0 ? 'Tablero vacío' : `${boardPins.length} láminas`}
                    </span>
                  </div>
                )}
              </div>

              <div className="p-5 flex-1 flex flex-col justify-between gap-2">
                <div>
                  <h3 className="font-editorial text-2xl font-semibold text-[#36241C] group-hover:text-[#B8506B] transition-colors">
                    {board.name}
                  </h3>
                  {board.description && (
                    <p className="mt-1 text-xs text-[#6B4C3E] line-clamp-2 leading-relaxed">
                      {board.description}
                    </p>
                  )}
                </div>
                <div className="pt-2 flex items-center justify-between text-xs text-[#7C6256]">
                  <span className="font-mono-tabular">
                    {boardPins.length} {boardPins.length === 1 ? 'elemento' : 'elementos'}
                  </span>
                  <span className="text-[#B8506B] font-medium">Abrir tablero</span>
                </div>
              </div>
            </button>
          );
        })}
      </div>
    </section>
  );
};
