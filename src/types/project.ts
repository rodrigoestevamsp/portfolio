export type ProjectCategory = 'branding' | 'digital'
export type ProjectMediaType = 'gif' | 'video'
export type CaseBlockLayout = 'full' | 'split' | 'text' | 'feature' | 'feature-reverse' | 'billboard' | 'overlay' | 'overlay-reverse' | 'key-problems' | 'results' | 'video-full' | 'video-duo' | 'video-duo-reverse'

export interface CaseBlockStat {
  value: string        // e.g. "30+ sites", "12.58%"
  description: string  // short explanation on the right
}

export interface CaseBlockColumn {
  icon: 'brand' | 'digital' | 'scale' | 'strategy' | 'system' | 'motion'
  title: string
  items: string[]
}

export interface CaseBlockMedia {
  imageUrl: string        // static image or poster for video/gif
  mediaUrl?: string       // gif or video file (overrides imageUrl for playback)
  type?: ProjectMediaType
  mobileUrl?: string      // lighter video for screens up to 809px
  alt?: string
}

export interface CaseBlock {
  layout: CaseBlockLayout
  media?: CaseBlockMedia
  media2?: CaseBlockMedia
  text?: string
  label?: string
  columns?: CaseBlockColumn[]
  stats?: CaseBlockStat[]
}

export interface Project {
  slug: string
  title: string
  headline?: string       // case page title — falls back to title
  category: ProjectCategory
  year: number
  imageUrl: string        // homepage card thumbnail (3:2, 1800×1200)
  heroImageUrl?: string   // case page hero (16:9, 3200×1800) — falls back to imageUrl
  caseImageUrl?: string
  description: string
  featured?: boolean
  mediaType?: ProjectMediaType
  mediaUrl?: string
  blocks?: CaseBlock[]
}
