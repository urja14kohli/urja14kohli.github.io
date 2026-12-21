import { useEffect, type ReactNode } from 'react'
import { Link, useLocation } from 'react-router-dom'
import ProjectCard from '../components/ProjectCard'
import Icon from '../components/Icon'
import { projects } from '../data/projects'
import { profile } from '../data/profile'
import { about, now, awards, education, experience, featuredProjects, leadership, news, papers, research, type Entry } from '../data/cv'

function Section({ id, label, children }: { id: string; label: string; children: ReactNode }) {
  return (
    <section id={id} className="cv-section">
      <h2 className="cv-label"><span>{label}</span></h2>
      {children}
    </section>
  )
}

function Rows({ items }: { items: Entry[] }) {
  return (
    <ol className="rows">
      {items.map((e) => (
        <li key={e.title + e.when} className="row">
          <span className="row-when">{e.when}</span>
          <div className="row-body">
            <h3>{e.title}</h3>
            {e.sub && <p className="row-sub">{e.sub}</p>}
            {e.text && <p className="row-text">{e.text}</p>}
            {e.project && (
              <Link className="row-link" to={`/projects/${e.project}`}>Project page →</Link>
            )}
          </div>
        </li>
      ))}
    </ol>
  )
}

const isInternal = (href: string) => href.startsWith('/')

export default function Home() {
  const { hash } = useLocation()
  useEffect(() => {
    document.title = `${profile.name} · Robotics, sensing and AI`
    if (hash) document.getElementById(hash.slice(1))?.scrollIntoView()
  }, [hash])

  const cards = featuredProjects
    .map((slug) => projects.find((p) => p.slug === slug))
    .filter((p): p is (typeof projects)[number] => !!p)

  return (
    <div className="wrap home">
      <section id="about" className="hero-cv">
        <div className="hero-text">
          <h1 className="hero-name">{profile.name}<span className="dot">.</span></h1>
          <p className="affil">{profile.affiliation}</p>
          <p className="affil muted">{profile.role}</p>
          <div className="about">
            {about.map((p) => <p key={p.slice(0, 20)}>{p}</p>)}
          </div>
          <div className="contact-row">
            {profile.links.map((l) => (
              <a key={l.href} href={l.href} target={l.href.startsWith('http') ? '_blank' : undefined} rel="noreferrer">
                <Icon name={l.icon} />
                <span>{l.label}</span>
              </a>
            ))}
          </div>
        </div>
        <aside className="now-card" aria-label="Now">
          {profile.photo && <img className="photo" src={`${import.meta.env.BASE_URL}${profile.photo}`} alt={profile.name} />}
          <div className="now-head"><span className="pulse" aria-hidden="true" />Now</div>
          <ul className="now-list">
            {now.map((n) => (
              <li key={n.k}><span className="now-k">{n.k}</span><span className="now-v">{n.v}</span></li>
            ))}
          </ul>
          <div className="now-foot">Stanford, CA · {profile.email}</div>
        </aside>
      </section>

      <Section id="news" label="News">
        <ul className="news">
          {news.map((n) => (
            <li key={n.text}><span className="row-when">{n.when}</span><span>{n.text}</span></li>
          ))}
        </ul>
      </Section>

      <Section id="research" label="Research">
        <Rows items={research} />
      </Section>

      <Section id="publications" label="Publications">
        <ol className="papers">
          {papers.map((p) => (
            <li key={p.title} className="paper">
              {p.thumb && <div className="paper-thumb"><img src={p.thumb} alt="" loading="lazy" /></div>}
              <div className="paper-body">
                <p className="paper-venue">{p.venue}</p>
                <h3>{p.title}</h3>
                <p className="paper-authors">
                  {p.authors.map((a, i) => (
                    <span key={a}>{a === profile.name ? <strong>{a}</strong> : a}{i < p.authors.length - 1 ? ', ' : ''}</span>
                  ))}
                </p>
                {p.note && <p className="paper-note">{p.note}</p>}
                <p className="paper-links">
                  {p.links.map((l) =>
                    isInternal(l.href)
                      ? <Link key={l.label} to={l.href}>{l.label}</Link>
                      : <a key={l.label} href={l.href} target="_blank" rel="noreferrer">{l.label}</a>,
                  )}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </Section>

      <Section id="projects" label="Projects">
        <div className="grid">
          {cards.map((p) => <ProjectCard key={p.slug} project={p} />)}
        </div>
      </Section>

      <Section id="experience" label="Experience">
        <Rows items={experience} />
      </Section>

      <Section id="education" label="Education">
        <Rows items={education} />
      </Section>

      <Section id="awards" label="Awards">
        <Rows items={awards} />
      </Section>

      <Section id="leadership" label="Leadership">
        <Rows items={leadership} />
      </Section>
    </div>
  )
}
