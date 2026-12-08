import { experience, certifications } from '../data/portfolio'
import { Award, BadgeCheck } from 'lucide-react'
import SectionHeading from './SectionHeading'

export default function Experience() {
  return (
    <section className="section container" id="experience">
      <SectionHeading eyebrow="EXPERIENCE & RECOGNITION" title="Experience built over time." description="Software engineering, technical coordination and continuous learning." />
      <div className="experience-layout">
        <div className="timeline">
          {experience.map((item) => (
            <article className="timeline-item" key={item.role}>
              <div className="timeline-meta"><span>{item.company}</span><span>{item.period}</span></div>
              <h3>{item.role}</h3>
              <ul>{item.details.map((detail) => <li key={detail}>{detail}</li>)}</ul>
            </article>
          ))}
        </div>
        <aside className="recognition">
          <p className="eyebrow">CERTIFICATIONS & RECOGNITION</p>
          <h3>Learning and contribution.</h3>
          {certifications.map((item, index) => {
            const Icon = item.label.includes('Award') ? Award : BadgeCheck
            const content = (
              <>
                <span className="recognition-icon"><Icon size={18} aria-hidden="true" /></span>
                <span className="recognition-label">{item.label}</span>
                {item.href && <span className="recognition-link-cue">View credential ↗</span>}
              </>
            )

            return item.href ? (
              <a className="recognition-item recognition-link" key={item.label} href={item.href} target="_blank" rel="noreferrer" style={{ animationDelay: `${index * 55}ms` }}>
                {content}
              </a>
            ) : (
              <div className="recognition-item" key={item.label} style={{ animationDelay: `${index * 55}ms` }}>{content}</div>
            )
          })}
        </aside>
      </div>
    </section>
  )
}
