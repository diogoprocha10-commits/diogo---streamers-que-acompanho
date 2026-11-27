import { useEffect, useMemo, useState } from 'react';
import { MotionConfig, motion } from 'motion/react';
import { ExternalLink, Plus, Radio, RotateCcw, Search, Star, Tv2 } from 'lucide-react';
import { INITIAL_CLIPS, INITIAL_STREAMERS } from './data/initialData';
import { EpicClip, Streamer, StreamerFilter } from './types/streaming';
import { PortugalClock } from './components/PortugalClock';
import { FeaturedSpotlight } from './components/FeaturedSpotlight';
import { StreamerCard } from './components/StreamerCard';
import { EpicClipsSection } from './components/EpicClipsSection';
import { PersonalRanking } from './components/PersonalRanking';
import { AddStreamerModal } from './components/AddStreamerModal';
import { AddClipModal } from './components/AddClipModal';
import { AvatarWithFallback } from './components/AvatarWithFallback';

const STORAGE_STREAMERS_KEY = 'streamers_que_acompanho_list_v3';
const STORAGE_CLIPS_KEY = 'streamers_que_acompanho_clips_v2';

function loadInitialStreamers(): Streamer[] {
  try {
    const raw = window.localStorage.getItem(STORAGE_STREAMERS_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed) && parsed.length > 0) {
        return parsed;
      }
    }
  } catch {
    // Fallback to defaults if storage is unavailable
  }
  return INITIAL_STREAMERS;
}

function loadInitialClips(): EpicClip[] {
  try {
    const raw = window.localStorage.getItem(STORAGE_CLIPS_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) {
        return parsed;
      }
    }
  } catch {
    // Fallback to defaults if storage is unavailable
  }
  return INITIAL_CLIPS;
}

