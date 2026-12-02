import { ArrowUpRight, Mail } from 'lucide-react'
import { PROFILE } from '@/lib/portfolio-data'
import { GithubIcon, LinkedinIcon } from '@/components/brand-icons'

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="footer-inner">
        <p>
          © {new Date().getFullYear()}{' '}
          <span>{PROFILE.name}</span>. Designed and built with care.
        </p>
        <div className="footer-links">
          {[
            { href: PROFILE.github, icon: GithubIcon, label: 'GitHub' },
            { href: PROFILE.linkedin, icon: LinkedinIcon, label: 'LinkedIn' },
            { href: `mailto:${PROFILE.email}`, icon: Mail, label: 'Email' },
          ].map(({ href, icon: Icon, label }) => (
            <a
              key={label}
              href={href}
              target={href.startsWith('http') ? '_blank' : undefined}
              rel={href.startsWith('http') ? 'noreferrer' : undefined}
            >
              <Icon aria-hidden="true" />
              <span>{label}</span>
              <ArrowUpRight aria-hidden="true" className="footer-link-arrow" />
            </a>
          ))}
        </div>
      </div>
    </footer>
  )
}
