import assert from 'node:assert/strict'
import test from 'node:test'
import { getWithAwait, getWithThen, weatherUrl } from '../src/services/weather.js'
import { getProjects } from '../src/services/github.js'

const signal = new AbortController().signal
const sample = { current: { temperature_2m: 25.8 }, current_units: { temperature_2m: '°C' } }

for (const method of [getWithAwait, getWithThen]) {
  test(method.name + ' parses the same response', async t => {
    t.mock.method(globalThis, 'fetch', async url => {
      assert.equal(new URL(url).pathname, '/v1/forecast')
      return Response.json(sample)
    })
    const result = await method(weatherUrl(), signal)
    assert.deepEqual(result, { status: 200, data: sample })
  })
  test(method.name + ' handles 404 before parsing the body', async t => {
    t.mock.method(globalThis, 'fetch', async url => {
      assert.equal(new URL(url).pathname, '/v1/forecast-wrong')
      return new Response('Not found', { status: 404 })
    })
    await assert.rejects(method(weatherUrl(true), signal), { status: 404 })
  })
}

test('GitHub reads quota headers and returns public projects', async t => {
  let quota
  t.mock.method(globalThis, 'fetch', async url => {
    assert.equal(new URL(url).searchParams.get('per_page'), '6')
    return Response.json([{ name: 'Example' }], {
      headers: { 'x-ratelimit-remaining': '52', 'x-ratelimit-limit': '60' },
    })
  })
  const projects = await getProjects('octocat', signal, q => { quota = q })
  assert.equal(projects[0].name, 'Example')
  assert.deepEqual(quota, { remaining: '52', limit: '60' })
})

test('an exhausted quota reports a rate limit', async t => {
  t.mock.method(globalThis, 'fetch', async () => new Response('', {
    status: 403, headers: { 'x-ratelimit-remaining': '0' },
  }))
  await assert.rejects(getProjects('octocat', signal, () => {}), /limit reached/)
})
