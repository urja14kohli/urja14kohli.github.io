import { useEffect } from 'react'
import { Papers, Rows, Section } from '../components/Cv'
import { papers, research } from '../data/cv'
import { profile } from '../data/profile'

export default function Research() {
  useEffect(() => { document.title = `Research · ${profile.name}` }, [])
  return (
    <div className="wrap page">
      <header className="page-head">
        <h1>Research</h1>
      </header>
      <Section id="projects" label="What I’ve worked on">
        <Rows items={research} />
      </Section>
      <Section id="papers" label="Papers">
        <Papers items={papers} full />
      </Section>
    </div>
  )
}
