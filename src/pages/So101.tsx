import { useEffect } from 'react'
import { Link, useParams } from 'react-router-dom'
import JawChart from '../components/JawChart'
import { RetryLoop, WristChart } from '../components/PenFigures'
import { getProject } from '../data/projects'
import { chapters } from '../data/so101'
import NotFound from './NotFound'
import { SectionBody } from './ProjectPage'

const CHARTS = { loop: RetryLoop, jaw: JawChart, wrist: WristChart }
const BASE = '/projects/so101-arm'

/** One page for the arm, with its projects listed on the left. */
export default function So101() {
  const { chapter } = useParams()
  const project = getProject('so101-arm')
  const current = chapter ? chapters.find((c) => c.slug === chapter) : chapters[0]

  useEffect(() => {
    if (current) document.title = `${current.title} · SO-101 Robot Arm · Urja Kohli`
  }, [current])

  if (!project || !current) return <NotFound />

  return (
    <div className="wrap series">
      <header className="hero">
        <Link to="/projects" className="back">← All projects</Link>
        <p className="meta">{project.timeline}</p>
        <h1>{project.title}</h1>
        <p className="lead">{project.tagline}</p>
        <ul className="tags">{project.tags?.map((t) => <li key={t}>{t}</li>)}</ul>
      </header>
      <div className="series-cols">
        <nav className="series-nav" aria-label="SO-101 projects">
          <p className="series-label">Projects</p>
          <ol>
            {chapters.map((c) => (
              <li key={c.slug}>
                <Link to={`${BASE}/${c.slug}`} className={c === current ? 'active' : undefined} aria-current={c === current ? 'page' : undefined}>{c.title}</Link>
                {c === current && (
                  <ul>{c.sections.map((s) => <li key={s.id}><a href={`#${s.id}`}>{s.title}</a></li>)}</ul>
                )}
              </li>
            ))}
          </ol>
        </nav>
        <article className="series-body" key={current.slug}>
          <header>
            <p className="meta">{current.date}</p>
            <h2>{current.title}</h2>
            <p className="series-summary">{current.summary}</p>
            {current.highlights && (
              <dl className="highlights">
                {current.highlights.map((h) => <div key={h.label}><dt>{h.label}</dt><dd>{h.value}</dd></div>)}
              </dl>
            )}
          </header>
          {current.sections.map((s) => (
            <section key={s.id} id={s.id}>
              <h3>{s.title}</h3>
              <div className="block-body"><SectionBody section={s.body} />{s.charts?.map((c) => { const C = CHARTS[c]; return <C key={c} /> })}</div>
            </section>
          ))}
        </article>
      </div>
    </div>
  )
}
