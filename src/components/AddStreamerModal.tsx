import { useState, type FormEvent } from 'react';
import { X } from 'lucide-react';
import { Platform, Streamer } from '../types/streaming';

interface AddStreamerModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAdd: (streamer: Streamer) => void;
}

const DEFAULT_BANNERS = [
  '/src/assets/images/stream_spotlight_marco_1795790152197.jpg',
  '/src/assets/images/clip_epic_clutch_1795790152661.jpg',
  '/src/assets/images/clip_epic_variety_1795790154087.jpg',
];

function buildDefaultChannelUrl(platform: Platform, username: string): string {
  const clean = username.trim().replace(/^@/, '') || 'canal';
  if (platform === 'YouTube') return `https://www.youtube.com/@${clean}`;
  if (platform === 'Kick') return `https://kick.com/${clean}`;
  return `https://www.twitch.tv/${clean}`;
}

export function AddStreamerModal({ isOpen, onClose, onAdd }: AddStreamerModalProps) {
  const [name, setName] = useState('');
  const [username, setUsername] = useState('');
  const [platform, setPlatform] = useState<Platform>('Twitch');
  const [channelUrl, setChannelUrl] = useState('');
  const [category, setCategory] = useState('Gaming & Just Chatting');
  const [description, setDescription] = useState('');
  const [avatarUrl, setAvatarUrl] = useState('');
  const [hoursWatched, setHoursWatched] = useState('12');
  const [isLive, setIsLive] = useState(true);
  const [isFavorite, setIsFavorite] = useState(true);
  const [error, setError] = useState('');

  if (!isOpen) return null;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const cleanUsername = username.trim().replace(/^@/, '');
    const cleanName = name.trim() || cleanUsername;

    if (!cleanName || !cleanUsername) {
      setError('Indica pelo menos o nome e o username do streamer.');
      return;
    }

    const finalUrl =
      channelUrl.trim() || buildDefaultChannelUrl(platform, cleanUsername);

    const parsedHours = Math.max(0, Number.parseInt(hoursWatched, 10) || 0);

    const newStreamer: Streamer = {
      id: `${cleanUsername.toLowerCase()}-${Date.now()}`,
      name: cleanName,
      username: cleanUsername,
      description:
        description.trim() ||
        'Streamer adicionado ao meu painel pessoal para não perder nenhuma live.',
      platform,
      channelUrl: finalUrl.startsWith('http') ? finalUrl : `https://${finalUrl}`,
      avatarUrl: avatarUrl.trim(),
      bannerUrl: DEFAULT_BANNERS[Math.floor(Math.random() * DEFAULT_BANNERS.length)],
      category: category.trim() || 'Gaming & Variedade',
      isLive,
      isFavorite,
      isFeatured: false,
      hoursWatched: parsedHours,
      scheduleNote: isLive ? 'Em direto agora' : 'Horário flexível',
    };

    onAdd(newStreamer);
    setName('');
    setUsername('');
    setChannelUrl('');
    setDescription('');
    setAvatarUrl('');
    setHoursWatched('12');
    setError('');
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="add-streamer-title"
    >
      <div className="w-full max-w-lg rounded-2xl bg-[#12121A] border border-white/15 shadow-2xl overflow-hidden max-h-[90vh] flex flex-col">
        <div className="px-6 py-5 border-b border-white/10 flex items-center justify-between gap-4">
          <div>
            <h2 id="add-streamer-title" className="text-xl font-bold text-white">
              Adicionar Novo Streamer
            </h2>
            <p className="text-xs text-zinc-400 mt-0.5">
              Adiciona um canal ao teu painel pessoal de streaming.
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

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="streamer-name" className="block text-xs font-medium text-zinc-300 mb-1.5">
                Nome do Streamer
              </label>
              <input
                id="streamer-name"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Ex: RicFazeres"
                className="w-full h-11 px-3.5 rounded-xl bg-[#09090D] border border-white/15 text-sm text-white placeholder:text-zinc-500 neon-focus-ring"
              />
            </div>

            <div>
              <label htmlFor="streamer-username" className="block text-xs font-medium text-zinc-300 mb-1.5">
                Username
              </label>
              <input
                id="streamer-username"
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="Ex: ricfazeres"
                className="w-full h-11 px-3.5 rounded-xl bg-[#09090D] border border-white/15 text-sm font-mono text-white placeholder:text-zinc-500 neon-focus-ring"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="streamer-platform" className="block text-xs font-medium text-zinc-300 mb-1.5">
                Plataforma
              </label>
              <select
                id="streamer-platform"
                value={platform}
                onChange={(e) => setPlatform(e.target.value as Platform)}
                className="w-full h-11 px-3.5 rounded-xl bg-[#09090D] border border-white/15 text-sm text-white neon-focus-ring"
              >
                <option value="Twitch">Twitch</option>
                <option value="YouTube">YouTube</option>
                <option value="Kick">Kick</option>
              </select>
            </div>

            <div>
              <label htmlFor="streamer-hours" className="block text-xs font-medium text-zinc-300 mb-1.5">
                Horas acompanhadas
              </label>
              <input
                id="streamer-hours"
                type="number"
                min={0}
                value={hoursWatched}
                onChange={(e) => setHoursWatched(e.target.value)}
                className="w-full h-11 px-3.5 rounded-xl bg-[#09090D] border border-white/15 text-sm font-mono text-white neon-focus-ring"
              />
            </div>
          </div>

          <div>
            <label htmlFor="streamer-url" className="block text-xs font-medium text-zinc-300 mb-1.5">
              Link do Canal (opcional)
            </label>
            <input
              id="streamer-url"
              type="url"
              value={channelUrl}
              onChange={(e) => setChannelUrl(e.target.value)}
              placeholder={buildDefaultChannelUrl(platform, username)}
              className="w-full h-11 px-3.5 rounded-xl bg-[#09090D] border border-white/15 text-sm text-white placeholder:text-zinc-500 neon-focus-ring"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="streamer-category" className="block text-xs font-medium text-zinc-300 mb-1.5">
                Categoria / Jogos
              </label>
              <input
                id="streamer-category"
                type="text"
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                placeholder="Ex: FPS, Variety, IRL"
                className="w-full h-11 px-3.5 rounded-xl bg-[#09090D] border border-white/15 text-sm text-white placeholder:text-zinc-500 neon-focus-ring"
              />
            </div>

            <div>
              <label htmlFor="streamer-avatar" className="block text-xs font-medium text-zinc-300 mb-1.5">
                URL do Avatar (opcional)
              </label>
              <input
                id="streamer-avatar"
                type="url"
                value={avatarUrl}
                onChange={(e) => setAvatarUrl(e.target.value)}
                placeholder="Deixa vazio para usar iniciais"
                className="w-full h-11 px-3.5 rounded-xl bg-[#09090D] border border-white/15 text-sm text-white placeholder:text-zinc-500 neon-focus-ring"
              />
            </div>
          </div>

          <div>
            <label htmlFor="streamer-description" className="block text-xs font-medium text-zinc-300 mb-1.5">
              Pequena descrição
            </label>
            <textarea
              id="streamer-description"
              rows={3}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="O que mais gostas nas lives deste streamer?"
              className="w-full p-3.5 rounded-xl bg-[#09090D] border border-white/15 text-sm text-white placeholder:text-zinc-500 neon-focus-ring resize-none"
            />
          </div>

          <div className="flex flex-wrap items-center gap-6 pt-1">
            <label className="inline-flex items-center gap-2.5 text-sm text-zinc-200 cursor-pointer select-none">
              <input
                type="checkbox"
                checked={isLive}
                onChange={(e) => setIsLive(e.target.checked)}
                className="w-4 h-4 accent-[#9146FF] rounded"
              />
              <span>Está AO VIVO agora</span>
            </label>

            <label className="inline-flex items-center gap-2.5 text-sm text-zinc-200 cursor-pointer select-none">
              <input
                type="checkbox"
                checked={isFavorite}
                onChange={(e) => setIsFavorite(e.target.checked)}
                className="w-4 h-4 accent-[#00E5FF] rounded"
              />
              <span>Marcar como Favorito</span>
            </label>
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
              Adicionar Streamer
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
