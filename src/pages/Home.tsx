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
      <section id="about" className="hero-v">
        {profile.photo && <img className="photo" src={`${import.meta.env.BASE_URL}${profile.photo}`} alt={profile.name} />}
        <h1 className="hero-name">{profile.name}</h1>
        <p className="affil">{profile.affiliation}</p>
        <p className="contact-line">
          {profile.links.map((l, i) => (
            <span key={l.href}>
              {i > 0 && <span className="sep" aria-hidden="true">|</span>}
              <a href={l.href} target={l.href.startsWith('http') ? '_blank' : undefined} rel="noreferrer">
                {l.icon === 'email' ? profile.email : l.label === 'Google Scholar' ? 'Scholar' : l.label}
              </a>
            </span>
          ))}
        </p>
        <div className="about">
          {about.map((p) => <p key={p.slice(0, 20)}><Rich text={p} /></p>)}
        </div>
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
