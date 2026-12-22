import { useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import Icon from '../components/Icon'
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
          <div className="social-icons">
            {profile.links.map((l) => (
              <a key={l.href} href={l.href} target={l.href.startsWith('http') ? '_blank' : undefined} rel="noreferrer" aria-label={l.label} title={l.label}>
                <Icon name={l.icon} />
              </a>
            ))}
          </div>
          <p className="side-email"><a href={`mailto:${profile.email}`}>{profile.email}</a></p>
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
