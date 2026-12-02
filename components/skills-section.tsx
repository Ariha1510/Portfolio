import {
  ChartNoAxesCombined,
  Code2,
  Database,
  LayoutGrid,
  Server,
  type LucideIcon,
} from 'lucide-react'
import { SKILL_GROUPS } from '@/lib/portfolio-data'
import { Reveal } from '@/components/reveal'
import { SectionHeader } from '@/components/section-header'

const ICONS: Record<string, LucideIcon> = {
  code: Code2,
  layout: LayoutGrid,
  server: Server,
  database: Database,
  chart: ChartNoAxesCombined,
}

export function SkillsSection() {
  return (
    <section id="skills" className="section-shell section-block">
      <SectionHeader
        tag="Skills"
        title="Tools I work with."
        description="A selection of languages, frameworks, and concepts used across my coursework and projects."
      />

      <div className="skills-grid">
        {SKILL_GROUPS.map((group, i) => {
          const Icon = ICONS[group.icon]
          return (
            <Reveal
              key={group.title}
              delay={i * 45}
              className="skill-card"
            >
              <div className="skill-heading">
                <span className="skill-icon">
                  <Icon aria-hidden="true" />
                </span>
                <h3>{group.title}</h3>
              </div>
              <ul className="skill-list">
                {group.badges.map((badge) => (
                  <li key={badge}>{badge}</li>
                ))}
              </ul>
            </Reveal>
          )
        })}
      </div>
    </section>
  )
}
