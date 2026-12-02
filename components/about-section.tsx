import { ArrowUpRight, GraduationCap, UserRound } from 'lucide-react'
import { PROFILE } from '@/lib/portfolio-data'
import { Reveal } from '@/components/reveal'
import { SectionHeader } from '@/components/section-header'

export function AboutSection() {
  return (
    <section id="about" className="section-shell section-block">
      <SectionHeader
        tag="About"
        title="A practical approach to learning."
        description="I enjoy taking an idea from a real-world problem through to a working application."
      />

      <div className="about-grid">
        <Reveal className="content-card education-card">
          <div className="card-icon">
            <GraduationCap aria-hidden="true" />
          </div>
          <p className="card-kicker">Education</p>
          <h3>{PROFILE.institution}</h3>
          <p className="education-degree">{PROFILE.degree}</p>
          <div className="education-facts">
            <span>Expected graduation · {PROFILE.expectedGraduation}</span>
            <span>
              Cumulative GPA · <strong>{PROFILE.cgpa}</strong>
            </span>
          </div>
          <p className="card-copy">
            Studying computer science fundamentals while applying them in
            hands-on projects—from database-backed applications to tools
            exploring AI.
          </p>
        </Reveal>

        <Reveal delay={100} className="content-card about-note">
          <div className="card-icon card-icon-cyan">
            <UserRound aria-hidden="true" />
          </div>
          <p className="card-kicker">How I work</p>
          <h3>Build, learn, improve.</h3>
          <p className="card-copy">
            I like working across the stack, understanding how the pieces fit
            together, and refining an idea through implementation. Projects are
            where I practice new concepts and learn to make software more
            useful and dependable.
          </p>
          <a className="text-link" href="#projects">
            See what I&apos;ve been building <ArrowUpRight aria-hidden="true" />
          </a>
        </Reveal>
      </div>
    </section>
  )
}
