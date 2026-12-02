import { Reveal } from '@/components/reveal'

export function SectionHeader({
  tag,
  title,
  description,
}: {
  tag: string
  title: string
  description?: string
}) {
  return (
    <Reveal className="section-heading">
      <p className="section-eyebrow">{tag}</p>
      <h2>{title}</h2>
      {description ? <p className="section-description">{description}</p> : null}
    </Reveal>
  )
}
