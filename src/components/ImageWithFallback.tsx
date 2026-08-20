import React, { useState, useEffect } from 'react';
import { PartyPopper } from 'lucide-react';

interface ImageWithFallbackProps extends React.ImgHTMLAttributes<HTMLImageElement> {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
  priority?: boolean;
}

const FILENAME_MAP: Record<string, { webp: string; png: string; remote: string; blur?: string }> = {
  'fut-sabao-2': {
    webp: '/images/fut-sabao-2.webp',
    png: '/images/fut-sabao-2.png',
    remote: 'https://i.postimg.cc/YqwdxLp2/fut-sabao-2.png',
    blur: 'data:image/webp;base64,UklGRsgAAABXRUJQVlA4ILwAAAAwBgCdASoUABoAPzmCt1QvKCUjMBgMAeAnCWwAnTlBUp4qCNUdUApInrT8lm+05CNYd8rGT4UQ94xEAP3haPPlp3nXfUsxghUjdPuJNWFj8oh9dec1fWx8dgFVjwgZmjRD4mEVU6tCKZqmY4ueaJSPudCPulmKX5GY/6yyqdUZQW5dXsq67QZ9mMotLhYfU63nCxD3lB1JqCRnfJBNTcNRA38otSBpUdydNMx4PcRP/YIDFyvpMGkqgSUAAA=='
  },
  'pula-pula-jasmine': {
    webp: '/images/pula-pula-jasmine.webp',
    png: '/images/pula-pula-jasmine.png',
    remote: 'https://i.postimg.cc/rFLf9RqJ/pula-pula-jasmine.png'
  },
  'pula-pula': {
    webp: '/images/pula-pula.webp',
    png: '/images/pula-pula.png',
    remote: 'https://i.postimg.cc/xjmsH3V7/pula-pula.png'
  },
  'balao-inflavel-3': {
    webp: '/images/balao-inflavel-3.webp',
    png: '/images/balao-inflavel-3.png',
    remote: 'https://i.postimg.cc/rsgMQXRH/balao-inflavel-3.png'
  },
  'inflavel-2': {
    webp: '/images/inflavel-2.webp',
    png: '/images/inflavel-2.png',
    remote: 'https://i.postimg.cc/mgLVvxzV/inflavel-2.png',
    blur: 'data:image/webp;base64,UklGRtoAAABXRUJQVlA4IM4AAAAwBQCdASoUABkAPzmSv1mvKaajqAgB4CcJbACsOUDgIAaItrOmTu3tezdQ+n3ijXBLIAD+jPD1kdV7Ftl4uUNo+bA2u/kPPYLK2xjnr17nwkifNAVE4e7ZeHUOXQTWtte37fRwztc1GPSPf7NaUbkljHaMePEzlfzsVRekIFlLQYOC30R2fG1+/0F8fyLq8Ihkkkmv9Xpql9qc3gLkVzCFkGlQ8td0yCfnmb6WT6aZTiuFqcRYjXqVAyQG5/k695tooY+eC8QlTJOBu8AAAA=='
  },
  'tYch6MzV': {
    webp: '/images/inflavel-2.webp',
    png: '/images/inflavel-2.png',
    remote: 'https://i.postimg.cc/mgLVvxzV/inflavel-2.png',
    blur: 'data:image/webp;base64,UklGRtoAAABXRUJQVlA4IM4AAAAwBQCdASoUABkAPzmSv1mvKaajqAgB4CcJbACsOUDgIAaItrOmTu3tezdQ+n3ijXBLIAD+jPD1kdV7Ftl4uUNo+bA2u/kPPYLK2xjnr17nwkifNAVE4e7ZeHUOXQTWtte37fRwztc1GPSPf7NaUbkljHaMePEzlfzsVRekIFlLQYOC30R2fG1+/0F8fyLq8Ihkkkmv9Xpql9qc3gLkVzCFkGlQ8td0yCfnmb6WT6aZTiuFqcRYjXqVAyQG5/k695tooY+eC8QlTJOBu8AAAA=='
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

export const ImageWithFallback: React.FC<ImageWithFallbackProps> = ({
  src,
  alt,
  className = '',
  fallbackTitle,
  priority = false,
  ...props
}) => {
  const [hasError, setHasError] = useState(false);
  const [useRemoteFallback, setUseRemoteFallback] = useState(false);

  // Match key
  const matchEntry = Object.entries(FILENAME_MAP).find(([key]) => src.includes(key));
  const mapping = matchEntry ? matchEntry[1] : null;

  useEffect(() => {
    setHasError(false);
    setUseRemoteFallback(false);
  }, [src]);

  const handleError = () => {
    if (!useRemoteFallback && mapping?.remote) {
      setUseRemoteFallback(true);
    } else {
      setHasError(true);
    }
  };

  const primaryWebp = mapping ? mapping.webp : (src.endsWith('.webp') ? src : src.replace(/\.(png|jpg|jpeg)$/, '.webp'));
  const fallbackPng = mapping ? mapping.png : (src.endsWith('.png') ? src : src.replace(/\.webp$/, '.png'));
  const activeImgSrc = useRemoteFallback && mapping?.remote ? mapping.remote : (mapping ? mapping.webp : src);

  return (
    <div
      className={`relative overflow-hidden ${className}`}
      style={mapping?.blur ? { backgroundImage: `url(${mapping.blur})`, backgroundSize: 'cover', backgroundPosition: 'center' } : undefined}
    >
      {!hasError ? (
        <picture className="w-full h-full block" style={{ width: '100%', height: '100%', display: 'block' }}>
          {!useRemoteFallback && (
            <>
              <source srcSet={primaryWebp} type="image/webp" />
              <source srcSet={fallbackPng} type="image/png" />
            </>
          )}
          <img
            src={activeImgSrc}
            alt={alt}
            referrerPolicy="no-referrer"
            loading={priority ? 'eager' : 'lazy'}
            decoding={priority ? 'auto' : 'async'}
            {...(priority ? { fetchPriority: 'high' } : {})}
            onError={handleError}
            className={`w-full h-full object-cover block ${props.className || ''}`}
            style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
            {...props}
          />
        </picture>
      ) : (
        <div className="w-full h-full min-h-[200px] flex flex-col items-center justify-center p-6 text-center bg-gradient-to-br from-amber-500/10 via-rose-500/10 to-sky-500/15 border-2 border-dashed border-amber-300 rounded-2xl">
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


