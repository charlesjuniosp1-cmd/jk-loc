// Image Preloader Utility for JK Locações
// Warms up browser HTTP and memory cache for all key assets instantly

const ALL_ASSET_URLS = [
  '/images/fut-sabao-2.webp',
  '/images/pula-pula.webp',
  '/images/edpaco-kids-1.webp',
  '/images/espaco-kids-2.webp',
  '/images/inflavel-2.webp',
  '/images/jk-01.webp',
  '/images/proprietarios.webp',
  '/images/balao-inflavel-3.webp',
  '/images/pula-pula-jasmine.webp',
  '/images/espaco-kids-3.webp',
];

export const loadedImageUrls = new Set<string>();

export const preloadAllImages = () => {
  if (typeof window === 'undefined') return;

  ALL_ASSET_URLS.forEach((url) => {
    if (loadedImageUrls.has(url)) return;

    const img = new Image();
    img.src = url;
    img.decode?.()
      .then(() => {
        loadedImageUrls.add(url);
      })
      .catch(() => {
        img.onload = () => {
          loadedImageUrls.add(url);
        };
      });
  });
};
