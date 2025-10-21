// Image optimization utilities
export const preloadImage = (src: string): Promise<void> => {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => resolve();
    img.onerror = reject;
    img.src = src;
  });
};

export const preloadImages = async (sources: string[]): Promise<void> => {
  try {
    await Promise.all(sources.map(preloadImage));
  } catch (error) {
    console.warn('Some images failed to preload:', error);
  }
};

// Generate responsive image srcset
export const generateSrcSet = (baseSrc: string, sizes: number[] = [400, 800, 1200]): string => {
  return sizes.map(size => `${baseSrc}?w=${size} ${size}w`).join(', ');
};

// Optimize image loading with WebP support
export const getOptimizedImageSrc = (src: string, width?: number): string => {
  const supportsWebP = () => {
    const canvas = document.createElement('canvas');
    return canvas.toDataURL('image/webp').indexOf('data:image/webp') === 0;
  };

  if (supportsWebP()) {
    const webpSrc = src.replace(/\.(jpg|jpeg|png)$/i, '.webp');
    return width ? `${webpSrc}?w=${width}` : webpSrc;
  }
  
  return width ? `${src}?w=${width}` : src;
};