'use client'

import { useRef } from 'react'
import { motion, useInView, useReducedMotion } from 'framer-motion'
import { EASE_MASK } from '@/lib/constants'
import styles from './MaskReveal.module.css'

interface MaskRevealProps {
  children: React.ReactNode
  className?: string
  /** seconds */
  duration?: number
  delay?: number
  /** how far above the bottom of the viewport the frame's top must be to start, in % */
  offset?: number
}

/**
 * Wipes media in from top to bottom while the content settles from 1.3× to 1×.
 * Same mechanics as the Metalab case pages: clip-path on the frame and scale on the
 * inner layer, run once when the frame's top enters the viewport.
 * The frame shows the surface colour until the media has painted.
 */
export default function MaskReveal({ children, className, duration = 1, delay = 0, offset = 12 }: MaskRevealProps) {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, margin: `0px 0px ${-offset}% 0px` })
  const reduce = useReducedMotion()

  const transition = { duration, delay, ease: EASE_MASK }

  return (
    // The observed element is never clipped, so the observer sees its real box.
    <div ref={ref} className={className ? `${styles.root} ${className}` : styles.root}>
      <motion.div
        className={styles.frame}
        initial={reduce ? false : { clipPath: 'inset(0% 0% 100% 0%)' }}
        animate={inView || reduce ? { clipPath: 'inset(0% 0% 0% 0%)' } : undefined}
        transition={transition}
      >
        <motion.div
          className={styles.scale}
          initial={reduce ? false : { scale: 1.3 }}
          animate={inView || reduce ? { scale: 1 } : undefined}
          transition={transition}
        >
          {children}
        </motion.div>
      </motion.div>
    </div>
  )
}
