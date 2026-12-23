'use client'

import { useRef } from 'react'
import Image from 'next/image'
import { motion, useInView, useReducedMotion } from 'framer-motion'
import MediaRenderer from '@/components/media/MediaRenderer'
import MaskReveal from '@/components/motion/MaskReveal'
import { EASE_MASK } from '@/lib/constants'
import type { CaseBlockMedia } from '@/types/project'
import styles from './Billboard.module.css'

/* Decathlon lockup, 187.6 x 28 units */
const SYMBOL = 'M24.291 21.748C29.855 17.351 33.184 11.745 33.184 7.221C33.184 2.459 29.475 0 24.558 0C13.614 0 0 11.324 0 20.708C0 25.555 3.723 28 8.64 28C12.251 28 16.62 26.679 20.835 24.136L20.835 5.409C19.711 7.334 14.429 15.089 10.186 19.219C8.022 21.327 6.308 22.24 4.833 22.24C3.175 22.24 2.388 21.116 2.388 19.444C2.388 11.857 15.159 1.995 23.617 1.995C27.101 1.995 29.349 3.54 29.349 6.547C29.349 9.301 27.48 12.757 24.291 15.946Z'
const WORD = 'M56.898 23.8L70.142 23.8L70.142 19.544L61.938 19.544L61.938 15.974L69.204 15.974L69.204 12.012L61.938 12.012L61.938 8.442L70.142 8.442L70.142 4.2L56.898 4.2L56.898 23.8ZM86.578 15.358C84.66 18.41 82.798 19.684 80.404 19.684C77.296 19.684 75.49 17.5 75.49 13.706C75.49 10.108 77.156 8.316 79.718 8.316C81.412 8.316 82.812 9.072 83.246 11.592L88.286 11.592C87.74 6.79 84.674 3.808 79.774 3.808C74.09 3.808 70.352 7.826 70.352 13.986C70.352 20.188 74.09 24.192 80.236 24.192C84.254 24.192 86.984 22.512 88.79 20.244L95.664 20.244L95.664 23.8L100.676 23.8L100.676 4.2L93.564 4.2L86.578 15.358ZM95.664 16.31L91.226 16.31L95.664 9.1L95.664 16.31ZM46.146 4.2L38.782 4.2L38.782 23.8L46.146 23.8C51.984 23.8 55.75 19.95 55.75 14C55.75 8.05 51.984 4.2 46.146 4.2ZM46.076 19.544L43.822 19.544L43.822 8.442L46.076 8.442C48.988 8.442 50.626 10.5 50.626 14C50.626 17.486 48.988 19.544 46.076 19.544ZM158.524 3.808C152.602 3.808 148.626 7.826 148.626 14C148.626 20.174 152.602 24.192 158.524 24.192C164.46 24.192 168.422 20.174 168.422 14C168.422 7.826 164.46 3.808 158.524 3.808ZM158.524 19.684C155.612 19.684 153.778 17.738 153.778 14C153.778 10.262 155.612 8.316 158.524 8.316C161.45 8.316 163.27 10.262 163.27 14C163.27 17.738 161.45 19.684 158.524 19.684ZM101.936 8.442L106.878 8.442L106.878 23.8L111.918 23.8L111.918 8.442L116.86 8.442L116.86 4.2L101.936 4.2L101.936 8.442ZM181.288 4.2L181.288 14.994L174.792 4.2L169.57 4.2L169.57 23.8L174.442 23.8L174.442 12.558L181.204 23.8L186.16 23.8L186.16 4.2L181.288 4.2ZM141.486 4.2L136.446 4.2L136.446 23.8L149.088 23.8L149.088 19.558L141.486 19.558L141.486 4.2ZM129.95 11.676L123.16 11.676L123.16 4.2L118.12 4.2L118.12 23.8L123.16 23.8L123.16 15.904L129.95 15.904L129.95 23.8L134.99 23.8L134.99 4.2L129.95 4.2L129.95 11.676Z'

const OFFSET = 35 // same trigger point as the overlay block, % from the bottom of the viewport

interface BillboardProps {
  media: CaseBlockMedia
  headline: string
}

/**
 * Photo of a blank street billboard with the campaign set on it as live type and vector,
 * so both stay sharp at any size. The photo wipes in, then the headline rises word by word
 * and the logo draws from the symbol outwards. A cut-out of the lamp post sits on top, so the
 * logo passes behind it. Positions in the CSS are % of this specific photo (5440 x 3060).
 */
export default function Billboard({ media, headline }: BillboardProps) {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, margin: `0px 0px ${-OFFSET}% 0px` })
  const reduce = useReducedMotion()
  const show = inView || reduce
  const step = (delay: number, duration = 1) => ({ duration, delay, ease: EASE_MASK })

  return (
    <div ref={ref} className={styles.root}>
      <MaskReveal duration={1.3} offset={OFFSET}>
        <div className={styles.photo}>
          <MediaRenderer imageUrl={media.imageUrl} alt={media.alt ?? ''} sizes="100vw" />

          <p className={styles.headline}>
            {headline.split(' ').map((word, i) => (
              <span key={i} className={styles.mask}>
                <motion.span
                  className={styles.word}
                  initial={reduce ? false : { y: '105%' }}
                  animate={show ? { y: '0%' } : undefined}
                  transition={step(0.75 + i * 0.12)}
                >
                  {word}
                </motion.span>
              </span>
            ))}
          </p>

          <svg className={styles.logo} viewBox="0 0 187.6 28" fill="currentColor" role="img" aria-label="Decathlon">
            <motion.path
              d={SYMBOL}
              initial={reduce ? false : { opacity: 0, scale: 0.4, rotate: -90 }}
              animate={show ? { opacity: 1, scale: 1, rotate: 0 } : undefined}
              transition={step(1.35, 0.9)}
            />
            <motion.path
              d={WORD}
              initial={reduce ? false : { clipPath: 'inset(-5% 100% -5% 0%)', x: -14 }}
              animate={show ? { clipPath: 'inset(-5% 0% -5% 0%)', x: 0 } : undefined}
              transition={step(1.7, 0.9)}
            />
          </svg>

          <div className={styles.post} aria-hidden>
            <Image src="/images/projects/decathlon-brand-identity/billboard-post.png" alt="" fill unoptimized />
          </div>
        </div>
      </MaskReveal>
    </div>
  )
}
