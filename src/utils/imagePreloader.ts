// Image Preloader Utility for JK Locações
// Warms up browser HTTP and memory cache for all key assets instantly

const ALL_ASSET_URLS = [
  'https://i.postimg.cc/YqwdxLp2/fut-sabao-2.png',
  'https://i.postimg.cc/xjmsH3V7/pula-pula.png',
  'https://i.postimg.cc/ncY0SVzr/edpaco-kids-1.png',
  'https://i.postimg.cc/TYqCN2wV/espaco-kids-2.png',
  'https://i.postimg.cc/mgLVvxzV/inflavel-2.png',
  'https://i.postimg.cc/2SkTspbP/jk-01.png',
  'https://i.postimg.cc/c4NFctdF/proprietarios.png'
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
