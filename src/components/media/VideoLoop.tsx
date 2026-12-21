'use client'

import { useEffect, useRef, useState } from 'react'
import Image from 'next/image'
import { useReducedMotion } from 'framer-motion'
import styles from './VideoLoop.module.css'

interface VideoLoopProps {
  src: string
  /** Lighter file for screens up to 809px wide */
  mobileSrc?: string
  /** Shown before the video plays, and instead of it with reduced motion */
  poster: string
  alt: string
  sizes?: string
  className?: string
}

const MOBILE_QUERY = '(max-width: 809px)'

/**
 * Muted looping video that only costs bandwidth near the viewport:
 * - the source is attached ~1200px before the video scrolls in and removed again once it is far away;
 * - it plays only while visible;
 * - it fades in over the poster on its first painted frame.
 * With prefers-reduced-motion, the poster stays and the video never loads.
 */
export default function VideoLoop({ src, mobileSrc, poster, alt, sizes = '100vw', className }: VideoLoopProps) {
  const rootRef = useRef<HTMLDivElement>(null)
  const videoRef = useRef<HTMLVideoElement>(null)
  const [playing, setPlaying] = useState(false)
  const reduce = useReducedMotion()

  useEffect(() => {
    const root = rootRef.current
    const video = videoRef.current
    if (!root || !video || reduce) return

    const pick = () => (mobileSrc && window.matchMedia(MOBILE_QUERY).matches ? mobileSrc : src)

    const unload = () => {
      video.pause()
      if (video.getAttribute('src')) {
        video.removeAttribute('src')
        video.load()
      }
      setPlaying(false)
    }

    // Load / unload band
    const near = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          if (!video.getAttribute('src')) {
            video.src = pick()
            video.load()
          }
        } else {
          unload()
        }
      },
      { rootMargin: '1200px 0px 1200px 0px' },
    )

    // Play / pause band
    const visible = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          if (!video.getAttribute('src')) video.src = pick()
          video.play().catch(() => {})
        } else {
          video.pause()
        }
      },
      { threshold: 0.01 },
    )

    near.observe(root)
    visible.observe(root)
    return () => {
      near.disconnect()
      visible.disconnect()
      unload()
    }
  }, [src, mobileSrc, reduce])

  return (
    <div ref={rootRef} className={className ? `${styles.root} ${className}` : styles.root}>
      <Image src={poster} alt={alt} fill sizes={sizes} className={styles.poster} />
      {!reduce && (
        <video
          ref={videoRef}
          className={styles.video}
          data-playing={playing || undefined}
          muted
          loop
          playsInline
          preload="none"
          aria-hidden
          onTimeUpdate={(e) => {
            if (!playing && e.currentTarget.currentTime > 0) setPlaying(true)
          }}
        />
      )}
    </div>
  )
}
