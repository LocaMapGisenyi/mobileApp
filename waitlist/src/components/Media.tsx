import { useState } from 'react';

type Props = {
  src: string;
  alt: string;
  fallback?: string;
  className?: string;
  loading?: 'eager' | 'lazy';
  fetchPriority?: 'high' | 'low' | 'auto';
};

export function Media({
  src,
  alt,
  fallback = '/gisenyi-header.png',
  className = '',
  loading = 'lazy',
  fetchPriority,
}: Props) {
  const [currentSrc, setCurrentSrc] = useState(src);
  const [isFallback, setIsFallback] = useState(false);

  return (
    <img
      className={`${className} ${isFallback ? 'is-fallback' : ''}`.trim()}
      src={currentSrc}
      alt={alt}
      loading={loading}
      decoding="async"
      fetchPriority={fetchPriority}
      onError={() => {
        if (currentSrc !== fallback) {
          setCurrentSrc(fallback);
          setIsFallback(true);
        }
      }}
    />
  );
}
