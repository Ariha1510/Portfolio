import { ArrowDownToLine, ArrowUpRight, Mail, MapPin } from 'lucide-react'
import { PROFILE } from '@/lib/portfolio-data'
import { GithubIcon, LinkedinIcon } from '@/components/brand-icons'
import { Reveal } from '@/components/reveal'
import { SectionHeader } from '@/components/section-header'

export function ContactSection() {
  return (
    <section id="contact" className="section-shell section-block contact-section">
      <SectionHeader
        tag="Contact"
        title="Let’s start a conversation."
        description="For internship opportunities, collaborations, or a chat about my projects, feel free to reach out."
      />

      <Reveal className="contact-card">
        <div className="contact-intro">
          <span className="contact-eyebrow">
            <span className="status-dot" aria-hidden="true" />
            Open to internship opportunities
          </span>
          <h3>Have an opportunity in mind?</h3>
          <p>
            Email is the best way to get in touch. You can also find my code,
            professional profile, and resume below.
          </p>
          <a className="button button-primary contact-email" href={`mailto:${PROFILE.email}`}>
            <Mail aria-hidden="true" />
            {PROFILE.email}
            <ArrowUpRight aria-hidden="true" />
          </a>
        </div>

        <div className="contact-links">
          <a
            href={PROFILE.github}
            target="_blank"
            rel="noreferrer"
            className="contact-link"
          >
            <span className="contact-link-icon">
              <GithubIcon aria-hidden="true" />
            </span>
            <span>
              <strong>GitHub</strong>
              <small>Projects and code</small>
            </span>
            <ArrowUpRight aria-hidden="true" />
          </a>
          <a
            href={PROFILE.linkedin}
            target="_blank"
            rel="noreferrer"
            className="contact-link"
          >
            <span className="contact-link-icon">
              <LinkedinIcon aria-hidden="true" />
            </span>
            <span>
              <strong>LinkedIn</strong>
              <small>Connect professionally</small>
            </span>
            <ArrowUpRight aria-hidden="true" />
          </a>
          <a href={PROFILE.resume} download className="contact-link">
            <span className="contact-link-icon">
              <ArrowDownToLine aria-hidden="true" />
            </span>
            <span>
              <strong>Resume</strong>
              <small>Download PDF</small>
            </span>
            <ArrowDownToLine aria-hidden="true" />
          </a>
          <div className="contact-location">
            <MapPin aria-hidden="true" />
            {PROFILE.location}
          </div>
        </div>
      </Reveal>
    </section>
  )
}
