import {
  Award,
  Database,
  Lightbulb,
  Star,
  Trophy,
  type LucideIcon,
} from 'lucide-react'
import { ACTIVITIES } from '@/lib/portfolio-data'
import { Reveal } from '@/components/reveal'
import { SectionHeader } from '@/components/section-header'

const ICONS: Record<string, LucideIcon> = {
  leadership: Star,
  trophy: Trophy,
  lightbulb: Lightbulb,
  award: Award,
  database: Database,
}

export function TimelineSection() {
  return (
    <section id="timeline" className="section-shell section-block">
      <SectionHeader
        tag="Experience & activities"
        title="Work beyond the classroom."
        description="Leadership, competitions, and continued learning alongside my degree."
      />

      <div className="activity-grid">
        {ACTIVITIES.map((item, index) => {
          const Icon = ICONS[item.icon]

          return (
            <Reveal
              key={item.title}
              delay={index * 55}
              className="activity-card"
            >
              <div className="activity-topline">
                <span className="activity-icon">
                  <Icon aria-hidden="true" />
                </span>
                <span className="card-kicker">{item.category}</span>
              </div>
              <h3>{item.title}</h3>
              <p>{item.description}</p>
              {item.period ? (
                <span className="activity-period">{item.period}</span>
              ) : null}
            </Reveal>
          )
        })}
      </div>
    </section>
  )
}
