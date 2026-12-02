import { AboutSection } from '@/components/about-section'
import { ContactSection } from '@/components/contact-section'
import { Hero } from '@/components/hero'
import { LearningSection } from '@/components/learning-section'
import { Navbar } from '@/components/navbar'
import { ProjectsSection } from '@/components/projects-section'
import { SiteBackground } from '@/components/site-background'
import { SiteFooter } from '@/components/site-footer'
import { SkillsSection } from '@/components/skills-section'
import { TimelineSection } from '@/components/timeline-section'

export default function Page() {
  return (
    <>
      <SiteBackground />
      <Navbar />
      <main>
        <Hero />
        <AboutSection />
        <SkillsSection />
        <ProjectsSection />
        <LearningSection />
        <TimelineSection />
        <ContactSection />
      </main>
      <SiteFooter />
    </>
  )
}
