import { ArrowDownRight, ArrowUpRight, Database, Download, Globe2, Layers3, Server, Smartphone } from 'lucide-react'
import { architecture, profile } from '../data/portfolio'

const architectureIcons = [Globe2, Smartphone, Server, Database, Layers3]

export default function Hero() {
  return (
    <section className="hero section container" id="top">
      <div className="hero-copy">
        <p className="eyebrow">{profile.eyebrow}</p>
        <h1>Thoughtful systems.<br /><span>Reliable software.</span></h1>
        <p className="hero-intro">{profile.introduction}</p>
        <div className="role-line">
          <strong>{profile.role}</strong>
          <span>Based in {profile.location}</span>
        </div>
        <div className="hero-actions">
          <a className="button button-primary" href="#work">Explore my work <ArrowDownRight size={18} /></a>
          <a className="button button-secondary" href={`${import.meta.env.BASE_URL}SitiNorathirahYahya_Web_Developer.pdf`} download>
            Download résumé <Download size={18} aria-hidden="true" />
          </a>
          <a className="button button-secondary" href={`mailto:${profile.email}`}>Let’s connect <ArrowUpRight size={18} /></a>
        </div>
      </div>
      <div className="architecture-card" aria-label="Simplified technology architecture overview">
        <div className="architecture-top">
          <span>INSIDE THE BACKEND</span>
          <a className="architecture-link" href="#pm-v2-architecture">PM v2 architecture <ArrowUpRight size={14} aria-hidden="true" /></a>
        </div>
        <div className="architecture-grid">
          {architecture.map((item, index) => {
            const Icon = architectureIcons[index] ?? Layers3
            return (
              <div className={`architecture-item ${item.className}`} key={item.label}>
                <Icon size={22} className="architecture-item-icon" aria-hidden="true" />
                <span>{item.label}</span>
                <strong>{item.value}</strong>
              </div>
            )
          })}
          <div className="architecture-logs">Application logs &amp; investigation · Kibana</div>
        </div>
        <p className="architecture-caption">A simplified view of the technologies I work with — from API contracts to the data layer.</p>
      </div>
    </section>
  )
}
