import ProjectCard from './ProjectCard'

export default function ProjectGrid({ repos }) {
  if (repos.length === 0) return <p className="notice">No public projects yet.</p>
  return (
    <div className="projects">
      {repos.map(repo => <ProjectCard key={repo.id} repo={repo} />)}
    </div>
  )
}
