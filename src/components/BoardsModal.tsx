import React, { useState, useEffect } from 'react';
import { X } from 'lucide-react';
import { SakuraBlossomIcon } from './JapaneseMotifs';

interface CreateBoardModalProps {
  isOpen: boolean;
  onClose: () => void;
  onCreateBoard: (name: string, description: string) => void;
}

export const CreateBoardModal: React.FC<CreateBoardModalProps> = ({
  isOpen,
  onClose,
  onCreateBoard,
}) => {
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');

  useEffect(() => {
    if (!isOpen) {
      setName('');
      setDescription('');
    }
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = name.trim();
    if (!trimmed) return;
    onCreateBoard(trimmed, description.trim());
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#2A1B15]/60 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="create-board-title"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-md bg-[#FAF5F0] border border-[#DFCFC4] rounded-2xl p-6 sm:p-7"
      >
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-center gap-2.5">
            <SakuraBlossomIcon className="w-5 h-5 shrink-0" />
            <h2
              id="create-board-title"
              className="font-editorial text-2xl font-semibold text-[#36241C]"
            >
              Crear nuevo tablero
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Cerrar ventana"
            className="w-9 h-9 rounded-full hover:bg-[#F3EAE2] text-[#6B4C3E] flex items-center justify-center cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <p className="mt-2 text-sm text-[#6B4C3E]">
          Organiza tus láminas, fotografías y obras históricas japonesas por tema o periodo.
        </p>

        <form onSubmit={handleSubmit} className="mt-5 space-y-4">
          <div>
            <label
              htmlFor="board-name-input"
              className="block text-xs font-medium text-[#5C4033] mb-1.5"
            >
              Nombre del tablero
            </label>
            <input
              id="board-name-input"
              type="text"
              required
              maxLength={50}
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Ej. Templos de Kioto y Cerezos"
              className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#D9C7BA] text-sm text-[#36241C] placeholder:text-[#A48B7E] focus:outline-none focus:ring-2 focus:ring-[#B8506B]"
            />
          </div>

          <div>
            <label
              htmlFor="board-desc-input"
              className="block text-xs font-medium text-[#5C4033] mb-1.5"
            >
              Descripción breve (opcional)
            </label>
            <textarea
              id="board-desc-input"
              rows={3}
              maxLength={140}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Notas curatoriales o época de interés..."
              className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#D9C7BA] text-sm text-[#36241C] placeholder:text-[#A48B7E] focus:outline-none focus:ring-2 focus:ring-[#B8506B] resize-none"
            />
          </div>

          <div className="pt-2 flex items-center justify-end gap-3">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-lg text-sm font-medium text-[#6B4C3E] hover:bg-[#F3EAE2] transition-colors cursor-pointer"
            >
              Cancelar
            </button>
            <button
              type="submit"
              disabled={!name.trim()}
              className="px-5 py-2 rounded-lg text-sm font-medium text-white bg-[#B8506B] hover:bg-[#9C3F57] disabled:opacity-45 transition-colors cursor-pointer"
            >
              Crear tablero
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
