import { ExternalLink, Film, Plus, Trash2 } from 'lucide-react';
import { EpicClip } from '../types/streaming';
import { MediaThumbnail } from './AvatarWithFallback';

interface EpicClipsSectionProps {
  clips: EpicClip[];
  onOpenAddClip: () => void;
  onRemoveClip: (id: string) => void;
}

export function EpicClipsSection({
  clips,
  onOpenAddClip,
  onRemoveClip,
}: EpicClipsSectionProps) {
  return (
    <section id="momentos-epicos" aria-labelledby="clips-heading" className="scroll-mt-24">
      <div className="flex flex-wrap items-end justify-between gap-4 mb-6">
        <div>
          <div className="flex items-center gap-2 text-xs font-medium text-[#A970FF] mb-1.5">
            <Film className="w-4 h-4" aria-hidden="true" />
            <span>Arquivo Pessoal</span>
          </div>
          <h2 id="clips-heading" className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
            Momentos Épicos
          </h2>
          <p className="text-sm text-zinc-400 mt-1">
            Guarda os melhores clips, clutches e momentos inesquecíveis das lives.
          </p>
        </div>

        <button
          type="button"
          onClick={onOpenAddClip}
          className="min-h-[42px] px-4 py-2 rounded-xl bg-white/5 hover:bg-[#9146FF]/20 border border-white/15 hover:border-[#9146FF]/50 text-sm font-semibold text-white inline-flex items-center gap-2 transition-colors whitespace-nowrap shrink-0 neon-focus-ring"
        >
          <Plus className="w-4 h-4 text-[#00E5FF]" aria-hidden="true" />
          <span>Guardar Clip</span>
        </button>
      </div>

      {clips.length === 0 ? (
        <div className="rounded-2xl bg-[#12121A] border border-white/10 p-10 text-center">
          <p className="text-base font-semibold text-white">Ainda não tens clips guardados</p>
          <p className="text-sm text-zinc-400 mt-1 mb-5">
            Adiciona o primeiro momento épico dos teus streamers favoritos para rever mais tarde.
          </p>
          <button
            type="button"
            onClick={onOpenAddClip}
            className="min-h-[42px] px-5 py-2.5 rounded-xl bg-[#9146FF] hover:bg-[#7D2AE8] text-white text-sm font-semibold inline-flex items-center gap-2 transition-colors whitespace-nowrap neon-focus-ring"
          >
            <Plus className="w-4 h-4" aria-hidden="true" />
            <span>Guardar Primeiro Clip</span>
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {clips.map((clip) => (
            <article
              key={clip.id}
              className="stream-card-glow rounded-2xl bg-[#12121A] border border-white/10 overflow-hidden flex flex-col justify-between"
            >
              <div>
                <div className="relative aspect-video bg-[#0B0B10] overflow-hidden">
                  <MediaThumbnail
                    src={clip.thumbnailUrl}
                    alt={`Thumbnail do clip ${clip.title}`}
                    title={clip.title}
                    className="w-full h-full"
                  />
                  <div
                    className="absolute inset-0 bg-gradient-to-t from-[#09090D]/90 via-transparent to-transparent"
                    aria-hidden="true"
                  />
                  <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between text-xs font-mono text-zinc-200">
                    <span>@{clip.streamerUsername}</span>
                    <span className="tabular-nums text-[#00E5FF]">{clip.duration}</span>
                  </div>
                </div>

                <div className="p-5">
                  <h3 className="text-base font-bold text-white leading-snug line-clamp-2">
                    {clip.title}
                  </h3>

                  <div className="mt-2 flex flex-wrap items-center gap-2 text-xs text-zinc-400">
                    <span className="text-zinc-200 font-medium">{clip.streamerName}</span>
                    <span aria-hidden="true">·</span>
                    <span>{clip.game}</span>
                    <span aria-hidden="true">·</span>
                    <span>{clip.dateLabel}</span>
                  </div>

                  {clip.notes && (
                    <p className="mt-3 text-sm text-zinc-400 leading-relaxed line-clamp-2">
                      {clip.notes}
                    </p>
                  )}
                </div>
              </div>

              <div className="px-5 pb-5 pt-3 border-t border-white/10 flex items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={() => onRemoveClip(clip.id)}
                  aria-label={`Remover clip ${clip.title}`}
                  className="min-h-[38px] px-3 rounded-lg border border-white/10 bg-white/5 hover:bg-[#E11D48]/15 hover:border-[#E11D48]/40 text-xs text-zinc-400 hover:text-[#FB7185] inline-flex items-center gap-1.5 transition-colors whitespace-nowrap shrink-0 neon-focus-ring"
                >
                  <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Remover</span>
                </button>

                <a
                  href={clip.clipUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-h-[38px] px-4 rounded-lg bg-[#9146FF]/20 hover:bg-[#9146FF] border border-[#9146FF]/45 text-xs font-semibold text-white inline-flex items-center gap-1.5 transition-colors whitespace-nowrap shrink-0 neon-focus-ring"
                >
                  <span>Ver Clip</span>
                  <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              </div>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}
