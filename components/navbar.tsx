'use client'

import { ArrowUpRight, Menu, X } from 'lucide-react'
import { useEffect, useState, type MouseEvent } from 'react'
import { PROFILE } from '@/lib/portfolio-data'
import { cn } from '@/lib/utils'

const LINKS = [
  { href: '#home', label: 'Home' },
  { href: '#about', label: 'About' },
  { href: '#skills', label: 'Skills' },
  { href: '#projects', label: 'Projects' },
  { href: '#learning', label: 'Learning' },
  { href: '#timeline', label: 'Activities' },
]

function navigateOnClick(
  event: MouseEvent<HTMLAnchorElement>,
  section: string,
  onNavigate: (section: string) => void,
) {
  if (
    event.button !== 0 ||
    event.metaKey ||
    event.ctrlKey ||
    event.shiftKey ||
    event.altKey
  ) {
    return
  }

  event.preventDefault()
  onNavigate(section)
}

export function Navbar({
  active,
  onNavigate,
}: {
  active: string
  onNavigate: (section: string) => void
}) {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 20)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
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
          onClick={(event) => navigateOnClick(event, 'home', onNavigate)}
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
              onClick={(event) =>
                navigateOnClick(event, link.href.slice(1), onNavigate)
              }
            >
              {link.label}
            </a>
          ))}
          <a
            className="nav-contact"
            href="#contact"
            onClick={(event) => navigateOnClick(event, 'contact', onNavigate)}
          >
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
              onClick={(event) => {
                if (
                  event.button !== 0 ||
                  event.metaKey ||
                  event.ctrlKey ||
                  event.shiftKey ||
                  event.altKey
                ) {
                  return
                }

                event.preventDefault()
                setOpen(false)
                onNavigate(link.href.slice(1))
              }}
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
