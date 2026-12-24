'use client'

import { useEffect, useRef } from 'react'
import Link from 'next/link'
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import ScrollReveal from '@/components/motion/ScrollReveal'
import MediaRenderer from '@/components/media/MediaRenderer'
import CaseBlocks from '@/components/cases/CaseBlocks'
import type { Project } from '@/types/project'
import styles from '@/app/work/[slug]/slug.module.css'

interface CasePageTemplateProps {
  project: Project
  nextProject: Project
}

export default function CasePageTemplate({ project, nextProject }: CasePageTemplateProps) {
  const sheetRef = useRef<HTMLDivElement>(null)
  const sentinelRef = useRef<HTMLDivElement>(null)
  const reduceMotion = useReducedMotion()

  const { scrollYProgress } = useScroll({
    target: sheetRef,
    offset: ['start end', 'start start'],
  })
  const heroY = useTransform(scrollYProgress, [0, 1], ['0svh', reduceMotion ? '0svh' : '7svh'])

  useEffect(() => {
    const sentinel = sentinelRef.current
    const header = document.querySelector<HTMLElement>('[data-site-header]')
    if (!sentinel) return

    const root = document.documentElement
    const update = () => {
      const navHeight = header?.offsetHeight ?? 0
      const next = sentinel.getBoundingClientRect().top > navHeight ? 'true' : 'false'
      if (root.dataset.navTransparent !== next) root.dataset.navTransparent = next
    }
    update()
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)

    return () => {
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
      delete root.dataset.navTransparent
    }
  }, [])

  return (
    <main className={styles.page}>

      <div className={styles.heroMedia}>
        <motion.div className={styles.heroParallax} style={{ y: heroY }}>
          <MediaRenderer
            imageUrl={project.heroImageUrl ?? project.imageUrl}
            mediaUrl={project.mediaUrl}
            mediaType={project.mediaType}
            alt={project.title}
            sizes="100vw"
            priority
            quality={95}
          />
        </motion.div>
      </div>

      <div ref={sheetRef} className={styles.sheet}>
        <div ref={sentinelRef} className={styles.sheetSentinel} />
        <div className={styles.heroContent}>
          <ScrollReveal variant="subtle">
            <h1 className={styles.title}>{project.headline ?? project.title}</h1>
          </ScrollReveal>
          <ScrollReveal variant="subtle" delay={0.06}>
            <div className={styles.meta}>
              <span className={styles.category}>{project.category}</span>
              <span className={styles.separator}>—</span>
              <span className={styles.year}>{project.year}</span>
            </div>
          </ScrollReveal>
        </div>

        {/* ── Description ── */}
        <div className={styles.description}>
          <ScrollReveal variant="subtle">
            <p className={styles.descriptionText}>{project.description}</p>
          </ScrollReveal>
        </div>

        {/* ── Content blocks ── */}
        <CaseBlocks blocks={project.blocks} />

        {/* ── Next project ── */}
        <div className={styles.nextProject}>
          <ScrollReveal variant="subtle">
            <p className={styles.nextLabel}>next project</p>
          </ScrollReveal>
          <ScrollReveal variant="subtle" delay={0.06}>
            <Link href={`/work/${nextProject.slug}`} className={styles.nextLink}>
              <span className={styles.nextTitle}>{nextProject.title}</span>
              <span className={styles.nextArrow}>→</span>
            </Link>
          </ScrollReveal>
        </div>

        <div className={styles.back}>
          <Link href="/work" className={styles.backLink}>← all work</Link>
        </div>
      </div>

    </main>
  )
}
