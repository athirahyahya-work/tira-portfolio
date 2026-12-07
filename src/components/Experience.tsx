import { experience, certifications } from '../data/portfolio'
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
          {certifications.map((item) => <div className="recognition-item" key={item}>{item}</div>)}
        </aside>
      </div>
    </section>
  )
}
