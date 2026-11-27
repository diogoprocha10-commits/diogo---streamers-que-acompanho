import { useState, type FormEvent } from 'react';
import { X } from 'lucide-react';
import { EpicClip, Streamer } from '../types/streaming';

interface AddClipModalProps {
  isOpen: boolean;
  streamers: Streamer[];
  onClose: () => void;
  onAddClip: (clip: EpicClip) => void;
}

const CLIP_THUMBNAILS = [
  '/src/assets/images/clip_epic_clutch_1795790152661.jpg',
  '/src/assets/images/clip_epic_variety_1795790154087.jpg',
  '/src/assets/images/stream_spotlight_marco_1795790152197.jpg',
];

export function AddClipModal({
  isOpen,
  streamers,
  onClose,
  onAddClip,
}: AddClipModalProps) {
  const [title, setTitle] = useState('');
  const [streamerId, setStreamerId] = useState(streamers[0]?.id ?? '');
  const [game, setGame] = useState('');
  const [duration, setDuration] = useState('0:45');
  const [clipUrl, setClipUrl] = useState('');
  const [notes, setNotes] = useState('');
  const [error, setError] = useState('');

  if (!isOpen) return null;

  const selectedStreamer =
    streamers.find((s) => s.id === streamerId) ?? streamers[0];

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!title.trim()) {
      setError('Escreve um título para este momento épico.');
      return;
    }
    if (!selectedStreamer) {
      setError('Adiciona primeiro um streamer para associar o clip.');
      return;
    }

    const nowLabel = new Intl.DateTimeFormat('pt-PT', {
      month: 'short',
      year: 'numeric',
    }).format(new Date());

    const newClip: EpicClip = {
      id: `clip-${Date.now()}`,
      title: title.trim(),
      streamerId: selectedStreamer.id,
      streamerName: selectedStreamer.name,
      streamerUsername: selectedStreamer.username,
      game: game.trim() || selectedStreamer.category,
      duration: duration.trim() || '0:30',
      dateLabel: nowLabel,
      clipUrl:
        clipUrl.trim() ||
        `${selectedStreamer.channelUrl.replace(/\/$/, '')}/clips`,
      thumbnailUrl:
        CLIP_THUMBNAILS[Math.floor(Math.random() * CLIP_THUMBNAILS.length)],
      notes: notes.trim(),
    };

    onAddClip(newClip);
    setTitle('');
    setGame('');
    setDuration('0:45');
    setClipUrl('');
    setNotes('');
    setError('');
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="add-clip-title"
    >
      <div className="w-full max-w-lg rounded-2xl bg-[#12121A] border border-white/15 shadow-2xl overflow-hidden max-h-[90vh] flex flex-col">
        <div className="px-6 py-5 border-b border-white/10 flex items-center justify-between gap-4">
          <div>
            <h2 id="add-clip-title" className="text-xl font-bold text-white">
              Guardar Momento Épico
            </h2>
            <p className="text-xs text-zinc-400 mt-0.5">
              Adiciona um clip memorável ao teu arquivo pessoal.
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Fechar janela"
            className="w-10 h-10 rounded-xl border border-white/10 bg-white/5 hover:bg-white/10 flex items-center justify-center text-zinc-300 hover:text-white transition-colors neon-focus-ring"
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-4 overflow-y-auto">
          {error && (
            <div className="p-3 rounded-xl bg-[#E11D48]/15 border border-[#E11D48]/40 text-xs text-[#FB7185]">
              {error}
            </div>
          )}

          <div>
            <label htmlFor="clip-title" className="block text-xs font-medium text-zinc-300 mb-1.5">
              Título do Momento
            </label>
            <input
              id="clip-title"
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Ex: Ace incrível no último mapa"
              className="w-full h-11 px-3.5 rounded-xl bg-[#09090D] border border-white/15 text-sm text-white placeholder:text-zinc-500 neon-focus-ring"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="clip-streamer" className="block text-xs font-medium text-zinc-300 mb-1.5">
                Streamer
              </label>
              <select
                id="clip-streamer"
                value={selectedStreamer?.id ?? ''}
                onChange={(e) => setStreamerId(e.target.value)}
                className="w-full h-11 px-3.5 rounded-xl bg-[#09090D] border border-white/15 text-sm text-white neon-focus-ring"
              >
                {streamers.map((s) => (
                  <option key={s.id} value={s.id}>
                    {s.name} (@{s.username})
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="clip-duration" className="block text-xs font-medium text-zinc-300 mb-1.5">
                Duração
              </label>
              <input
                id="clip-duration"
                type="text"
                value={duration}
                onChange={(e) => setDuration(e.target.value)}
                placeholder="0:45"
                className="w-full h-11 px-3.5 rounded-xl bg-[#09090D] border border-white/15 text-sm font-mono text-white placeholder:text-zinc-500 neon-focus-ring"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="clip-game" className="block text-xs font-medium text-zinc-300 mb-1.5">
                Jogo / Categoria
              </label>
              <input
                id="clip-game"
                type="text"
                value={game}
                onChange={(e) => setGame(e.target.value)}
                placeholder="Ex: Valorant, Just Chatting"
                className="w-full h-11 px-3.5 rounded-xl bg-[#09090D] border border-white/15 text-sm text-white placeholder:text-zinc-500 neon-focus-ring"
              />
            </div>

            <div>
              <label htmlFor="clip-url" className="block text-xs font-medium text-zinc-300 mb-1.5">
                Link do Clip (opcional)
              </label>
              <input
                id="clip-url"
                type="url"
                value={clipUrl}
                onChange={(e) => setClipUrl(e.target.value)}
                placeholder="https://clips.twitch.tv/..."
                className="w-full h-11 px-3.5 rounded-xl bg-[#09090D] border border-white/15 text-sm text-white placeholder:text-zinc-500 neon-focus-ring"
              />
            </div>
          </div>

          <div>
            <label htmlFor="clip-notes" className="block text-xs font-medium text-zinc-300 mb-1.5">
              Nota pessoal (opcional)
            </label>
            <textarea
              id="clip-notes"
              rows={2}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Porque é que este momento foi épico?"
              className="w-full p-3.5 rounded-xl bg-[#09090D] border border-white/15 text-sm text-white placeholder:text-zinc-500 neon-focus-ring resize-none"
            />
          </div>

          <div className="pt-4 border-t border-white/10 flex items-center justify-end gap-3">
            <button
              type="button"
              onClick={onClose}
              className="min-h-[42px] px-4 py-2 rounded-xl border border-white/10 bg-white/5 hover:bg-white/10 text-sm font-medium text-zinc-300 transition-colors whitespace-nowrap neon-focus-ring"
            >
              Cancelar
            </button>
            <button
              type="submit"
              className="min-h-[42px] px-5 py-2 rounded-xl bg-[#9146FF] hover:bg-[#7D2AE8] text-white text-sm font-semibold transition-colors whitespace-nowrap neon-focus-ring"
            >
              Guardar Clip
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
