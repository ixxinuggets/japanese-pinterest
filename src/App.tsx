import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Search, X, RotateCcw, Shuffle } from 'lucide-react';
import { JAPANESE_PINS } from './data/japanesePins';
import { Category, Era, JapanesePin, Region, UserBoard } from './types';
import { TopBar, ActiveView } from './components/TopBar';
import { MasonryPinCard } from './components/MasonryPinCard';
import { PinDetailModal } from './components/PinDetailModal';
import { CreateBoardModal } from './components/BoardsModal';
import { TimelineSection } from './components/TimelineSection';
import { BoardsView } from './components/BoardsView';
import {
  PagodaSilhouette,
  SakuraBlossomIcon,
  SakuraBranchCorner,
  ToriiDivider,
} from './components/JapaneseMotifs';

const STORAGE_KEY = 'sakura_archive_boards_v4';

const DEFAULT_BOARDS: UserBoard[] = [
  {
    id: 'board-politica-hiroshima',
    name: 'Hiroshima y Política Japonesa',
    description: 'El bombardeo de Hiroshima de 1945, la rendición, la Constitución de 1947, las protestas Anpo y la Restauración Meiji.',
    pinIds: [
      'hiroshima-bomba-atomica-1945',
      'rendicion-1945-gyokuon-hoso',
      'constitucion-1947-dieta-nacional',
      'protestas-anpo-1960',
    ],
    createdAt: '2026-01-01',
  },
  {
    id: 'board-ingenieria-ciudad',
    name: 'Ingeniería y Vida Real',
    description: 'Aeropuerto de Kansai, G-Cans bajo Tokio, Presa de Kurobe, Shinkansen y el cruce de Shibuya.',
    pinIds: ['aeropuerto-kansai-isla-artificial', 'gcans-catedral-subterranea', 'shibuya-scramble-crossing', 'kurobe-dam-obra-alpina'],
    createdAt: '2026-01-01',
  },
];

const CATEGORIES: ('Todas' | Category)[] = [
  'Todas',
  'Política y Sociedad',
  'Hechos Reales',
  'Vida Urbana',
  'Ingeniería',
  'Naturaleza y Ciencia',
];

const ERAS: ('Todas' | Era)[] = [
  'Todas',
  'Japón Actual',
  'Shōwa (1926–1989)',
  'Meiji & Taishō (1868–1926)',
  'Edo (1603–1868)',
];

const REGIONS: ('Todas' | Region)[] = [
  'Todas',
  'Tokio y Kantō',
  'Kioto y Kansai',
  'Hiroshima y Chūgoku',
  'Norte, Alpes y Nara',
];

type SortOption = 'featured' | 'newest' | 'oldest' | 'alpha';

