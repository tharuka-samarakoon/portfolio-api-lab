import { useEffect, useState } from 'react'
import { getProjects } from '../services/github'

// A new search replaces the old request. Late responses cannot overwrite newer ones.
export function useProjects(account, onQuota) {
  const [repos, setRepos] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [attempt, setAttempt] = useState(0)

  useEffect(() => {
    const controller = new AbortController()
    const { signal } = controller
    let active = true
    const timeout = setTimeout(() => controller.abort(), 20000)

    async function load() {
      try {
        const data = await getProjects(account, signal, onQuota)
        if (active) setRepos(data)
      } catch (err) {
        if (!active) return
        console.error(err)
        if (signal.aborted) setError('GitHub took too long to respond.')
        else if (err instanceof TypeError) setError('Could not connect to GitHub.')
        else setError(err.message)
      } finally {
        clearTimeout(timeout)
        if (active) setLoading(false)
      }
    }
    load()
    return () => {
      active = false
      clearTimeout(timeout)
      controller.abort()
    }
  }, [account, attempt, onQuota])

  function retry() {
    setError('')
    setLoading(true)
    setAttempt(n => n + 1)
  }
  return { repos, loading, error, retry }
}
