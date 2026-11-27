'use client'

import { useCallback, useRef, useState } from 'react'
import {
  motion,
  useInView,
  useReducedMotion,
  useMotionValue,
  useSpring,
  useVelocity,
  useTransform,
} from 'framer-motion'
import Image from 'next/image'
import styles from './Hero.module.css'
import { EASE_OUT } from '@/lib/constants'
import LiquidName from './LiquidName'

const SPRING = { stiffness: 180, damping: 22, mass: 0.4 }

interface HeroProps {
  /**
   * 'image'  — cursor-follow photo + muted color (portfolio home)
   * 'liquid' — the letters ripple like liquid around the cursor (splash)
   */
  hover?: 'image' | 'liquid'
}

export default function Hero({ hover = 'image' }: HeroProps) {
  const hoverEffect = hover === 'image'
  const ref = useRef<HTMLDivElement>(null)
  const nameRef = useRef<HTMLDivElement>(null)
  const [entered, setEntered] = useState(false)
  const [liquidReady, setLiquidReady] = useState(false)
  const onLiquidReady = useCallback((ready: boolean) => setLiquidReady(ready), [])
  const isInView = useInView(ref, { once: true, margin: '0px' })
  const prefersReducedMotion = useReducedMotion()
  const [hovered, setHovered] = useState(false)

  const rawX = useMotionValue(0)
  const rawY = useMotionValue(0)
  const x = useSpring(rawX, SPRING)
  const y = useSpring(rawY, SPRING)
  const vx = useVelocity(x)
  const vy = useVelocity(y)
  const skewX = useTransform(vx, [-1200, 1200], [-18, 18])
  const skewY = useTransform(vy, [-1200, 1200], [-6, 6])

  function onMouseMove(e: React.MouseEvent<HTMLDivElement>) {
    const rect = e.currentTarget.closest('section')!.getBoundingClientRect()
    rawX.set(e.clientX - rect.left)
    rawY.set(e.clientY - rect.top)
  }

  return (
    <section className={styles.hero} ref={ref}>

      {/* ── Name with clip reveal ── */}
      <div
        ref={nameRef}
        className={`${styles.nameWrapper} ${hoverEffect ? styles.hoverable : ''} ${liquidReady ? styles.liquidActive : ''}`}
        onMouseEnter={hoverEffect ? () => setHovered(true) : undefined}
        onMouseLeave={hoverEffect ? () => setHovered(false) : undefined}
        onMouseMove={hoverEffect ? onMouseMove : undefined}
      >
        {['rodrigo', 'estevam'].map((word, i) => (
          <span key={word} className={styles.clipMask}>
            <motion.span
              className={styles.nameWord}
              data-liquid-word
              initial={prefersReducedMotion ? false : { y: 300 }}
              animate={isInView ? { y: 0 } : { y: 300 }}
              transition={{ duration: 0.9, ease: EASE_OUT, delay: 0.2 + i * 0.12 }}
              // the hidden-state animation (y: 300) also "completes"; only y: 0 counts as entered
              onAnimationComplete={i === 1 ? (def: { y?: number }) => { if (def.y === 0) setEntered(true) } : undefined}
            >
              {word}
            </motion.span>
          </span>
        ))}

        {hover === 'liquid' && (
          <LiquidName targetRef={nameRef} active={entered || !!prefersReducedMotion} onReady={onLiquidReady} />
        )}

        {/* ── Cursor-follow image ── */}
        {hoverEffect && (
        <motion.div
          className={styles.cursorImage}
          style={{ x, y, skewX, skewY }}
          animate={{ opacity: hovered ? 1 : 0, scale: hovered ? 1 : 0.85 }}
          transition={{ opacity: { duration: 0.2 }, scale: { duration: 0.3, ease: EASE_OUT } }}
          aria-hidden
        >
          <Image
            src="/images/profile.jpg"
            alt="Rodrigo Estevam"
            fill
            style={{ objectFit: 'cover' }}
            sizes="320px"
          />
        </motion.div>
        )}
      </div>

    </section>
  )
}
