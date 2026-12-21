'use client'

import Image from 'next/image'
import { ProjectMediaType } from '@/types/project'
import VideoLoop from './VideoLoop'

interface MediaRendererProps {
  imageUrl: string
  mediaUrl?: string
  mediaType?: ProjectMediaType
  mobileUrl?: string
  alt: string
  sizes?: string
  priority?: boolean
  quality?: number
  className?: string
}

const FILL_STYLE: React.CSSProperties = {
  width: '100%',
  height: '100%',
  objectFit: 'cover',
  objectPosition: 'center',
}

export default function MediaRenderer({
  imageUrl,
  mediaUrl,
  mediaType,
  mobileUrl,
  alt,
  sizes,
  priority,
  quality,
  className,
}: MediaRendererProps) {
  if (mediaType === 'gif' && mediaUrl) {
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img
        src={mediaUrl}
        alt={alt}
        className={className}
        style={FILL_STYLE}
      />
    )
  }

  if (mediaType === 'video' && mediaUrl) {
    return (
      <VideoLoop
        src={mediaUrl}
        mobileSrc={mobileUrl}
        poster={imageUrl}
        alt={alt}
        sizes={sizes}
        className={className}
      />
    )
  }

  return (
    <Image
      src={imageUrl}
      alt={alt}
      fill
      style={{ objectFit: 'cover', objectPosition: 'center' }}
      sizes={sizes}
      priority={priority}
      quality={quality}
      className={className}
    />
  )
}
