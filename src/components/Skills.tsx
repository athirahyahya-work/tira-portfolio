import { skills } from '../data/portfolio'
import SectionHeading from './SectionHeading'

export default function Skills() {
  return (
    <section className="section section-soft" id="skills">
      <div className="container">
        <SectionHeading eyebrow="CAPABILITIES" title="Tools I work with." description="A practical mix of application engineering, databases, infrastructure and delivery practices." />
        <div className="skills-grid">
          {skills.map((group) => (
            <article className="skill-group" key={group.group}>
              <h3>{group.group}</h3>
              <div className="tag-list">{group.items.map((item) => <span className="tag" key={item}>{item}</span>)}</div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
