import { useEffect, useState } from 'react';
import { Clock } from 'lucide-react';

export function PortugalClock() {
  const [now, setNow] = useState<Date>(() => new Date());

  useEffect(() => {
    const interval = window.setInterval(() => {
      setNow(new Date());
    }, 1000);
    return () => window.clearInterval(interval);
  }, []);

  const timeFormatted = new Intl.DateTimeFormat('pt-PT', {
    timeZone: 'Europe/Lisbon',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: false,
  }).format(now);

  const dateFormatted = new Intl.DateTimeFormat('pt-PT', {
    timeZone: 'Europe/Lisbon',
    weekday: 'short',
    day: '2-digit',
    month: 'short',
  }).format(now);

  return (
    <div
      className="bg-[#12121A] border border-white/10 rounded-2xl px-5 py-4 flex items-center justify-between gap-5 shrink-0"
      aria-label="Relógio com a hora de Portugal"
    >
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-xl bg-[#9146FF]/15 border border-[#9146FF]/30 flex items-center justify-center shrink-0">
          <Clock className="w-5 h-5 text-[#00E5FF]" aria-hidden="true" />
        </div>
        <div>
          <p className="text-xs font-medium text-zinc-400">Hora de Portugal (Lisboa)</p>
          <p className="text-xs text-zinc-500 capitalize mt-0.5">{dateFormatted}</p>
        </div>
      </div>

      <time
        dateTime={now.toISOString()}
        className="font-mono text-2xl sm:text-3xl font-semibold tracking-tight text-white tabular-nums"
      >
        {timeFormatted}
      </time>
    </div>
  );
}
