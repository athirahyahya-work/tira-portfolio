import { ArrowUpRight, Copy, Mail, Linkedin, Github } from 'lucide-react'
import { profile } from '../data/portfolio'

export default function Contact() {
  return (
    <footer className="contact-section" id="contact">
      <div className="container contact-grid">
        <div>
          <p className="eyebrow">GET IN TOUCH</p>
          <h2>Let’s build<br />something useful.</h2>
          <p className="contact-copy">I’m interested in opportunities in software development, backend engineering, cloud technologies and data-related work.</p>
        </div>
        <div className="contact-details">
          <p>Have a role or project in mind?</p>
          <a className="email-link" href={`mailto:${profile.email}`}>{profile.email} <ArrowUpRight size={20} /></a>
          <button className="copy-button" onClick={() => navigator.clipboard?.writeText(profile.email)}><Copy size={16} /> Copy email address</button>
          <div className="social-links">
            <a href={`mailto:${profile.email}`}><Mail size={17} /> Email</a>
            {profile.linkedin && <a href={profile.linkedin} target="_blank" rel="noreferrer"><Linkedin size={17} /> LinkedIn</a>}
            {profile.github && <a href={profile.github} target="_blank" rel="noreferrer"><Github size={17} /> GitHub</a>}
          </div>
        </div>
      </div>
      <div className="container footer-bottom"><span>© {new Date().getFullYear()} {profile.fullName}</span><a href="#top">Back to top ↑</a></div>
    </footer>
  )
}
