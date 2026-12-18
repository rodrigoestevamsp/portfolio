import Hero from '@/components/hero/Hero'
import ProjectGrid from '@/components/projects/ProjectGrid'

export default function HomePage() {
  return (
    <main>
      <Hero hover="liquid" />
      <ProjectGrid />
    </main>
  )
}
