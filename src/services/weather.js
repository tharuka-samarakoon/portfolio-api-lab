// Plain JavaScript. These two functions make the same request in different ways.
export function weatherUrl(testError = false) {
  const path = testError ? 'forecast-wrong' : 'forecast'
  return `https://api.open-meteo.com/v1/${path}?latitude=6.9271&longitude=79.8612&current=temperature_2m`
}

function check(response) {
  console.log('Weather HTTP status', response.status)
  if (!response.ok) {
    const error = new Error(`HTTP ${response.status}`)
    error.status = response.status
    throw error
  }
}

export async function getWithAwait(url, signal) {
  const response = await fetch(url, { signal })
  check(response)
  const data = await response.json()
  console.log('async/await', data)
  return { status: response.status, data }
}

export function getWithThen(url, signal) {
  return fetch(url, { signal })
    .then(response => {
      check(response)
      return response.json().then(data => ({ status: response.status, data }))
    })
    .then(result => {
      console.log('.then()', result.data)
      return result
    })
}
