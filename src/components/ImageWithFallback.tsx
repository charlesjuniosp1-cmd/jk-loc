import React, { useState, useEffect } from 'react';
import { PartyPopper } from 'lucide-react';
import { loadedImageUrls } from '../utils/imagePreloader';

interface ImageWithFallbackProps extends React.ImgHTMLAttributes<HTMLImageElement> {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
  priority?: boolean;
}

export const ImageWithFallback: React.FC<ImageWithFallbackProps> = ({
  src,
  alt,
  className = '',
  fallbackTitle,
  priority = false,
  ...props
}) => {
  const [currentSrcIndex, setCurrentSrcIndex] = useState(0);
  const [hasError, setHasError] = useState(false);

  // Extract Imgur or Postimages ID if applicable
  const extractImgurId = (url: string): string | null => {
    if (!url) return null;
    const match = url.match(/imgur\.com\/(?:a\/|gallery\/)?([a-zA-Z0-9]+)/);
    return match ? match[1] : null;
  };

  const imgurId = extractImgurId(src);

  // Map filename or postimg url to local optimized webp and png assets
  const FILENAME_MAP: Record<string, { webp: string; png: string; remote: string }> = {
    'fut-sabao-2': {
      webp: '/images/fut-sabao-2.webp',
      png: '/images/fut-sabao-2.png',
      remote: 'https://i.postimg.cc/YqwdxLp2/fut-sabao-2.png'
    },
    'pula-pula': {
      webp: '/images/pula-pula.webp',
      png: '/images/pula-pula.png',
      remote: 'https://i.postimg.cc/xjmsH3V7/pula-pula.png'
    },
    'pula-pula-jasmine': {
      webp: '/images/pula-pula-jasmine.webp',
      png: '/images/pula-pula-jasmine.png',
      remote: 'https://i.postimg.cc/rFLf9RqJ/pula-pula-jasmine.png'
    },
    'balao-inflavel-3': {
      webp: '/images/balao-inflavel-3.webp',
      png: '/images/balao-inflavel-3.png',
      remote: 'https://i.postimg.cc/rsgMQXRH/balao-inflavel-3.png'
    },
    'inflavel-2': {
      webp: '/images/inflavel-2.webp',
      png: '/images/inflavel-2.png',
      remote: 'https://i.postimg.cc/mgLVvxzV/inflavel-2.png'
    },
    'edpaco-kids-1': {
      webp: '/images/edpaco-kids-1.webp',
      png: '/images/edpaco-kids-1.png',
      remote: 'https://i.postimg.cc/ncY0SVzr/edpaco-kids-1.png'
    },
    'espaco-kids-2': {
      webp: '/images/espaco-kids-2.webp',
      png: '/images/espaco-kids-2.png',
      remote: 'https://i.postimg.cc/TYqCN2wV/espaco-kids-2.png'
    },
    'espaco-kids-3': {
      webp: '/images/espaco-kids-3.webp',
      png: '/images/espaco-kids-3.png',
      remote: 'https://i.postimg.cc/vZYXJRgL/espaco-kids-3.png'
    },
    'jk-01': {
      webp: '/images/jk-01.webp',
      png: '/images/jk-01.png',
      remote: 'https://i.postimg.cc/2SkTspbP/jk-01.png'
    },
    'proprietarios': {
      webp: '/images/proprietarios.webp',
      png: '/images/proprietarios.png',
      remote: 'https://i.postimg.cc/c4NFctdF/proprietarios.png'
    }
  };

  // Generate fallback sources list
  const sources: string[] = React.useMemo(() => {
    for (const [key, mapping] of Object.entries(FILENAME_MAP)) {
      if (src.includes(key)) {
        return [mapping.webp, mapping.png, mapping.remote];
      }
    }

    if (src.startsWith('/images/')) {
      const pngFallback = src.replace(/\.webp$/, '.png');
      return [src, pngFallback];
    }

    return [src];
  }, [src]);

  const currentSrc = sources[currentSrcIndex] || src;
  const isAlreadyLoaded = loadedImageUrls.has(currentSrc);
  const [isLoaded, setIsLoaded] = useState(isAlreadyLoaded || priority);

  // Sync state if src changes
  useEffect(() => {
    setCurrentSrcIndex(0);
    setHasError(false);
    if (loadedImageUrls.has(currentSrc) || priority) {
      setIsLoaded(true);
    }
  }, [src, currentSrc, priority]);

  const handleError = () => {
    if (currentSrcIndex < sources.length - 1) {
      setCurrentSrcIndex(prev => prev + 1);
    } else {
      setHasError(true);
      setIsLoaded(true);
    }
  };

  const handleLoad = () => {
    loadedImageUrls.add(currentSrc);
    setIsLoaded(true);
  };

  return (
    <div className={`relative overflow-hidden bg-slate-100 ${className}`}>
      {/* Lightweight skeleton shimmer when loading */}
      {!isLoaded && !hasError && (
        <div className="absolute inset-0 bg-gradient-to-r from-amber-100/50 via-rose-50/70 to-amber-100/50 animate-pulse" />
      )}

      {!hasError ? (
        <img
          src={currentSrc}
          alt={alt}
          referrerPolicy="no-referrer"
          loading={priority ? 'eager' : 'lazy'}
          decoding="async"
          {...(priority ? { fetchPriority: 'high' } : {})}
          onLoad={handleLoad}
          onError={handleError}
          className={`w-full h-full object-cover transition-opacity duration-300 ${
            isLoaded ? 'opacity-100' : 'opacity-0'
          } ${props.className || ''}`}
          {...props}
        />
      ) : (
        <div className="w-full h-full min-h-[220px] flex flex-col items-center justify-center p-6 text-center bg-gradient-to-br from-amber-500/10 via-rose-500/10 to-sky-500/15 border-2 border-dashed border-amber-300 rounded-2xl">
          <div className="w-14 h-14 rounded-2xl bg-amber-500 text-white flex items-center justify-center shadow-lg shadow-amber-500/20 mb-3">
            <PartyPopper className="w-7 h-7" />
          </div>
          <p className="font-heading text-lg font-bold text-slate-800 mb-1">
            {fallbackTitle || alt || 'JK Locações de Brinquedos'}
          </p>
          <p className="text-xs text-slate-600 max-w-xs mb-3">
            Diversão garantida com qualidade e segurança em Manaus AM!
          </p>
          <span className="inline-flex items-center gap-1 text-[11px] font-bold text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-full border border-emerald-200">
            🎈 Diversão e Segurança em Manaus
          </span>
        </div>
      )}
    </div>
  );
};

