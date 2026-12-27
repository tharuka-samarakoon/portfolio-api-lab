import Icon from './Icon'

function iconFor(name) {
  if (/ticket|book|event/i.test(name)) return 'ticket'
  if (/budget|wallet|pocket|expense/i.test(name)) return 'wallet'
  if (/rout|maps?|fleet/i.test(name)) return 'route'
  if (/flora|plant|garden|flower/i.test(name)) return 'leaf'
  if (/camera|photo|snap/i.test(name)) return 'camera'
  if (/api|portfolio|code/i.test(name)) return 'code'
  return 'folder'
}

const languageColors = {
  JavaScript: '#f1e05a', CSS: '#bb94ff', TypeScript: '#53a7ff',
  HTML: '#ff8e66', Python: '#6ea8d4', PHP: '#9a9edf', Java: '#e89660',
}

export default function ProjectCard({ repo }) {
  const updated = new Date(repo.updated_at).toLocaleDateString('en-GB', {
    day: 'numeric', month: 'short', year: 'numeric',
  })

  return (
    <article className="project">
      <div className="card-top">
        <span className="project-icon"><Icon name={iconFor(repo.name)} size={23} /></span>
        <Icon name="arrow" size={20} />
      </div>
      <h2>
        <a href={repo.html_url} title={repo.description || undefined} target="_blank" rel="noreferrer">
          {repo.name}
        </a>
      </h2>
      <p className="description">
        {repo.description || `Updated ${updated}`}
      </p>
      <div className="card-bottom">
        <span className="language">
          <i style={{ backgroundColor: languageColors[repo.language] || '#a1acc0' }} />
          {repo.language || 'Other'}
        </span>
        <span aria-label={`${repo.stargazers_count} stars`} title="Stars">
          <Icon name="star" size={16} /> {repo.stargazers_count}
        </span>
        <span aria-label={`${repo.forks_count} forks`} title="Forks">
          <Icon name="fork" size={16} /> {repo.forks_count}
        </span>
      </div>
    </article>
  )
}
