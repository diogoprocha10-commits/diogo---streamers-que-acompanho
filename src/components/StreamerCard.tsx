import { Crown, ExternalLink, Power, Radio, Star, Trash2 } from 'lucide-react';
import { Streamer } from '../types/streaming';
import { AvatarWithFallback } from './AvatarWithFallback';

interface StreamerCardProps {
  streamer: Streamer;
  onToggleFavorite: (id: string) => void;
  onToggleLive: (id: string) => void;
  onSetFeatured: (id: string) => void;
  onRemove: (id: string) => void;
}

export function StreamerCard({
  streamer,
  onToggleFavorite,
  onToggleLive,
  onSetFeatured,
  onRemove,
}: StreamerCardProps) {
  return (
    <article
      className={`stream-card-glow rounded-2xl bg-[#12121A] border p-6 flex flex-col justify-between gap-5 ${
        streamer.isFeatured
          ? 'border-[#9146FF]/50'
          : 'border-white/10'
      }`}
    >
      <div>
        {/* Top Row: Identity + Live Indicator */}
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-center gap-3.5 min-w-0">
            <AvatarWithFallback
              src={streamer.avatarUrl}
              alt={`Foto de perfil de ${streamer.name}`}
              name={streamer.name}
              className="w-14 h-14"
            />
            <div className="min-w-0">
              <div className="flex items-center gap-2">
                <h3 className="text-lg font-bold text-white tracking-tight truncate">
                  {streamer.name}
                </h3>
                {streamer.isFeatured && (
                  <Crown
                    className="w-4 h-4 text-[#00E5FF] shrink-0"
                    aria-label="Streamer em destaque"
                  />
                )}
              </div>
              <p className="text-xs font-mono text-[#A970FF] truncate mt-0.5">
                @{streamer.username}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => onToggleLive(streamer.id)}
            title="Clica para alternar entre AO VIVO e OFFLINE"
            className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-semibold tracking-wide transition-colors min-h-[34px] whitespace-nowrap shrink-0 neon-focus-ring ${
              streamer.isLive
                ? 'bg-[#E11D48]/15 text-[#FB7185] border border-[#E11D48]/40 hover:bg-[#E11D48]/25'
                : 'bg-white/5 text-zinc-400 border border-white/10 hover:text-zinc-200'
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

        {/* Description */}
        <p className="mt-4 text-sm leading-relaxed text-zinc-300 line-clamp-3">
          {streamer.description}
        </p>

        {/* Unboxed Metadata */}
        <div className="mt-4 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs text-zinc-400">
          <span className="text-zinc-200 font-medium">{streamer.platform}</span>
          <span aria-hidden="true">·</span>
          <span className="truncate max-w-[200px]">{streamer.category}</span>
          <span aria-hidden="true">·</span>
          <span className="font-mono tabular-nums">{streamer.hoursWatched}h</span>
        </div>
      </div>

      {/* Actions Footer */}
      <div className="pt-4 border-t border-white/10 flex items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => onToggleFavorite(streamer.id)}
            aria-label={
              streamer.isFavorite
                ? `Desmarcar ${streamer.name} como favorito`
                : `Marcar ${streamer.name} como favorito`
            }
            aria-pressed={streamer.isFavorite}
            className={`min-h-[40px] px-3 rounded-xl border inline-flex items-center gap-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 neon-focus-ring ${
              streamer.isFavorite
                ? 'bg-[#9146FF]/15 border-[#9146FF]/45 text-white hover:bg-[#9146FF]/25'
                : 'bg-white/5 border-white/10 text-zinc-300 hover:bg-white/10 hover:text-white'
            }`}
          >
            <Star
              className={`w-3.5 h-3.5 ${
                streamer.isFavorite ? 'fill-[#00E5FF] text-[#00E5FF]' : 'text-zinc-400'
              }`}
              aria-hidden="true"
            />
            <span>{streamer.isFavorite ? 'Favorito' : 'Favoritar'}</span>
          </button>

          {!streamer.isFeatured && (
            <button
              type="button"
              onClick={() => onSetFeatured(streamer.id)}
              title="Definir como streamer principal em destaque"
              className="min-h-[40px] px-3 rounded-xl border border-white/10 bg-white/5 hover:bg-white/10 text-xs font-medium text-zinc-300 hover:text-white transition-colors whitespace-nowrap shrink-0 neon-focus-ring"
            >
              Destacar
            </button>
          )}

          <button
            type="button"
            onClick={() => onRemove(streamer.id)}
            aria-label={`Remover ${streamer.name} da lista`}
            title="Remover streamer"
            className="min-h-[40px] w-10 rounded-xl border border-white/10 bg-white/5 hover:bg-[#E11D48]/15 hover:border-[#E11D48]/40 text-zinc-400 hover:text-[#FB7185] flex items-center justify-center transition-colors shrink-0 neon-focus-ring"
          >
            <Trash2 className="w-4 h-4" aria-hidden="true" />
          </button>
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
    </article>
  );
}
