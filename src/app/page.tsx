'use client'

import Image from 'next/image'
import { motion } from 'framer-motion'
import styles from './about/about.module.css'
import { EASE_OUT } from '@/lib/constants'
import ExperienceTimeline from '@/components/about/ExperienceTimeline'
import Hero from '@/components/hero/Hero'

export default function SplashPage() {
  return (
    <>
    <Hero hover="liquid" />
    {/* hero already clears the nav, so no top padding here */}
    <div className={styles.page} style={{ paddingTop: 0 }}>

      {/* ── Split panel ── */}
      <main className={styles.split}>

        {/* Left: scrolling bio */}
        <div className={styles.left}>
          <div className={styles.bio}>
            <motion.p
              className={styles.bioPara}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: EASE_OUT, delay: 0.1 }}
            >
              I&apos;m a Product Design Manager with 20+ years of experience turning strategy
              into digital products that people and businesses actually use. I&apos;ve led teams
              across Brazil and Europe, where brand, product and growth meet.
            </motion.p>

            <motion.p
              className={styles.bioPara}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: EASE_OUT, delay: 0.2 }}
            >
              For me, good design comes down to clarity: knowing what matters, cutting the rest,
              and making complex systems feel effortless. I&apos;ve built design practices and
              visual languages from scratch, and shipped products used by millions.
            </motion.p>
          </div>

          <motion.div
            className={styles.links}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, ease: EASE_OUT, delay: 0.5 }}
          >
            <a href="mailto:rodrigogavea@gmail.com" className={styles.socialLink}>e-mail me</a>
            <a href="https://www.linkedin.com/in/rodrigoestevam/" target="_blank" rel="noopener noreferrer" className={styles.socialLink}>linkedin</a>
            <a href="https://www.instagram.com/rodrigoestevamm" target="_blank" rel="noopener noreferrer" className={styles.socialLink}>instagram</a>
          </motion.div>
        </div>

        {/* Right: sticky portrait panel */}
        <div className={styles.right}>
          <div className={styles.portrait}>
            <Image
              src="/images/rodrigoabout.jpg"
              alt="Rodrigo Estevam"
              fill
              style={{ objectFit: 'cover', objectPosition: 'center top' }}
              sizes="(max-width: 809px) 100vw, 52vw"
              quality={95}
              priority
            />
          </div>

          <motion.p
            className={styles.statement}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: EASE_OUT, delay: 0.3 }}
          >
            Rodrigo Estevam circa 2024 - Iceland
          </motion.p>
        </div>

      </main>

      {/* ── Experience timeline ── */}
      <ExperienceTimeline />

    </div>
    </>
  )
}
