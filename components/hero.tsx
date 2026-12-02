import { ArrowDown, ArrowRight, Download, Mail } from 'lucide-react'
import { PROFILE } from '@/lib/portfolio-data'
import { GithubIcon, LinkedinIcon } from '@/components/brand-icons'
import { Reveal } from '@/components/reveal'

export function Hero() {
  return (
    <section id="home" className="hero section-shell">
      <Reveal className="hero-copy">
        <p className="eyebrow">
          <span className="status-dot" aria-hidden="true" />
          Computer Science &amp; Engineering · VIT Bhopal
        </p>
        <h1>
          Building Practical Software Solutions <span>Through Code.</span>
        </h1>
        <p className="hero-subtitle">
          Computer Science Undergraduate <span>·</span> Full-Stack Development{' '}
          <span>·</span> AI-powered Applications
        </p>
        <p className="hero-intro">
          I&apos;m Ariha Shree, a Computer Science and Engineering undergraduate
          at VIT Bhopal. I learn by building practical
          applications—from finance and healthcare tools to rental analysis—and
          enjoy turning real problems into useful software.
        </p>

        <div className="hero-actions">
          <a className="button button-primary" href="#projects">
            View Projects <ArrowRight aria-hidden="true" size={17} />
          </a>
          <a
            className="button button-secondary"
            href={PROFILE.resume}
            download
          >
            Download Resume <Download aria-hidden="true" size={16} />
          </a>
          <a className="button button-quiet" href="#contact">
            Contact Me
          </a>
        </div>

        <div className="hero-links" aria-label="Social profiles">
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
              className="social-link"
            >
              <Icon aria-hidden="true" />
              <span>{label}</span>
            </a>
          ))}
        </div>
      </Reveal>

      <Reveal delay={120} className="hero-visual">
        <div className="profile-card">
          <div className="profile-card-top">
            <span className="profile-label">A LITTLE ABOUT ME</span>
            <span className="availability">
              <span className="status-dot" aria-hidden="true" />
              Open to internships
            </span>
          </div>
          <h2 className="profile-focus">
            Ideas into <span>working software.</span>
          </h2>
          <p className="profile-caption">
            Learning through projects, from full-stack development to
            AI-powered applications.
          </p>
          <div className="profile-divider" />
          <dl className="profile-details">
            <div>
              <dt>Studying</dt>
              <dd>B.Tech. Computer Science &amp; Engineering</dd>
            </div>
            <div>
              <dt>Based in</dt>
              <dd>{PROFILE.location}</dd>
            </div>
            <div>
              <dt>Interested in</dt>
              <dd>Full-stack software &amp; AI applications</dd>
            </div>
          </dl>
          <a className="profile-project-link" href="#projects">
            Explore selected work <ArrowDown aria-hidden="true" size={15} />
          </a>
          <span className="visual-orbit orbit-one" />
          <span className="visual-orbit orbit-two" />
        </div>
        <div className="floating-note note-top" aria-hidden="true">
          <span className="note-mark">01</span> learn by building
        </div>
        <div className="floating-note note-bottom" aria-hidden="true">
          <span className="note-mark">02</span> keep it practical
        </div>
      </Reveal>
    </section>
  )
}
