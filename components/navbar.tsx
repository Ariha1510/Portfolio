'use client'

import { ArrowUpRight, Menu, X } from 'lucide-react'
import { useEffect, useState } from 'react'
import { PROFILE } from '@/lib/portfolio-data'
import { cn } from '@/lib/utils'

const LINKS = [
  { href: '#home', label: 'Home' },
  { href: '#about', label: 'About' },
  { href: '#skills', label: 'Skills' },
  { href: '#projects', label: 'Projects' },
  { href: '#timeline', label: 'Activities' },
]

export function Navbar() {
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('home')
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const sectionIds = [...LINKS.map((link) => link.href.slice(1)), 'contact']
    const sections = sectionIds
      .map((id) => document.getElementById(id))
      .filter((section): section is HTMLElement => section !== null)
    const observer = new IntersectionObserver(
      (entries) => {
        const current = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0]
        if (current) setActive(current.target.id)
      },
      { rootMargin: '-20% 0px -65% 0px', threshold: [0, 0.2, 0.5, 1] },
    )
    sections.forEach((section) => observer.observe(section))

    const onScroll = () => {
      setScrolled(window.scrollY > 20)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      observer.disconnect()
      window.removeEventListener('scroll', onScroll)
    }
  }, [])

  return (
    <header
      className={cn(
        'site-header',
        scrolled && 'site-header-scrolled',
      )}
    >
      <div className="nav-container">
        <a
          href="#home"
          className="brand"
          aria-label={`${PROFILE.name}, home`}
        >
          <span className="brand-name">
            <span className="brand-first">{PROFILE.logoName}</span>
            <span className="brand-suffix">{PROFILE.logoSuffix}</span>
          </span>
        </a>

        <nav className="desktop-nav" aria-label="Main navigation">
          {LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className={cn(
                'nav-link',
                active === link.href.slice(1)
                  ? 'nav-link-active'
                  : undefined,
              )}
              aria-current={active === link.href.slice(1) ? 'location' : undefined}
            >
              {link.label}
            </a>
          ))}
          <a className="nav-contact" href="#contact">
            Let&apos;s talk <ArrowUpRight aria-hidden="true" size={15} />
          </a>
        </nav>

        <div className="mobile-controls">
          <button
            type="button"
            className="menu-toggle"
            aria-label={open ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={open}
            aria-controls="mobile-navigation"
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
          </button>
        </div>
      </div>

      <div
        id="mobile-navigation"
        className={cn(
          'mobile-menu',
          open && 'mobile-menu-open',
        )}
        aria-hidden={!open}
      >
        <nav aria-label="Mobile navigation">
          {[...LINKS, { href: '#contact', label: 'Contact' }].map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className={cn(
                'mobile-nav-link',
                active === link.href.slice(1)
                  ? 'mobile-nav-link-active'
                  : undefined,
              )}
              tabIndex={open ? undefined : -1}
            >
              {link.label}
            </a>
          ))}
        </nav>
      </div>
    </header>
  )
}