export default function App() {
  const [activeView, setActiveView] = useState<ActiveView>('explore');
  const [selectedCategory, setSelectedCategory] = useState<'Todas' | Category>('Todas');
  const [selectedEra, setSelectedEra] = useState<'Todas' | Era>('Todas');
  const [selectedRegion, setSelectedRegion] = useState<'Todas' | Region>('Todas');
  const [sortBy, setSortBy] = useState<SortOption>('featured');
  const [onlySaved, setOnlySaved] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedPin, setSelectedPin] = useState<JapanesePin | null>(null);
  const [isCreateBoardOpen, setIsCreateBoardOpen] = useState(false);
  const [pendingPinForNewBoard, setPendingPinForNewBoard] = useState<string | null>(null);

  const collectionsRef = useRef<HTMLElement | null>(null);

  const [boards, setBoards] = useState<UserBoard[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      }
    } catch {
      // Ignore storage read errors
    }
    return DEFAULT_BOARDS;
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(boards));
    } catch {
      // Ignore storage write errors
    }
  }, [boards]);

  const savedPinIds = useMemo(
    () => new Set(boards.flatMap((board) => board.pinIds)),
    [boards]
  );

  const filteredPins = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const list = JAPANESE_PINS.filter((pin) => {
      if (selectedCategory !== 'Todas' && pin.category !== selectedCategory) {
        return false;
      }
      if (selectedEra !== 'Todas' && pin.era !== selectedEra) {
        return false;
      }
      if (selectedRegion !== 'Todas' && pin.region !== selectedRegion) {
        return false;
      }
      if (onlySaved && !savedPinIds.has(pin.id)) {
        return false;
      }
      if (!q) return true;
      return (
        pin.title.toLowerCase().includes(q) ||
        pin.japaneseTitle.toLowerCase().includes(q) ||
        pin.romaji.toLowerCase().includes(q) ||
        pin.location.toLowerCase().includes(q) ||
        pin.region.toLowerCase().includes(q) ||
        pin.summary.toLowerCase().includes(q) ||
        pin.era.toLowerCase().includes(q) ||
        pin.category.toLowerCase().includes(q)
      );
    });

    if (sortBy === 'newest') {
      return [...list].sort((a, b) => b.numericYear - a.numericYear);
    }
    if (sortBy === 'oldest') {
      return [...list].sort((a, b) => a.numericYear - b.numericYear);
    }
    if (sortBy === 'alpha') {
      return [...list].sort((a, b) => a.title.localeCompare(b.title, 'es'));
    }
    return list;
  }, [
    searchQuery,
    selectedCategory,
    selectedEra,
    selectedRegion,
    onlySaved,
    savedPinIds,
    sortBy,
  ]);

  const handleToggleQuickSave = (pinId: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setBoards((prev) => {
      const targetBoard = prev[0];
      if (!targetBoard) return prev;
      const alreadySavedInAny = prev.some((b) => b.pinIds.includes(pinId));
      if (alreadySavedInAny) {
        return prev.map((b) => ({
          ...b,
          pinIds: b.pinIds.filter((id) => id !== pinId),
        }));
      }
      return prev.map((b, idx) =>
        idx === 0 ? { ...b, pinIds: [...b.pinIds, pinId] } : b
      );
    });
  };

  const handleTogglePinInBoard = (boardId: string, pinId: string) => {
    setBoards((prev) =>
      prev.map((board) => {
        if (board.id !== boardId) return board;
        const exists = board.pinIds.includes(pinId);
        return {
          ...board,
          pinIds: exists
            ? board.pinIds.filter((id) => id !== pinId)
            : [...board.pinIds, pinId],
        };
      })
    );
  };

  const handleCreateBoard = (name: string, description: string) => {
    const newBoard: UserBoard = {
      id: `board-${Date.now()}`,
      name,
      description,
      pinIds: pendingPinForNewBoard ? [pendingPinForNewBoard] : [],
      createdAt: new Date().toISOString().slice(0, 10),
    };
    setBoards((prev) => [newBoard, ...prev]);
    setPendingPinForNewBoard(null);
  };

  const handleDeleteBoard = (boardId: string) => {
    setBoards((prev) => prev.filter((b) => b.id !== boardId));
  };

  const handleNavigateModalPin = (direction: 'prev' | 'next') => {
    if (!selectedPin) return;
    const pool = filteredPins.length > 0 ? filteredPins : JAPANESE_PINS;
    const idx = pool.findIndex((p) => p.id === selectedPin.id);
    if (idx === -1) return;
    const nextIdx =
      direction === 'next'
        ? (idx + 1) % pool.length
        : (idx - 1 + pool.length) % pool.length;
    setSelectedPin(pool[nextIdx]);
  };

  const handleRandomDiscovery = () => {
    const pool = filteredPins.length > 0 ? filteredPins : JAPANESE_PINS;
    const randomPin = pool[Math.floor(Math.random() * pool.length)];
    if (randomPin) {
      setSelectedPin(randomPin);
    }
  };

  const handleResetFilters = () => {
    setSelectedCategory('Todas');
    setSelectedEra('Todas');
    setSelectedRegion('Todas');
    setSortBy('featured');
    setOnlySaved(false);
    setSearchQuery('');
  };

  const handleJumpToCollections = () => {
    setActiveView('explore');
    setTimeout(() => {
      collectionsRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 60);
  };

  const hasActiveFilters =
    selectedCategory !== 'Todas' ||
    selectedEra !== 'Todas' ||
    selectedRegion !== 'Todas' ||
    sortBy !== 'featured' ||
    onlySaved ||
    searchQuery.trim() !== '';

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF5F0] text-[#36241C]">
      <TopBar
        activeView={activeView}
        onSelectView={setActiveView}
        onOpenCreateBoard={() => {
          setPendingPinForNewBoard(null);
          setIsCreateBoardOpen(true);
        }}
        onSelectCollectionCategory={handleJumpToCollections}
      />

      {/* Mobile Sub-Navigation */}
      <div className="md:hidden border-b border-[#E4D5CB] bg-[#FAF5F0] px-4 py-2 flex items-center gap-2 overflow-x-auto">
        {(
          [
            { id: 'explore', label: 'Explorar' },
            { id: 'boards', label: 'Mis Tableros' },
            { id: 'timeline', label: 'Línea Temporal' },
          ] as const
        ).map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => setActiveView(tab.id)}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap shrink-0 cursor-pointer ${
              activeView === tab.id
                ? 'bg-[#F9E6EA] text-[#B8506B]'
                : 'text-[#6B4C3E]'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      <main className="flex-1">
        {activeView === 'explore' && (
          <>
            {/* Japanese Cultural Hero & Botanical Framing */}
            <section className="relative overflow-hidden border-b border-[#E4D5CB] bg-gradient-to-b from-[#F9E6EA]/55 via-[#FAF5F0] to-[#FAF5F0]">
              <SakuraBranchCorner className="hidden lg:block absolute -top-2 -left-4 w-64 h-44 opacity-85 pointer-events-none sakura-drift" />
              <div className="hidden xl:block absolute bottom-2 right-12 opacity-60 pointer-events-none">
                <PagodaSilhouette className="w-20 h-28" />
              </div>

              <div className="max-w-[1200px] mx-auto px-5 sm:px-8 py-10 sm:py-12 relative z-10">
                <div className="max-w-2xl mx-auto text-center">
                  <p className="text-xs font-medium tracking-widest uppercase text-[#B8506B]">
                    桜アーカイブ · Japón en Hechos Reales
                  </p>
                  <h1 className="mt-2.5 font-editorial text-4xl sm:text-5xl lg:text-6xl font-semibold tracking-tight text-[#36241C] text-balance">
                    Hechos reales, política y vida cotidiana en Japón
                  </h1>
                  <p className="mt-3.5 text-base text-[#5C4033] leading-relaxed max-w-xl mx-auto">
                    Explora fotografías reales sobre el bombardeo de Hiroshima de 1945, la Constitución de 1947, las protestas Anpo, la Restauración Meiji, Shibuya, Hachikō y la gran ingeniería japonesa.
                  </p>
                </div>

                {/* Pinterest-style Search, Region, Era, Sort & Random Discovery Toolbar */}
                <div className="mt-8 max-w-5xl mx-auto space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-3">
                    <div className="relative lg:col-span-5">
                      <Search
                        className="w-4 h-4 text-[#8B6E60] absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none"
                        aria-hidden="true"
                      />
                      <input
                        type="search"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        placeholder="Buscar Hiroshima, Constitución 1947, Anpo, Shibuya..."
                        aria-label="Buscar en el archivo de hechos reales"
                        className="w-full pl-11 pr-10 py-3 rounded-xl bg-white border border-[#DFCFC4] text-sm text-[#36241C] placeholder:text-[#9A8073] focus:outline-none focus:ring-2 focus:ring-[#B8506B]"
                      />
                      {searchQuery && (
                        <button
                          type="button"
                          onClick={() => setSearchQuery('')}
                          aria-label="Limpiar búsqueda"
                          className="absolute right-3 top-1/2 -translate-y-1/2 p-1 text-[#8B6E60] hover:text-[#36241C] cursor-pointer"
                        >
                          <X className="w-4 h-4" />
                        </button>
                      )}
                    </div>

                    <div className="lg:col-span-3">
                      <label htmlFor="region-select" className="sr-only">
                        Filtrar por región
                      </label>
                      <select
                        id="region-select"
                        value={selectedRegion}
                        onChange={(e) => setSelectedRegion(e.target.value as 'Todas' | Region)}
                        className="w-full h-full min-h-[46px] px-3.5 rounded-xl bg-white border border-[#DFCFC4] text-sm text-[#36241C] focus:outline-none focus:ring-2 focus:ring-[#B8506B] cursor-pointer"
                      >
                        {REGIONS.map((region) => (
                          <option key={region} value={region}>
                            {region === 'Todas' ? 'Todas las regiones' : region}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div className="lg:col-span-2">
                      <label htmlFor="era-select" className="sr-only">
                        Filtrar por época
                      </label>
                      <select
                        id="era-select"
                        value={selectedEra}
                        onChange={(e) => setSelectedEra(e.target.value as 'Todas' | Era)}
                        className="w-full h-full min-h-[46px] px-3.5 rounded-xl bg-white border border-[#DFCFC4] text-sm text-[#36241C] focus:outline-none focus:ring-2 focus:ring-[#B8506B] cursor-pointer"
                      >
                        {ERAS.map((era) => (
                          <option key={era} value={era}>
                            {era === 'Todas' ? 'Todas las épocas' : era.split(' (')[0]}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div className="lg:col-span-2">
                      <label htmlFor="sort-select" className="sr-only">
                        Ordenar resultados
                      </label>
                      <select
                        id="sort-select"
                        value={sortBy}
                        onChange={(e) => setSortBy(e.target.value as SortOption)}
                        className="w-full h-full min-h-[46px] px-3.5 rounded-xl bg-white border border-[#DFCFC4] text-sm text-[#36241C] focus:outline-none focus:ring-2 focus:ring-[#B8506B] cursor-pointer"
                      >
                        <option value="featured">Orden destacado</option>
                        <option value="newest">Más recientes</option>
                        <option value="oldest">Más antiguos</option>
                        <option value="alpha">Título A–Z</option>
                      </select>
                    </div>
                  </div>

                  {/* Interactive Category Segmented Filter Buttons + Saved & Random Options */}
                  <div className="flex flex-wrap items-center justify-center gap-2 pt-1">
                    {CATEGORIES.map((category) => {
                      const active = selectedCategory === category;
                      return (
                        <button
                          key={category}
                          type="button"
                          onClick={() => setSelectedCategory(category)}
                          className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                            active
                              ? 'bg-[#5C4033] text-[#FAF5F0]'
                              : 'bg-[#F3EAE2] text-[#5C4033] hover:bg-[#F9E6EA] hover:text-[#36241C]'
                          }`}
                        >
                          {category}
                        </button>
                      );
                    })}

                    <button
                      type="button"
                      onClick={() => setOnlySaved((s) => !s)}
                      className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                        onlySaved
                          ? 'bg-[#B8506B] text-white'
                          : 'bg-[#F3EAE2] text-[#5C4033] hover:bg-[#F9E6EA] hover:text-[#36241C]'
                      }`}
                    >
                      Solo guardados
                    </button>

                    <button
                      type="button"
                      onClick={handleRandomDiscovery}
                      className="px-4 py-2 rounded-lg text-sm font-medium bg-[#F9E6EA] text-[#9C3F57] hover:bg-[#F3D0D8] transition-colors inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      <Shuffle className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Caso al azar</span>
                    </button>
                  </div>
                </div>
              </div>
            </section>

            {/* Main Pinterest Masonry Discovery Grid */}
            <section className="max-w-[1440px] mx-auto px-5 sm:px-8 py-9">
              <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
                <div className="flex items-center gap-2 text-xs text-[#7C6256]">
                  <span className="font-mono-tabular font-medium text-[#36241C]">
                    {filteredPins.length}
                  </span>
                  <span>
                    {filteredPins.length === 1
                      ? 'fotografía y hecho real encontrado'
                      : 'fotografías y hechos reales documentados'}
                  </span>
                  {hasActiveFilters && (
                    <>
                      <span aria-hidden="true">·</span>
                      <button
                        type="button"
                        onClick={handleResetFilters}
                        className="inline-flex items-center gap-1 text-[#B8506B] hover:text-[#9C3F57] font-medium cursor-pointer"
                      >
                        <RotateCcw className="w-3 h-3" aria-hidden="true" />
                        <span>Restablecer filtros</span>
                      </button>
                    </>
                  )}
                </div>

                <span className="text-xs text-[#7C6256]">
                  Haz clic en cualquier fotografía para leer los datos reales y consultar otras webs
                </span>
              </div>

              {filteredPins.length === 0 ? (
                <div className="py-20 text-center max-w-md mx-auto space-y-4">
                  <SakuraBlossomIcon className="w-8 h-8 mx-auto" />
                  <h2 className="font-editorial text-2xl font-semibold text-[#36241C]">
                    No hay coincidencias en el archivo
                  </h2>
                  <p className="text-sm text-[#6B4C3E]">
                    Prueba con otra palabra clave o restablece los filtros de categoría, región y época.
                  </p>
                  <button
                    type="button"
                    onClick={handleResetFilters}
                    className="px-4 py-2 rounded-lg bg-[#B8506B] text-white text-sm font-medium hover:bg-[#9C3F57] transition-colors cursor-pointer"
                  >
                    Ver toda la colección
                  </button>
                </div>
              ) : (
                <div className="masonry-grid">
                  {filteredPins.map((pin) => (
                    <MasonryPinCard
                      key={pin.id}
                      pin={pin}
                      isSaved={savedPinIds.has(pin.id)}
                      onOpenDetail={setSelectedPin}
                      onToggleQuickSave={handleToggleQuickSave}
                    />
                  ))}
                </div>
              )}
            </section>

            {/* Curated Thematic Collections Section */}
            <section
              ref={collectionsRef}
              className="max-w-[1440px] mx-auto px-5 sm:px-8 pt-4 pb-14"
            >
              <ToriiDivider className="mb-10" />

              <div className="flex flex-wrap items-end justify-between gap-4 mb-6">
                <div>
                  <p className="text-xs font-medium tracking-widest uppercase text-[#B8506B]">
                    Temáticas y Regiones Reales
                  </p>
                  <h2 className="mt-1 font-editorial text-3xl font-semibold text-[#36241C]">
                    Explorar la Realidad Japonesa por Área
                  </h2>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
                {(
                  [
                    {
                      category: 'Política y Sociedad' as Category,
                      kanji: '政治・歴史',
                      desc: 'Hiroshima 1945, la rendición, Constitución de 1947, protestas Anpo de 1960, Meiji y 1853.',
                    },
                    {
                      category: 'Hechos Reales' as Category,
                      kanji: '実話・記録',
                      desc: 'Reconstrucción de Hiroshima, Hachikō, estaciones escolares de Hokkaidō y Nihonbashi.',
                    },
                    {
                      category: 'Vida Urbana' as Category,
                      kanji: '都市生活',
                      desc: 'Cruce de Shibuya, subasta de Toyosu, red konbini 24h y máquinas de emergencia.',
                    },
                    {
                      category: 'Ingeniería' as Category,
                      kanji: '工学・防災',
                      desc: 'Aeropuerto de Kansai, G-Cans, presa de Kurobe, Shinkansen y tecnología antisísmica.',
                    },
                    {
                      category: 'Naturaleza y Ciencia' as Category,
                      kanji: '自然・科学',
                      desc: 'Macacos termales en los Alpes Japoneses y el linaje milenario de los ciervos de Nara.',
                    },
                  ]
                ).map((col) => {
                  const count = JAPANESE_PINS.filter(
                    (p) => p.category === col.category
                  ).length;
                  return (
                    <button
                      key={col.category}
                      type="button"
                      onClick={() => {
                        setSelectedCategory(col.category);
                        setSelectedEra('Todas');
                        setSelectedRegion('Todas');
                        window.scrollTo({ top: 0, behavior: 'smooth' });
                      }}
                      className="group text-left p-5 rounded-2xl bg-[#F3EAE2]/65 hover:bg-[#F9E6EA]/70 border border-[#E4D5CB] hover:border-[#D9A2B0] transition-colors flex flex-col justify-between gap-4 cursor-pointer"
                    >
                      <div>
                        <div className="flex items-center justify-between text-xs text-[#7C6256]">
                          <span className="font-medium text-[#B8506B]">
                            {col.kanji}
                          </span>
                          <span className="font-mono-tabular">
                            {count} casos reales
                          </span>
                        </div>
                        <h3 className="mt-2 font-editorial text-2xl font-semibold text-[#36241C] group-hover:text-[#B8506B] transition-colors">
                          {col.category}
                        </h3>
                        <p className="mt-1.5 text-xs text-[#6B4C3E] leading-relaxed">
                          {col.desc}
                        </p>
                      </div>
                      <span className="text-xs font-medium text-[#5C4033] group-hover:text-[#B8506B]">
                        Filtrar fotografía y casos →
                      </span>
                    </button>
                  );
                })}
              </div>
            </section>
          </>
        )}

        {activeView === 'boards' && (
          <BoardsView
            boards={boards}
            allPins={JAPANESE_PINS}
            onOpenDetail={setSelectedPin}
            onToggleQuickSave={handleToggleQuickSave}
            onOpenCreateBoard={() => {
              setPendingPinForNewBoard(null);
              setIsCreateBoardOpen(true);
            }}
            onDeleteBoard={handleDeleteBoard}
            onExploreAll={() => setActiveView('explore')}
          />
        )}

        {activeView === 'timeline' && (
          <TimelineSection
            pins={JAPANESE_PINS}
            onOpenPin={setSelectedPin}
          />
        )}
      </main>

      <footer className="border-t border-[#E4D5CB] bg-[#F3EAE2]/60 py-8 px-5 sm:px-8">
        <div className="max-w-[1440px] mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#7C6256]">
          <div className="flex items-center gap-2">
            <SakuraBlossomIcon className="w-4 h-4 shrink-0" />
            <span className="font-editorial text-base font-semibold text-[#36241C]">
              Sakura Archive
            </span>
            <span aria-hidden="true">·</span>
            <span>Fotografía documental y hechos reales de Japón</span>
          </div>
          <div className="flex items-center gap-5">
            <button
              type="button"
              onClick={() => setActiveView('explore')}
              className="hover:text-[#36241C] transition-colors cursor-pointer"
            >
              Explorar
            </button>
            <button
              type="button"
              onClick={() => setActiveView('boards')}
              className="hover:text-[#36241C] transition-colors cursor-pointer"
            >
              Mis Tableros ({boards.length})
            </button>
            <button
              type="button"
              onClick={() => setActiveView('timeline')}
              className="hover:text-[#36241C] transition-colors cursor-pointer"
            >
              Línea Temporal
            </button>
          </div>
        </div>
      </footer>

      <PinDetailModal
        pin={selectedPin}
        boards={boards}
        onClose={() => setSelectedPin(null)}
        onTogglePinInBoard={handleTogglePinInBoard}
        onCreateBoardFromModal={(pinId) => {
          setPendingPinForNewBoard(pinId);
          setIsCreateBoardOpen(true);
        }}
        onNavigatePin={handleNavigateModalPin}
      />

      <CreateBoardModal
        isOpen={isCreateBoardOpen}
        onClose={() => {
          setIsCreateBoardOpen(false);
          setPendingPinForNewBoard(null);
        }}
        onCreateBoard={handleCreateBoard}
      />
    </div>
  );
}
