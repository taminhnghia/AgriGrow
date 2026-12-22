import React, { useState } from 'react';
import { Sprout } from 'lucide-react';
import { MEDIA_ALT, MEDIA_ASSETS, MediaKey } from '../../data/assets';

interface MediaFrameProps {
  mediaKey: MediaKey;
  alt?: string;
  aspectClass?: string;
  className?: string;
  imgClassName?: string;
  loading?: 'lazy' | 'eager';
  fetchPriority?: 'high' | 'low' | 'auto';
}

export const MediaFrame: React.FC<MediaFrameProps> = ({
  mediaKey,
  alt,
  aspectClass = 'aspect-[4/3]',
  className = '',
  imgClassName = '',
  loading = 'lazy',
  fetchPriority = 'auto',
}) => {
  const [failed, setFailed] = useState(false);
  const src = MEDIA_ASSETS[mediaKey];

  return (
    <div
      className={`relative overflow-hidden bg-[#EFF1E8] ${aspectClass} ${className}`}
    >
      {!failed ? (
        <img
          src={src}
          alt={alt || MEDIA_ALT[mediaKey]}
          loading={loading}
          decoding="async"
          fetchPriority={fetchPriority}
          referrerPolicy="no-referrer"
          onError={() => setFailed(true)}
          className={`h-full w-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${imgClassName}`}
        />
      ) : (
        <div className="flex h-full w-full flex-col items-center justify-center gap-2 bg-[#E8EDE1] p-4 text-center text-[#174D35]">
          <Sprout className="h-8 w-8 opacity-70" />
          <span className="text-xs font-medium">{alt || MEDIA_ALT[mediaKey]}</span>
        </div>
      )}
    </div>
  );
};
