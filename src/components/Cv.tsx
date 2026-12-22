import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import Rich from './Rich'
import ProjectCard from './ProjectCard'
import { projects } from '../data/projects'
import { profile } from '../data/profile'
import type { Entry, Paper } from '../data/cv'

export function Section({ id, label, children, action }: { id: string; label: string; children: ReactNode; action?: ReactNode }) {
  return (
    <section id={id} className="cv-section">
      <div className="cv-head">
        <h2 className="cv-label"><span>{label}</span></h2>
        {action}
      </div>
      {children}
    </section>
  )
}

export function Rows({ items }: { items: Entry[] }) {
  return (
    <ol className="rows">
      {items.map((e) => (
        <li key={e.title + e.when} className={e.highlight ? 'row row-highlight' : 'row'}>
          <span className="row-when">{e.when}</span>
          <div className="row-body">
            <h3>{e.href ? <a className="title-link" href={e.href} target="_blank" rel="noreferrer">{e.title}</a> : e.title}</h3>
            {e.sub && <p className="row-sub"><Rich text={e.sub} /></p>}
            {e.text && <p className="row-text"><Rich text={e.text} /></p>}
            {e.project && <Link className="row-link" to={`/projects/${e.project}`}>Project page →</Link>}
          </div>
        </li>
      ))}
    </ol>
  )
}

function PaperLinks({ p }: { p: Paper }) {
  if (!p.links.length) return null
  return (
    <p className="paper-links">
      {p.links.map((l) =>
        l.href.startsWith('/')
          ? <Link key={l.label} to={l.href}>{l.label}</Link>
          : <a key={l.label} href={l.href} target="_blank" rel="noreferrer">{l.label}</a>,
      )}
    </p>
  )
}

function Authors({ names }: { names: string[] }) {
  return (
    <p className="paper-authors">
      {names.map((a, i) => (
        <span key={a}>{a === profile.name ? <strong>{a}</strong> : a}{i < names.length - 1 ? ', ' : ''}</span>
      ))}
    </p>
  )
}

/** Compact: venue in the date column, like a CV. Full: thumbnail and summary. */
export function Papers({ items, full = false }: { items: Paper[]; full?: boolean }) {
  if (!full) {
    return (
      <ol className="rows">
        {items.map((p) => (
          <li key={p.title} className="row">
            <span className="row-when">{p.short}</span>
            <div className="row-body">
              <h3>{p.title}</h3>
              <Authors names={p.authors} />
              <PaperLinks p={p} />
            </div>
          </li>
        ))}
      </ol>
    )
  }
  return (
    <ol className="papers">
      {items.map((p) => (
        <li key={p.title} className="paper">
          {p.thumb && <div className="paper-thumb"><img src={p.thumb} alt="" loading="lazy" /></div>}
          <div className="paper-body">
            <p className="paper-venue">{p.venue}</p>
            <h3>{p.title}</h3>
            <Authors names={p.authors} />
            {p.note && <p className="paper-note">{p.note}</p>}
            <PaperLinks p={p} />
          </div>
        </li>
      ))}
    </ol>
  )
}

export function ProjectGrid({ slugs }: { slugs: string[] }) {
  const items = slugs.map((s) => projects.find((p) => p.slug === s)).filter((p): p is (typeof projects)[number] => !!p)
  return <div className="grid">{items.map((p) => <ProjectCard key={p.slug} project={p} />)}</div>
}
