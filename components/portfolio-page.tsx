'use client'

import { useCallback, useEffect, useState, type MouseEvent } from 'react'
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

const SECTION_IDS = [
  'home',
  'about',
  'skills',
  'projects',
  'learning',
  'timeline',
  'contact',
] as const

type SectionId = (typeof SECTION_IDS)[number]

function isSectionId(value: string): value is SectionId {
  return SECTION_IDS.some((section) => section === value)
}

function sectionFromHash(hash: string): SectionId {
  const section = hash.slice(1)
  return isSectionId(section) ? section : 'home'
}

export function PortfolioPage() {
  const [active, setActive] = useState<SectionId>('home')

  const navigateToSection = useCallback((section: string) => {
    if (!isSectionId(section)) return

    const url = `${window.location.pathname}${window.location.search}#${section}`
    if (window.location.hash !== `#${section}`) {
      window.history.pushState(null, '', url)
    }

    setActive(section)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }, [])

  useEffect(() => {
    const syncWithHash = () => setActive(sectionFromHash(window.location.hash))

    syncWithHash()
    window.addEventListener('popstate', syncWithHash)
    window.addEventListener('hashchange', syncWithHash)
    return () => {
      window.removeEventListener('popstate', syncWithHash)
      window.removeEventListener('hashchange', syncWithHash)
    }
  }, [])

  const handleMainClick = (event: MouseEvent<HTMLElement>) => {
    if (
      event.button !== 0 ||
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey
    ) {
      return
    }

    if (!(event.target instanceof Element)) return

    const anchor = event.target.closest<HTMLAnchorElement>('a[href^="#"]')
    const section = anchor?.getAttribute('href')?.slice(1)
    if (!section || !isSectionId(section)) return

    event.preventDefault()
    navigateToSection(section)
  }

  const section = {
    home: <Hero />,
    about: <AboutSection />,
    skills: <SkillsSection />,
    projects: <ProjectsSection />,
    learning: <LearningSection />,
    timeline: <TimelineSection />,
    contact: <ContactSection />,
  }[active]

  return (
    <>
      <SiteBackground />
      <Navbar active={active} onNavigate={navigateToSection} />
      <main onClickCapture={handleMainClick}>{section}</main>
      <SiteFooter />
    </>
  )
}
