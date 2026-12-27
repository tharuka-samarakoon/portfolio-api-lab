export const username = 'tharuka-samarakoon'
export const profile = 'https://github.com/' + username

// Only public repositories. No token needs to be stored in the browser.
export async function getProjects(account, signal, onQuota) {
  const url = `https://api.github.com/users/${encodeURIComponent(account)}/repos?sort=updated&per_page=6`
  const response = await fetch(url, { signal })
  const remaining = response.headers.get('x-ratelimit-remaining')
  const limit = response.headers.get('x-ratelimit-limit')
  console.log('GitHub status', response.status, 'Requests remaining', remaining, 'of', limit)
  if (!signal.aborted && remaining !== null && limit) onQuota({ remaining, limit })

  if (!response.ok) {
    if (response.status === 429 || (response.status === 403 && remaining === '0')) {
      throw new Error(`GitHub request limit reached (HTTP ${response.status}). Please try again later.`)
    }
    if (response.status === 404) throw new Error('GitHub could not find that user (HTTP 404).')
    throw new Error(`GitHub returned HTTP ${response.status}. Please try again.`)
  }

  const repos = await response.json()
  if (!Array.isArray(repos)) throw new Error('Unexpected repository response.')
  console.log('Repositories', repos)
  return repos
}
