import { Crown, ExternalLink, Radio, Star, Power } from 'lucide-react';
import { Streamer } from '../types/streaming';
import { AvatarWithFallback, MediaThumbnail } from './AvatarWithFallback';

interface FeaturedSpotlightProps {
  streamer: Streamer;
  rankPosition: number;
  onToggleFavorite: (id: string) => void;
  onToggleLive: (id: string) => void;
}

export function FeaturedSpotlight({
  streamer,
  rankPosition,
  onToggleFavorite,
  onToggleLive,
}: FeaturedSpotlightProps) {
  return (
    <section
      aria-labelledby="featured-streamer-heading"
      className="relative rounded-2xl bg-[#12121A] border border-[#9146FF]/35 overflow-hidden shadow-[0_20px_60px_-25px_rgba(145,70,255,0.4)]"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
        {/* Visual Stage */}
        <div className="lg:col-span-6 relative min-h-[260px] lg:min-h-[340px] overflow-hidden bg-[#0E0E15]">
          <MediaThumbnail
            src={streamer.bannerUrl || streamer.avatarUrl}
            alt={`Ambiente de transmissão de ${streamer.name}`}
            title={streamer.name}
            className="w-full h-full lg:h-full object-cover"
          />
          <div
            className="absolute inset-0 bg-gradient-to-t from-[#09090D] via-[#09090D]/35 to-transparent"
            aria-hidden="true"
          />
          <div className="absolute bottom-5 left-6 right-6 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2 text-xs font-medium text-zinc-200">
              <Crown className="w-4 h-4 text-[#00E5FF]" aria-hidden="true" />
              <span>Streamer Favorito em Destaque</span>
              <span aria-hidden="true" className="text-zinc-500">·</span>
              <span className="text-zinc-300">{streamer.platform}</span>
            </div>

            <button
              type="button"
              onClick={() => onToggleLive(streamer.id)}
              title="Alternar estado da live"
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold tracking-wide transition-colors min-h-[36px] whitespace-nowrap shrink-0 neon-focus-ring ${
                streamer.isLive
                  ? 'bg-[#E11D48] text-white hover:bg-[#BE123C]'
                  : 'bg-zinc-900/90 text-zinc-300 border border-white/15 hover:text-white'
              }`}
            >
              {streamer.isLive ? (
                <>
                  <Radio className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>AO VIVO</span>
                </>
              ) : (
                <>
                  <Power className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>OFFLINE</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* Content Details */}
        <div className="lg:col-span-6 p-6 sm:p-8 flex flex-col justify-between gap-6">
          <div>
            <div className="flex items-start justify-between gap-4">
              <div className="flex items-center gap-4 min-w-0">
                <AvatarWithFallback
                  src={streamer.avatarUrl}
                  alt={`Avatar de ${streamer.name}`}
                  name={streamer.name}
                  className="w-16 h-16"
                />
                <div className="min-w-0">
                  <h2
                    id="featured-streamer-heading"
                    className="text-2xl sm:text-3xl font-bold text-white tracking-tight truncate"
                  >
                    {streamer.name}
                  </h2>
                  <p className="text-sm font-mono text-[#A970FF] truncate mt-0.5">
                    @{streamer.username}
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => onToggleFavorite(streamer.id)}
                aria-label={
                  streamer.isFavorite
                    ? `Remover ${streamer.name} dos favoritos`
                    : `Adicionar ${streamer.name} aos favoritos`
                }
                aria-pressed={streamer.isFavorite}
                className={`min-h-[42px] min-w-[42px] px-3 rounded-xl border flex items-center justify-center gap-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 neon-focus-ring ${
                  streamer.isFavorite
                    ? 'bg-[#9146FF]/20 border-[#9146FF]/60 text-white hover:bg-[#9146FF]/30'
                    : 'bg-white/5 border-white/10 text-zinc-300 hover:bg-white/10 hover:text-white'
                }`}
              >
                <Star
                  className={`w-4 h-4 ${
                    streamer.isFavorite ? 'fill-[#00E5FF] text-[#00E5FF]' : 'text-zinc-400'
                  }`}
                  aria-hidden="true"
                />
                <span className="hidden sm:inline">
                  {streamer.isFavorite ? 'Favorito' : 'Favoritar'}
                </span>
              </button>
            </div>

            <p className="mt-5 text-[15px] leading-relaxed text-zinc-300">
              {streamer.description}
            </p>

            {/* Unboxed Metadata Line */}
            <div className="mt-5 pt-5 border-t border-white/10 flex flex-wrap items-center gap-x-3 gap-y-1.5 text-xs text-zinc-400">
              <span className="text-zinc-200 font-medium">{streamer.category}</span>
              <span aria-hidden="true">·</span>
              <span className="font-mono tabular-nums text-zinc-300">
                {streamer.hoursWatched}h acompanhadas
              </span>
              <span aria-hidden="true">·</span>
              <span className="font-mono tabular-nums text-[#00E5FF]">
                #{rankPosition} no teu ranking
              </span>
              <span aria-hidden="true">·</span>
              <span>{streamer.scheduleNote}</span>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
            <span className="text-xs text-zinc-400">
              Canal principal na <strong className="text-zinc-200 font-semibold">{streamer.platform}</strong>
            </span>

            <a
              href={streamer.channelUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-5 py-2.5 min-h-[42px] rounded-xl bg-[#9146FF] hover:bg-[#7D2AE8] text-white text-sm font-semibold transition-colors whitespace-nowrap shrink-0 neon-focus-ring shadow-[0_6px_20px_-6px_rgba(145,70,255,0.65)]"
            >
              <span>Ver Canal</span>
              <ExternalLink className="w-4 h-4" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
