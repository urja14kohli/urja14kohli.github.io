import { useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import Rich from '../components/Rich'
import { Papers, ProjectGrid, Rows, Section } from '../components/Cv'
import { profile } from '../data/profile'
import { about, awards, education, experience, homeProjects, leadership, papers } from '../data/cv'

export default function Home() {
  const { hash } = useLocation()
  useEffect(() => {
    document.title = profile.name
    if (hash) document.getElementById(hash.slice(1))?.scrollIntoView()
  }, [hash])

  return (
    <div className="wrap home">
      <section id="about" className="hero-cv">
        <header className="hero-head">
          <h1 className="hero-name">{profile.name}</h1>
          <p className="affil">{profile.affiliation}</p>
        </header>
        <div className="about">
          {about.map((p) => <p key={p.slice(0, 20)}><Rich text={p} /></p>)}
        </div>
        <aside className="profile-side" aria-label="Photo and links">
          {profile.photo && <img className="photo" src={`${import.meta.env.BASE_URL}${profile.photo}`} alt={profile.name} />}
          <p className="side-email"><a href={`mailto:${profile.email}`}>{profile.email}</a></p>
          <p className="side-links">
            {profile.links.filter((l) => l.icon !== 'email').map((l, i) => (
              <span key={l.href}>
                {i > 0 && <span className="sep" aria-hidden="true">|</span>}
                <a href={l.href} target="_blank" rel="noreferrer">{l.label === 'Google Scholar' ? 'Scholar' : l.label}</a>
              </span>
            ))}
          </p>
        </aside>
      </section>

      <Section id="publications" label="Publications" action={<Link className="see-all" to="/research">Research →</Link>}>
        <Papers items={papers} />
      </Section>

      <Section id="awards" label="Honors & awards">
        <Rows items={awards} />
      </Section>

      <Section id="experience" label="Experience">
        <Rows items={experience} />
      </Section>

      <Section id="projects" label="Selected projects" action={<Link className="see-all" to="/projects">All projects →</Link>}>
        <ProjectGrid slugs={homeProjects} />
      </Section>

      <Section id="education" label="Education">
        <Rows items={education} />
      </Section>

      <Section id="leadership" label="Leadership">
        <Rows items={leadership} />
      </Section>
    </div>
  )
}
