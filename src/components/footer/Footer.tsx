'use client'

import { motion } from 'framer-motion'
import { EASE_OUT } from '@/lib/constants'
import styles from './Footer.module.css'

export default function Footer() {
  return (
    <footer className={styles.footer}>
      {/* CTA section */}
      <motion.div
        className={styles.cta}
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '0px' }}
        transition={{ duration: 0.7, ease: EASE_OUT }}
      >
        <p className={styles.ctaEyebrow}>let&apos;s work</p>
        <h2 className={styles.ctaHeading}>
          <span className={styles.ctaLeft}>together.</span>
        </h2>
        <a href="mailto:rodrigogavea@gmail.com" className={styles.ctaButton}>
          Say hi
        </a>
      </motion.div>

      {/* Bottom bar */}
      <div className={styles.bottom}>
        <p className={styles.copy}>
          © {new Date().getFullYear()} — all rights reserved
        </p>
      </div>
    </footer>
  )
}
