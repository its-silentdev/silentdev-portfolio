import React, { useState } from 'react';
import { Box } from 'lucide-react';

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
  style?: React.CSSProperties;
  loading?: 'eager' | 'lazy';
  fallbackTitle?: string;
  decorative?: boolean;
}

export function ResilientImage({
  src,
  alt,
  className = '',
  style,
  loading = 'eager',
  fallbackTitle,
  decorative = false,
}: ResilientImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    if (decorative) {
      return null;
    }
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center gap-2 bg-gradient-to-br from-[#16181D] via-[#101216] to-[#0C0C0C] text-[#D7E2EA]/70 border border-[#D7E2EA]/15 ${className}`}
        style={style}
      >
        <Box className="w-6 h-6 text-[#BBCCD7]/60" aria-hidden="true" />
        <span className="text-xs uppercase tracking-widest px-4 text-center">
          {fallbackTitle || alt}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
      style={style}
    />
  );
}
