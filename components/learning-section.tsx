import { ArrowUpRight, Compass } from 'lucide-react'
import { LEARNING_INTERESTS } from '@/lib/portfolio-data'
import { Reveal } from '@/components/reveal'
import { SectionHeader } from '@/components/section-header'

export function LearningSection() {
  return (
    <section id="exploring" className="section-shell section-block exploring-section">
      <SectionHeader
        tag="Currently exploring"
        title="What I’m learning next."
        description="Learning interests I’m actively building familiarity with—not claims of expertise."
      />

      <Reveal className="learning-panel">
        <div className="learning-intro">
          <span className="learning-icon">
            <Compass aria-hidden="true" />
          </span>
          <div>
            <p className="card-kicker">In progress</p>
            <h3>Curious by practice.</h3>
          </div>
        </div>
        <ul className="learning-list">
          {LEARNING_INTERESTS.map((interest) => (
            <li key={interest}>
              <span>{interest}</span>
              <ArrowUpRight aria-hidden="true" />
            </li>
          ))}
        </ul>
      </Reveal>
    </section>
  )
}
