import { username } from '../services/github'
import { useProjects } from '../hooks/useProjects'
import savedProjects from '../data/saved-projects.json'
import ProjectGrid from '../components/ProjectGrid'
import Spinner from '../components/Spinner'
import Wave from '../components/Wave'

export default function Projects({ onQuota }) {
  const { repos, loading, error, retry } = useProjects(username, onQuota)
  return (
    <>
      <div className="intro">
        <Wave />
        <h1>Recent projects<span>.</span></h1>
        <p>My latest public repositories on GitHub.</p>
      </div>
      {loading && <div className="notice"><Spinner label="Loading projects…" /></div>}
      {error && (
        <div className="warning" role="alert">
          <p>{error} Showing a saved copy from 28 Dec 2026.</p>
          <button onClick={retry}>Try again</button>
        </div>
      )}
      {!loading && <ProjectGrid repos={error ? savedProjects : repos} />}
    </>
  )
}
