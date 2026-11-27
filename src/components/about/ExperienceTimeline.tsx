'use client'

import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { EASE_OUT } from '@/lib/constants'
import styles from './ExperienceTimeline.module.css'

interface ExperienceEntry {
  company: string
  role: string
  description: React.ReactNode
  years: string
}

function ExtLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className={styles.link}>
      {children}
    </a>
  )
}

const experience: ExperienceEntry[] = [
  {
    company: 'Decathlon',
    role: 'Product Design Manager',
    description: 'Founded the Product Design team and led the design of the new Decathlon digital experience in Latam.',
    years: '2022 — 2025',
  },
  {
    company: 'Quanto - Fintech',
    role: 'design lead',
    description: 'Led the data and B2B squad, developing new products on Brazil\'s open finance infrastructure.',
    years: '2021 — 2022',
  },
  {
    company: 'Eduk',
    role: 'senior design lead',
    description: 'Led the app & digital commerce platform.',
    years: '2019 — 2021',
  },
  {
    company: 'Geekie',
    role: 'Partner - Design Lead',
    description: 'Launched and led the design team behind Geekie One, the most successful educational product in Brazil\'s private sector.',
    years: '2016 — 2019',
  },
  {
    company: 'Ginga',
    role: 'Partner - Design Lead',
    description: 'Led the design team behind our main products, and the outsourced designers working with clients such as Walmart and Porto Seguro.',
    years: '2012 — 2015',
  },
  {
    company: 'Globo.com',
    role: 'UI/UX Designer',
    description: (
      <>
        Worked on products and helped them scale:{' '}
        <ExtLink href="https://g1.globo.com">G1</ExtLink>,{' '}
        <ExtLink href="https://ge.globo.com">GloboEsporte.com</ExtLink> and{' '}
        <ExtLink href="https://cartola.globo.com">CartolaFC</ExtLink>.
      </>
    ),
    years: '2006 — 2011',
  },
]

function Row({ entry, index }: { entry: ExperienceEntry; index: number }) {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, margin: '-60px' })

  return (
    <motion.div
      ref={ref}
      className={styles.row}
      initial={{ opacity: 0, y: 24 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, ease: EASE_OUT, delay: index * 0.06 }}
    >
      <div className={styles.colLeft}>
        <span className={styles.company}>{entry.company}</span>
        <span className={styles.role}>{entry.role}</span>
      </div>

      <p className={styles.description}>{entry.description}</p>

      <span className={styles.years}>{entry.years}</span>
    </motion.div>
  )
}

export default function ExperienceTimeline() {
  const headingRef = useRef<HTMLDivElement>(null)
  const headingInView = useInView(headingRef, { once: true, margin: '-80px' })

  return (
    <section className={styles.section}>
      <motion.div
        ref={headingRef}
        className={styles.heading}
        initial={{ opacity: 0, y: 32 }}
        animate={headingInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.8, ease: EASE_OUT }}
      >
        my experience
      </motion.div>

      <div className={styles.list}>
        {experience.map((entry, i) => (
          <Row key={entry.company} entry={entry} index={i} />
        ))}
        <div className={styles.dividerBottom} />
      </div>
    </section>
  )
}
