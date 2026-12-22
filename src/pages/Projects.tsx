import { useEffect } from 'react'
import { ProjectGrid } from '../components/Cv'
import { featuredProjects } from '../data/cv'
import { profile } from '../data/profile'

export default function Projects() {
  useEffect(() => { document.title = `Projects · ${profile.name}` }, [])
  return (
    <div className="wrap page">
      <header className="page-head">
        <h1>Projects</h1>
        <p className="page-lead">Robots, research tools and products I’ve built, each with a full write-up.</p>
      </header>
      <ProjectGrid slugs={featuredProjects} />
    </div>
  )
}
