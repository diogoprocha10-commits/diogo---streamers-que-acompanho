import { ExternalLink, Minus, Plus, Trophy } from 'lucide-react';
import { Streamer } from '../types/streaming';
import { AvatarWithFallback } from './AvatarWithFallback';

interface PersonalRankingProps {
  streamers: Streamer[];
  onAdjustHours: (id: string, delta: number) => void;
}

export function PersonalRanking({ streamers, onAdjustHours }: PersonalRankingProps) {
  const ranked = [...streamers].sort((a, b) => b.hoursWatched - a.hoursWatched);
  const maxHours = Math.max(...ranked.map((s) => s.hoursWatched), 1);

  return (
    <section id="ranking" aria-labelledby="ranking-heading" className="scroll-mt-24">
      <div className="flex flex-wrap items-end justify-between gap-4 mb-6">
        <div>
          <div className="flex items-center gap-2 text-xs font-medium text-[#00E5FF] mb-1.5">
            <Trophy className="w-4 h-4" aria-hidden="true" />
            <span>Top Pessoal</span>
          </div>
          <h2 id="ranking-heading" className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
            Ranking dos Mais Acompanhados
          </h2>
          <p className="text-sm text-zinc-400 mt-1">
            Ordenado pelas horas que já acompanhaste em direto — ajusta rapidamente sempre que vires mais uma live.
          </p>
        </div>
      </div>

      {ranked.length === 0 ? (
        <div className="rounded-2xl bg-[#12121A] border border-white/10 p-8 text-center">
          <p className="text-sm text-zinc-400">
            Adiciona pelo menos um streamer para começar a construir o teu ranking pessoal.
          </p>
        </div>
      ) : (
        <div className="rounded-2xl bg-[#12121A] border border-white/10 divide-y divide-white/10 overflow-hidden">
          {ranked.map((streamer, index) => {
            const widthPercent = Math.max(6, Math.round((streamer.hoursWatched / maxHours) * 100));
            const position = String(index + 1).padStart(2, '0');

            return (
              <div
                key={streamer.id}
                className="p-4 sm:px-6 sm:py-5 flex flex-col md:flex-row md:items-center justify-between gap-4 hover:bg-white/[0.02] transition-colors"
              >
                <div className="flex items-center gap-4 min-w-0 flex-1">
                  <span
                    className={`font-mono text-lg font-semibold tabular-nums w-8 shrink-0 ${
                      index === 0 ? 'text-[#00E5FF]' : 'text-zinc-500'
                    }`}
                  >
                    {position}
                  </span>

                  <AvatarWithFallback
                    src={streamer.avatarUrl}
                    alt={`Avatar de ${streamer.name}`}
                    name={streamer.name}
                    className="w-11 h-11"
                  />

                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-x-2.5 gap-y-0.5">
                      <span className="font-semibold text-white truncate">
                        {streamer.name}
                      </span>
                      <span className="text-xs font-mono text-[#A970FF] truncate">
                        @{streamer.username}
                      </span>
                      <span aria-hidden="true" className="text-zinc-600 text-xs">·</span>
                      <span className="text-xs text-zinc-400">{streamer.platform}</span>
                    </div>

                    {/* Visual bar */}
                    <div className="mt-2 h-1.5 w-full max-w-md rounded-full bg-white/5 overflow-hidden">
                      <div
                        className="h-full rounded-full bg-gradient-to-r from-[#9146FF] to-[#00E5FF] transition-all duration-300"
                        style={{ width: `${widthPercent}%` }}
                      />
                    </div>
                  </div>
                </div>

                <div className="flex items-center justify-between md:justify-end gap-3 shrink-0">
                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => onAdjustHours(streamer.id, -1)}
                      disabled={streamer.hoursWatched <= 0}
                      aria-label={`Remover 1 hora de ${streamer.name}`}
                      className="w-9 h-9 rounded-lg border border-white/10 bg-white/5 hover:bg-white/10 disabled:opacity-40 disabled:pointer-events-none flex items-center justify-center text-zinc-300 transition-colors neon-focus-ring"
                    >
                      <Minus className="w-3.5 h-3.5" aria-hidden="true" />
                    </button>

                    <span className="font-mono text-sm font-semibold text-white tabular-nums min-w-[74px] text-center">
                      {streamer.hoursWatched}h
                    </span>

                    <button
                      type="button"
                      onClick={() => onAdjustHours(streamer.id, 1)}
                      aria-label={`Adicionar 1 hora a ${streamer.name}`}
                      className="w-9 h-9 rounded-lg border border-white/10 bg-white/5 hover:bg-[#9146FF]/25 hover:border-[#9146FF]/50 flex items-center justify-center text-zinc-200 transition-colors neon-focus-ring"
                    >
                      <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                    </button>
                  </div>

                  <a
                    href={streamer.channelUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Abrir canal de ${streamer.name}`}
                    className="h-9 px-3 rounded-lg border border-white/10 bg-white/5 hover:bg-white/10 text-xs font-medium text-zinc-200 inline-flex items-center gap-1.5 transition-colors whitespace-nowrap shrink-0 neon-focus-ring"
                  >
                    <span>Canal</span>
                    <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </section>
  );
}