export default function App() {
  const [streamers, setStreamers] = useState<Streamer[]>(loadInitialStreamers);
  const [clips, setClips] = useState<EpicClip[]>(loadInitialClips);
  const [searchQuery, setSearchQuery] = useState('');
  const [activeFilter, setActiveFilter] = useState<StreamerFilter>('all');
  const [isAddStreamerOpen, setIsAddStreamerOpen] = useState(false);
  const [isAddClipOpen, setIsAddClipOpen] = useState(false);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_STREAMERS_KEY, JSON.stringify(streamers));
    } catch {
      // Ignore storage quota errors
    }
  }, [streamers]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_CLIPS_KEY, JSON.stringify(clips));
    } catch {
      // Ignore storage quota errors
    }
  }, [clips]);

  const liveStreamers = useMemo(
    () => streamers.filter((s) => s.isLive),
    [streamers]
  );

  const favoriteStreamers = useMemo(
    () => streamers.filter((s) => s.isFavorite),
    [streamers]
  );

  const featuredStreamer = useMemo(() => {
    return (
      streamers.find((s) => s.isFeatured) ??
      favoriteStreamers[0] ??
      streamers[0] ??
      null
    );
  }, [streamers, favoriteStreamers]);

  const rankingOrder = useMemo(() => {
    return [...streamers].sort((a, b) => b.hoursWatched - a.hoursWatched);
  }, [streamers]);

  const featuredRank = useMemo(() => {
    if (!featuredStreamer) return 1;
    const idx = rankingOrder.findIndex((s) => s.id === featuredStreamer.id);
    return idx >= 0 ? idx + 1 : 1;
  }, [featuredStreamer, rankingOrder]);

  const filteredStreamers = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return streamers.filter((streamer) => {
      if (activeFilter === 'favorites' && !streamer.isFavorite) return false;
      if (activeFilter === 'live' && !streamer.isLive) return false;
      if (!query) return true;
      return (
        streamer.name.toLowerCase().includes(query) ||
        streamer.username.toLowerCase().includes(query) ||
        streamer.platform.toLowerCase().includes(query) ||
        streamer.category.toLowerCase().includes(query)
      );
    });
  }, [streamers, searchQuery, activeFilter]);

  const handleToggleFavorite = (id: string) => {
    setStreamers((prev) =>
      prev.map((s) => (s.id === id ? { ...s, isFavorite: !s.isFavorite } : s))
    );
  };

  const handleToggleLive = (id: string) => {
    setStreamers((prev) =>
      prev.map((s) => (s.id === id ? { ...s, isLive: !s.isLive } : s))
    );
  };

  const handleSetFeatured = (id: string) => {
    setStreamers((prev) =>
      prev.map((s) => ({
        ...s,
        isFeatured: s.id === id,
        isFavorite: s.id === id ? true : s.isFavorite,
      }))
    );
  };

  const handleRemoveStreamer = (id: string) => {
    setStreamers((prev) => {
      const next = prev.filter((s) => s.id !== id);
      if (next.length > 0 && !next.some((s) => s.isFeatured)) {
        next[0] = { ...next[0], isFeatured: true };
      }
      return next;
    });
  };

  const handleAddStreamer = (newStreamer: Streamer) => {
    setStreamers((prev) => [newStreamer, ...prev]);
  };

  const handleAdjustHours = (id: string, delta: number) => {
    setStreamers((prev) =>
      prev.map((s) =>
        s.id === id
          ? { ...s, hoursWatched: Math.max(0, s.hoursWatched + delta) }
          : s
      )
    );
  };

  const handleAddClip = (newClip: EpicClip) => {
    setClips((prev) => [newClip, ...prev]);
  };

  const handleRemoveClip = (id: string) => {
    setClips((prev) => prev.filter((c) => c.id !== id));
  };

  const handleResetDefaults = () => {
    setStreamers(INITIAL_STREAMERS);
    setClips(INITIAL_CLIPS);
    setSearchQuery('');
    setActiveFilter('all');
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#09090D] text-[#F4F4F8] relative">
        {/* Ambient Purple & Neon Blue Radial Backdrop */}
        <div
          className="pointer-events-none fixed inset-0 overflow-hidden"
          aria-hidden="true"
        >
          <div className="absolute -top-48 left-1/4 w-[640px] h-[420px] rounded-full bg-[#9146FF]/15 blur-[130px]" />
          <div className="absolute top-16 right-1/6 w-[440px] h-[340px] rounded-full bg-[#00E5FF]/10 blur-[130px]" />
        </div>

        {/* Top Bar Contract: Brand — 4 Single-line Nav Links — 1 Primary Action */}
        <header className="sticky top-0 z-40 bg-[#09090D]/85 backdrop-blur-md border-b border-white/10">
          <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4 md:gap-8">
            <a
              href="#topo"
              className="font-display text-base sm:text-lg font-bold tracking-tight text-white whitespace-nowrap shrink-0 neon-focus-ring rounded-md"
            >
              Streamers que Acompanho
            </a>

            <nav
              aria-label="Navegação principal"
              className="hidden md:flex items-center gap-6 text-sm font-medium text-zinc-400"
            >
              <a
                href="#ao-vivo"
                className="hover:text-white transition-colors whitespace-nowrap shrink-0 py-1"
              >
                Ao Vivo
              </a>
              <a
                href="#favoritos"
                className="hover:text-white transition-colors whitespace-nowrap shrink-0 py-1"
              >
                Favoritos
              </a>
              <a
                href="#momentos-epicos"
                className="hover:text-white transition-colors whitespace-nowrap shrink-0 py-1"
              >
                Momentos Épicos
              </a>
              <a
                href="#ranking"
                className="hover:text-white transition-colors whitespace-nowrap shrink-0 py-1"
              >
                Ranking
              </a>
            </nav>

            <div className="shrink-0">
              <button
                type="button"
                onClick={() => setIsAddStreamerOpen(true)}
                className="min-h-[40px] px-3.5 sm:px-4 py-2 rounded-xl bg-[#9146FF] hover:bg-[#7D2AE8] text-white text-xs sm:text-sm font-semibold inline-flex items-center gap-1.5 sm:gap-2 transition-colors whitespace-nowrap shrink-0 neon-focus-ring shadow-[0_4px_18px_-4px_rgba(145,70,255,0.65)]"
              >
                <Plus className="w-4 h-4" aria-hidden="true" />
                <span className="sm:hidden">Adicionar</span>
                <span className="hidden sm:inline">Adicionar Streamer</span>
              </button>
            </div>
          </div>
        </header>

        <main id="topo" className="relative z-10 max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-12 space-y-14">
          {/* Hero Section */}
          <motion.section
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="space-y-8"
          >
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
              <div className="max-w-2xl">
                <h1 className="text-[clamp(2.25rem,4.5vw,3.5rem)] font-extrabold text-white tracking-tight leading-[1.08] [text-wrap:balance]">
                  Os Streamers que Mais Acompanho
                </h1>
                <p className="mt-3 text-lg sm:text-xl font-medium text-[#00E5FF]">
                  As lives que nunca perco!
                </p>
              </div>

              <PortugalClock />
            </div>

            {/* 4-column Summary Strip */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="rounded-2xl bg-[#12121A] border border-white/10 p-5">
                <p className="text-xs font-medium text-zinc-400">Streamers Acompanhados</p>
                <p className="mt-2 font-mono text-3xl font-semibold text-white tabular-nums">
                  {streamers.length}
                </p>
              </div>

              <div className="rounded-2xl bg-[#12121A] border border-white/10 p-5">
                <p className="text-xs font-medium text-zinc-400">Ao Vivo Agora</p>
                <p className="mt-2 font-mono text-3xl font-semibold text-[#FB7185] tabular-nums">
                  {liveStreamers.length}
                </p>
              </div>

              <div className="rounded-2xl bg-[#12121A] border border-white/10 p-5">
                <p className="text-xs font-medium text-zinc-400">Lives Favoritas</p>
                <p className="mt-2 font-mono text-3xl font-semibold text-[#A970FF] tabular-nums">
                  {favoriteStreamers.length + 5}
                </p>
              </div>

              <div className="rounded-2xl bg-[#12121A] border border-white/10 p-5">
                <p className="text-xs font-medium text-zinc-400">Momentos Épicos</p>
                <p className="mt-2 font-mono text-3xl font-semibold text-[#00E5FF] tabular-nums">
                  {clips.length}
                </p>
              </div>
            </div>
          </motion.section>

          {/* Featured #1 Streamer Spotlight */}
          {featuredStreamer && (
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            >
              <FeaturedSpotlight
                streamer={featuredStreamer}
                rankPosition={featuredRank}
                onToggleFavorite={handleToggleFavorite}
                onToggleLive={handleToggleLive}
              />
            </motion.div>
          )}

          {/* Section: Quem está ao vivo? */}
          <motion.section
            id="ao-vivo"
            aria-labelledby="live-now-heading"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.14, ease: [0.16, 1, 0.3, 1] }}
            className="scroll-mt-24"
          >
            <div className="flex flex-wrap items-end justify-between gap-4 mb-6">
              <div>
                <div className="flex items-center gap-2 text-xs font-medium text-[#FB7185] mb-1.5">
                  <Radio className="w-4 h-4" aria-hidden="true" />
                  <span>Em Direto Agora</span>
                </div>
                <h2 id="live-now-heading" className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
                  Quem está ao vivo?
                </h2>
              </div>

              <span className="font-mono text-xs text-zinc-400 tabular-nums">
                {liveStreamers.length} {liveStreamers.length === 1 ? 'canal em direto' : 'canais em direto'}
              </span>
            </div>

            {liveStreamers.length === 0 ? (
              <div className="rounded-2xl bg-[#12121A] border border-white/10 p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <p className="text-base font-semibold text-white">
                    Nenhum streamer está ao vivo neste momento
                  </p>
                  <p className="text-sm text-zinc-400 mt-1">
                    Podes alternar o estado de qualquer streamer abaixo caso uma live tenha acabado de começar.
                  </p>
                </div>
                <a
                  href="#favoritos"
                  className="min-h-[40px] px-4 py-2 rounded-xl border border-white/15 bg-white/5 hover:bg-white/10 text-sm font-medium text-white inline-flex items-center justify-center whitespace-nowrap shrink-0 neon-focus-ring"
                >
                  Ver Streamers
                </a>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {liveStreamers.map((streamer) => (
                  <div
                    key={streamer.id}
                    className="stream-card-glow rounded-2xl bg-[#12121A] border border-[#E11D48]/35 p-5 flex items-center justify-between gap-4"
                  >
                    <div className="flex items-center gap-4 min-w-0">
                      <AvatarWithFallback
                        src={streamer.avatarUrl}
                        alt={`Avatar de ${streamer.name}`}
                        name={streamer.name}
                        className="w-12 h-12"
                      />
                      <div className="min-w-0">
                        <div className="flex items-center gap-2.5">
                          <h3 className="text-base font-bold text-white truncate">
                            {streamer.name}
                          </h3>
                          <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#FB7185]">
                            <Radio className="w-3 h-3" aria-hidden="true" />
                            <span>AO VIVO</span>
                          </span>
                        </div>
                        <p className="text-xs text-zinc-400 truncate mt-0.5">
                          {streamer.platform} · {streamer.category}
                        </p>
                      </div>
                    </div>

                    <a
                      href={streamer.channelUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="min-h-[40px] px-4 rounded-xl bg-[#9146FF] hover:bg-[#7D2AE8] text-white text-xs font-semibold inline-flex items-center gap-1.5 transition-colors whitespace-nowrap shrink-0 neon-focus-ring"
                    >
                      <span>Ver Canal</span>
                      <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                    </a>
                  </div>
                ))}
              </div>
            )}
          </motion.section>

          {/* Section: As minhas lives favoritas & Streamers Directory */}
          <motion.section
            id="favoritos"
            aria-labelledby="favorites-heading"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.18, ease: [0.16, 1, 0.3, 1] }}
            className="scroll-mt-24"
          >
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5 mb-6">
              <div>
                <div className="flex items-center gap-2 text-xs font-medium text-[#00E5FF] mb-1.5">
                  <Star className="w-4 h-4" aria-hidden="true" />
                  <span>Painel de Canais</span>
                </div>
                <h2 id="favorites-heading" className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
                  As minhas lives favoritas
                </h2>
                <p className="text-sm text-zinc-400 mt-1">
                  Pesquisa por nome, filtra apenas pelos teus favoritos ou adiciona novos streamers à coleção.
                </p>
              </div>

              {/* Search & Segmented Filters */}
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                <div className="relative min-w-[240px]">
                  <Search
                    className="w-4 h-4 text-zinc-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                    aria-hidden="true"
                  />
                  <input
                    type="search"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Pesquisar streamer por nome..."
                    aria-label="Pesquisar streamer por nome"
                    className="w-full h-11 pl-10 pr-4 rounded-xl bg-[#12121A] border border-white/15 text-sm text-white placeholder:text-zinc-500 neon-focus-ring"
                  />
                </div>

                <div
                  role="group"
                  aria-label="Filtrar streamers"
                  className="inline-flex items-center p-1 rounded-xl bg-[#12121A] border border-white/10"
                >
                  <button
                    type="button"
                    onClick={() => setActiveFilter('all')}
                    className={`min-h-[36px] px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap shrink-0 neon-focus-ring ${
                      activeFilter === 'all'
                        ? 'bg-[#9146FF] text-white'
                        : 'text-zinc-400 hover:text-white'
                    }`}
                  >
                    Todos ({streamers.length})
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveFilter('favorites')}
                    className={`min-h-[36px] px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap shrink-0 neon-focus-ring ${
                      activeFilter === 'favorites'
                        ? 'bg-[#9146FF] text-white'
                        : 'text-zinc-400 hover:text-white'
                    }`}
                  >
                    Favoritos ({favoriteStreamers.length})
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveFilter('live')}
                    className={`min-h-[36px] px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap shrink-0 neon-focus-ring ${
                      activeFilter === 'live'
                        ? 'bg-[#9146FF] text-white'
                        : 'text-zinc-400 hover:text-white'
                    }`}
                  >
                    Ao Vivo ({liveStreamers.length})
                  </button>
                </div>
              </div>
            </div>

            {filteredStreamers.length === 0 ? (
              <div className="rounded-2xl bg-[#12121A] border border-white/10 p-10 text-center">
                <Tv2 className="w-8 h-8 text-[#A970FF] mx-auto mb-3" aria-hidden="true" />
                <p className="text-base font-semibold text-white">
                  Nenhum streamer encontrado com este filtro
                </p>
                <p className="text-sm text-zinc-400 mt-1 mb-5">
                  Experimenta limpar a pesquisa ou adicionar um novo canal à tua lista.
                </p>
                <div className="flex flex-wrap items-center justify-center gap-3">
                  {(searchQuery || activeFilter !== 'all') && (
                    <button
                      type="button"
                      onClick={() => {
                        setSearchQuery('');
                        setActiveFilter('all');
                      }}
                      className="min-h-[40px] px-4 py-2 rounded-xl border border-white/15 bg-white/5 hover:bg-white/10 text-sm font-medium text-white transition-colors whitespace-nowrap neon-focus-ring"
                    >
                      Mostrar Todos
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={() => setIsAddStreamerOpen(true)}
                    className="min-h-[40px] px-5 py-2 rounded-xl bg-[#9146FF] hover:bg-[#7D2AE8] text-white text-sm font-semibold transition-colors whitespace-nowrap neon-focus-ring"
                  >
                    Adicionar Streamer
                  </button>
                </div>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {filteredStreamers.map((streamer) => (
                  <StreamerCard
                    key={streamer.id}
                    streamer={streamer}
                    onToggleFavorite={handleToggleFavorite}
                    onToggleLive={handleToggleLive}
                    onSetFeatured={handleSetFeatured}
                    onRemove={handleRemoveStreamer}
                  />
                ))}
              </div>
            )}
          </motion.section>

          {/* Section: Momentos Épicos */}
          <EpicClipsSection
            clips={clips}
            onOpenAddClip={() => setIsAddClipOpen(true)}
            onRemoveClip={handleRemoveClip}
          />

          {/* Section: Ranking Pessoal */}
          <PersonalRanking
            streamers={streamers}
            onAdjustHours={handleAdjustHours}
          />
        </main>

        {/* Clean Footer */}
        <footer className="relative z-10 border-t border-white/10 mt-16">
          <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-zinc-500">
            <p>Streamers que Acompanho — As lives que nunca perco.</p>
            <button
              type="button"
              onClick={handleResetDefaults}
              className="inline-flex items-center gap-1.5 text-zinc-400 hover:text-white transition-colors py-1.5 px-2 rounded-lg neon-focus-ring"
            >
              <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Repor lista inicial</span>
            </button>
          </div>
        </footer>

        {/* Modals */}
        <AddStreamerModal
          isOpen={isAddStreamerOpen}
          onClose={() => setIsAddStreamerOpen(false)}
          onAdd={handleAddStreamer}
        />

        <AddClipModal
          isOpen={isAddClipOpen}
          streamers={streamers}
          onClose={() => setIsAddClipOpen(false)}
          onAddClip={handleAddClip}
        />
      </div>
    </MotionConfig>
  );
}
