'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { ToothSilhouette } from './ToothSilhouette';

interface PhotoSlotProps {
  src?: string;
  alt: string;
  placeholderLabel?: string;
  sizes: string;
  preload?: boolean;
  className?: string;
  imageClassName?: string;
  style?: React.CSSProperties;
  showLabelWhenEmpty?: boolean;
}

/**
 * Renders a real clinic image via next/image when `src` is provided,
 * falling back cleanly to the minimalist tooth silhouette placeholder
 * when `src` is empty or fails to load.
 */
export function PhotoSlot({
  src,
  alt,
  placeholderLabel = 'PHOTO',
  sizes,
  preload = false,
  className = '',
  imageClassName = 'object-cover',
  style,
  showLabelWhenEmpty = true,
}: PhotoSlotProps) {
  const [hasError, setHasError] = useState(false);
  const trimmedSrc = src?.trim() ?? '';
  const showImage = Boolean(trimmedSrc) && !hasError;

  return (
    <div className={className} style={style}>
      {showImage ? (
        <Image
          src={trimmedSrc}
          alt={alt}
          fill
          sizes={sizes}
          preload={preload ? true : undefined}
          fetchPriority={preload ? 'high' : undefined}
          loading={preload ? undefined : 'lazy'}
          className={imageClassName}
          onError={() => setHasError(true)}
        />
      ) : (
        <>
          <ToothSilhouette />
          {showLabelWhenEmpty && placeholderLabel ? (
            <span>{placeholderLabel}</span>
          ) : null}
        </>
      )}
    </div>
  );
}
