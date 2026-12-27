import { useEffect, useState } from 'react'
import { getWithAwait, getWithThen, weatherUrl } from '../services/weather'
import Spinner from '../components/Spinner'
import Wave from '../components/Wave'

export default function Weather() {
  const [method, setMethod] = useState('await')
  const [testError, setTestError] = useState(false)
  const [result, setResult] = useState(null)
  const [error, setError] = useState(null)
  const [loading, setLoading] = useState(true)
  const [attempt, setAttempt] = useState(0)
  const url = weatherUrl(testError)

  function run(nextMethod, broken) {
    setResult(null)
    setError(null)
    setLoading(true)
    setMethod(nextMethod)
    setTestError(broken)
    setAttempt(n => n + 1)
  }

  useEffect(() => {
    const controller = new AbortController()
    let active = true
    const timeout = setTimeout(() => controller.abort(), 20000)
    const load = method === 'await' ? getWithAwait : getWithThen
    load(url, controller.signal)
      .then(value => {
        if (value.data?.current?.temperature_2m == null) throw new Error('No temperature returned.')
        if (active) setResult(value)
      })
      .catch(err => {
        if (!active) return
        console.error('Weather request failed', err)
        setError(err)
      })
      .finally(() => {
        clearTimeout(timeout)
        if (active) setLoading(false)
      })
    return () => {
      active = false
      clearTimeout(timeout)
      controller.abort()
    }
  }, [url, method, attempt])

  const data = result?.data
  return (
    <>
      <div className="intro">
        <Wave />
        <h1>Colombo weather<span>.</span></h1>
        <p>Compare two ways to read the same Open-Meteo response.</p>
      </div>
      <div className="weather-layout">
        <section className="panel temperature">
          <div className="switch" aria-label="Fetch method" role="group">
            <button aria-pressed={method === 'await'} onClick={() => run('await', false)}>async/await</button>
            <button aria-pressed={method === 'then'} onClick={() => run('then', false)}>.then()</button>
          </div>
          <div className="reading" aria-live="polite">
            {loading && <Spinner label="Fetching weather…" />}
            {data && <>
              <p>Colombo, Sri Lanka</p>
              <strong>{data.current.temperature_2m} {data.current_units?.temperature_2m || '°C'}</strong>
              <p>{data.current.time?.replace('T', ' ')} {data.timezone}</p>
            </>}
            {error && <div role="alert">
              <h2>Unable to load weather</h2>
              <p>{error.status === 404 ? 'The test path does not exist.' :
                error.status ? error.message : 'Check your connection or the Network tab.'}</p>
            </div>}
          </div>
          <div className="actions">
            <button className="primary" onClick={() => run(method, false)}>
              {testError ? 'Restore forecast' : 'Refresh'}
            </button>
            {!testError && <button onClick={() => run(method, true)}>Test 404</button>}
          </div>
        </section>
        <section className="panel response">
          <div className="request-line">
            <b>GET</b>
            <code>{testError ? '/v1/forecast-wrong' : '/v1/forecast'}</code>
            <span className={error ? 'failed' : 'ok'}>
              {loading ? 'Waiting' : result?.status || error?.status || 'No response'}
            </span>
          </div>
          <h2>Query parameters</h2>
          <dl>
            {Array.from(new URL(url).searchParams).map(([key, value]) =>
              <div key={key}><dt>{key}</dt><dd>{value}</dd></div>
            )}
          </dl>
          {data && <details>
            <summary>View JSON response</summary>
            <pre>{JSON.stringify(data, null, 2)}</pre>
          </details>}
          {error && <p className="hint">The status above comes from the request. Select Restore forecast to use the original URL.</p>}
        </section>
      </div>
    </>
  )
}
