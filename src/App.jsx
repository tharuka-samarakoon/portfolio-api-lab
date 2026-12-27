import { useEffect, useState } from 'react'
import { profile } from './services/github'
import Projects from './pages/Projects'
import Weather from './pages/Weather'
import Icon from './components/Icon'
import './App.css'

const pages = { projects: 'Projects', weather: 'Weather' }

function currentPage() {
  const name = window.location.hash.slice(1)
  return Object.hasOwn(pages, name) ? name : 'projects'
}

function RateLimit({ quota }) {
  return quota && <small>GitHub API · {quota.remaining} of {quota.limit} requests left</small>
}

function Footer({ page, quota }) {
  return (
    <footer>
      {page === 'weather'
        ? <a href="https://open-meteo.com/" target="_blank" rel="noreferrer">Weather by Open-Meteo <Icon name="arrow" size={16} /></a>
        : <a href={profile + '?tab=repositories'} target="_blank" rel="noreferrer">View all repositories <Icon name="arrow" size={16} /></a>}
      {page !== 'weather' && <RateLimit quota={quota} />}
    </footer>
  )
}

function PageShell({ page, quota, children }) {
  return (
    <div className="page">
      <header>
        <a className="identity" href="#projects"><span className="monogram" aria-hidden="true">TS</span>Tharuka Samarakoon</a>
        <nav aria-label="Portfolio">
          {Object.entries(pages).map(([key, label]) =>
            <a key={key} href={'#' + key} aria-current={page === key ? 'page' : undefined}>{label}</a>
          )}
        </nav>
        <a className="profile" href={profile} target="_blank" rel="noreferrer">
          GitHub<span> profile</span><Icon name="arrow" size={16} />
        </a>
      </header>
      <main>{children}</main>
      <Footer page={page} quota={quota} />
    </div>
  )
}

export default function App() {
  const [page, setPage] = useState(currentPage)
  const [quota, setQuota] = useState(null)
  useEffect(() => {
    function navigate() {
      setPage(currentPage())
      window.scrollTo(0, 0)
    }
    window.addEventListener('hashchange', navigate)
    return () => window.removeEventListener('hashchange', navigate)
  }, [])

  return (
    <PageShell page={page} quota={quota}>
      {page === 'projects' && <Projects onQuota={setQuota} />}
      {page === 'weather' && <Weather />}
    </PageShell>
  )
}
