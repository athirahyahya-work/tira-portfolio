import { ArrowUpRight } from 'lucide-react'
import { profile, projects } from '../data/portfolio'
import SectionHeading from './SectionHeading'
import BackendArchitecture from './BackendArchitecture'

export default function Work() {
  return (
    <section className="section container" id="work">
      <SectionHeading eyebrow="SELECTED WORK" title="Building useful software." description="Selected work in web application development and business intelligence." />
      <div className="project-grid">
        {projects.map((project, index) => (
          <article className="project-card" key={project.name}>
            <div className="project-number">0{index + 1} / {project.type}</div>
            <h3>{project.name}</h3>
            <p>{project.summary}</p>
            <div className="tag-list">{project.stack.map((tag) => <span className="tag" key={tag}>{tag}</span>)}</div>
            {project.contribution && (
              <p className="project-contribution"><strong>My contribution</strong> {project.contribution}</p>
            )}
            {project.showBackendArchitecture && <BackendArchitecture />}
            {project.screenshots && (
              <div className="project-screenshots">
                <h4>Project walkthrough</h4>
                <div className="project-screenshot-grid">
                  {project.screenshots.map((screenshot) => {
                    const imageUrl = `${import.meta.env.BASE_URL}images/${screenshot.file}`
                    return (
                      <figure className="project-screenshot" key={screenshot.file}>
                        <a
                          href={imageUrl}
                          target="_blank"
                          rel="noopener"
                          aria-label={`View ${screenshot.title.toLowerCase()} screenshot (opens in a new tab)`}
                        >
                          <img src={imageUrl} alt={screenshot.alt} loading="lazy" decoding="async" />
                        </a>
                        <figcaption>
                          <strong>{screenshot.title}</strong>
                          <p>{screenshot.description}</p>
                        </figcaption>
                      </figure>
                    )
                  })}
                </div>
              </div>
            )}
            <a className="text-link" href={`mailto:${profile.email}?subject=${encodeURIComponent(`Enquiry about ${project.name}`)}`}>Discuss project <ArrowUpRight size={16} /></a>
          </article>
        ))}
      </div>
    </section>
  )
}
