import { useState } from 'react';
import { ImageOff } from 'lucide-react';

interface PortfolioImageProps {
  src: string;
  alt: string;
  title?: string;
  className?: string;
  imgClassName?: string;
  priority?: boolean;
}

export function PortfolioImage({
  src,
  alt,
  title,
  className = '',
  imgClassName = '',
  priority = false,
}: PortfolioImageProps) {
  const [hasError, setHasError] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);

  if (hasError) {
    return (
      <div
        className={`relative flex flex-col items-center justify-center overflow-hidden bg-gradient-to-br from-zinc-100 via-zinc-200 to-zinc-100 dark:from-zinc-900 dark:via-zinc-800 dark:to-zinc-900 p-6 text-center ${className}`}
        role="img"
        aria-label={alt}
      >
        <div className="mb-3 flex h-11 w-11 items-center justify-center rounded-xl border border-zinc-300/70 bg-white/80 text-zinc-500 dark:border-zinc-700 dark:bg-zinc-900/80 dark:text-zinc-400">
          <ImageOff className="h-5 w-5" aria-hidden="true" />
        </div>
        {title ? (
          <p className="font-display text-sm font-semibold text-zinc-700 dark:text-zinc-300">
            {title}
          </p>
        ) : null}
        <p className="mt-1 max-w-xs text-xs text-zinc-500 dark:text-zinc-400">
          Pratinjau visual sedang disiapkan
        </p>
      </div>
    );
  }

  return (
    <div
      className={`relative overflow-hidden bg-zinc-200 dark:bg-zinc-800 ${className}`}
    >
      <img
        src={src}
        alt={alt}
        referrerPolicy="no-referrer"
        loading={priority ? 'eager' : 'lazy'}
        onLoad={() => setIsLoaded(true)}
        onError={() => setHasError(true)}
        className={`h-full w-full object-cover transition-opacity duration-500 ${
          isLoaded ? 'opacity-100' : 'opacity-0'
        } ${imgClassName}`}
      />
    </div>
  );
}
