import { useState } from 'react';
import { Tv2 } from 'lucide-react';

interface AvatarWithFallbackProps {
  src?: string;
  alt: string;
  name: string;
  className?: string;
}

export function AvatarWithFallback({
  src,
  alt,
  name,
  className = 'w-14 h-14',
}: AvatarWithFallbackProps) {
  const [hasError, setHasError] = useState(false);

  const initials = name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? '')
    .join('');

  if (!src || hasError) {
    return (
      <div
        className={`${className} rounded-xl bg-gradient-to-br from-[#9146FF]/35 via-[#1B1B28] to-[#00E5FF]/25 border border-white/10 flex items-center justify-center shrink-0 select-none`}
        aria-label={alt}
      >
        {initials ? (
          <span className="font-display font-bold text-white tracking-tight text-base">
            {initials}
          </span>
        ) : (
          <Tv2 className="w-5 h-5 text-[#A970FF]" aria-hidden="true" />
        )}
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={`${className} rounded-xl object-cover border border-white/10 shrink-0 bg-[#14141F]`}
    />
  );
}

interface MediaThumbnailProps {
  src?: string;
  alt: string;
  title: string;
  className?: string;
}

export function MediaThumbnail({
  src,
  alt,
  title,
  className = 'w-full h-full',
}: MediaThumbnailProps) {
  const [hasError, setHasError] = useState(false);

  if (!src || hasError) {
    return (
      <div
        className={`${className} bg-gradient-to-br from-[#1B1330] via-[#101018] to-[#0B1D2C] flex flex-col items-center justify-center p-6 text-center`}
      >
        <Tv2 className="w-8 h-8 text-[#A970FF] mb-2" aria-hidden="true" />
        <span className="text-sm font-medium text-zinc-300 line-clamp-2 max-w-[24ch]">
          {title}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={`${className} object-cover bg-[#12121A]`}
    />
  );
}
