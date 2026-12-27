# Week 1 · Using APIs with JavaScript and React

**Tharuka Samarakoon**  
[portfolio-api-lab · week-1-api](https://github.com/tharuka-samarakoon/portfolio-api-lab/tree/week-1-api)

## What I learned from a weather request

An API gives my code a defined way to request information from another service. The service decides which inputs it accepts and how it returns the result. For example, my page supplies coordinates and a weather variable to Open-Meteo. The page can then show the temperature without storing weather observations itself.

I used a separate repository and the `week-1-api` branch for the exercises. In [weather.html](weather.html), I requested the temperature in Colombo using three query parameters.

| Parameter | Value | Purpose |
| --- | --- | --- |
| `latitude` | `6.9271` | Latitude of the location |
| `longitude` | `79.8612` | Longitude of the location |
| `current` | `temperature_2m` | Current air temperature two metres above the ground |

The GET request passed these inputs in the URL. The Console showed a nested object. I used `data.current.temperature_2m` for the value and `data.current_units.temperature_2m` for its unit. My first screenshot showed an extra character before the degree sign. Declaring UTF-8 in the HTML and reading the unit from the response gave me **25.8 °C** in that test.

## Why I needed two asynchronous steps

A Promise represents a result that may still be pending. It can fulfil with a value or reject with an error. The first await gives me a Response so I can check the HTTP status. The second await reads the response body and parses the JSON into a JavaScript value.

```js
const response = await fetch(url)
if (!response.ok) throw new Error('HTTP ' + response.status)
const data = await response.json()
```

I wrote the same request in [weather-then.html](weather-then.html). In that version, the first callback returns `response.json()`. The next `.then()` receives the parsed data. If I forget the return statement, the next callback gets `undefined`. With `async/await`, I can read the steps in order and use `try`, `catch` and `finally` around them.

## What the Network tab showed

In Chrome DevTools, I filtered the Network tab to Fetch/XHR and compared two requests. I changed only the path for the second test.

| Path | HTTP status | Transferred | Time | Page output |
| --- | --- | --- | --- | --- |
| `/v1/forecast` | 200 OK | 1.0 kB | 3.34 s | 25.8 °C |
| `/v1/forecast-wrong` | 404 Not Found | 0.7 kB | 977 ms | Unable to load weather |

The failed request finished faster in this test. The status code told me whether the request succeeded. I deliberately changed the path in the endpoint, so the 404 matched the problem. I restored the correct path afterwards.

A 404 can still resolve the fetch Promise. Checking `response.ok` lets me throw an error for a non-success status. The catch block logs the error and shows a short message on the page. The finally block runs after either outcome, so the “Request completed” log alone cannot confirm success.

### HTTP codes I use when debugging

| Code | Meaning | What I would check |
| --- | --- | --- |
| 200 | OK | Is the expected field in the body? |
| 201 | Created | Which resource did the server create? |
| 400 | Bad Request | Check parameter names, values and format. |
| 401 | Unauthorized | Check for missing or invalid credentials. |
| 403 | Forbidden | Check permissions, the response message and rate limits. |
| 404 | Not Found | Check the path and resource name. |
| 500 | Internal Server Error | Inspect server logs if available and record the failing request. |

## Loading GitHub projects in React

I requested [my six most recently updated public repositories](https://api.github.com/users/tharuka-samarakoon/repos?sort=updated&per_page=6). GitHub returns an array of objects. My page showed six projects, including Ticket-Booking, pocket-eka-downloads and Snapzy. Some repositories had no description. The card component uses the update date in that case. A later Network capture under 3G showed a cancelled request followed by a 200 response of 4.9 kB in 8.76 seconds. In development, Strict Mode repeats effect setup and cleanup. The cleanup calls abort() on the previous fetch.

- [github.js](src/services/github.js) fetches the data, checks the response and reads the rate-limit headers.
- [useProjects.js](src/hooks/useProjects.js) starts the request in `useEffect`. It keeps the result in `useState` and uses separate loading and error states to decide what to display. The data is held in memory. Reloading the page starts another request.
- [Spinner.jsx](src/components/Spinner.jsx) accepts a label so the same loading indicator can be used elsewhere. The finally block stops loading after the active request finishes.
- [ProjectCard.jsx](src/components/ProjectCard.jsx) receives one repository as a prop. The list uses `map()` and a stable repository ID for each key.

## Rate limiting

A rate limit caps how many requests a client can send within a period. For this unauthenticated GitHub REST endpoint the standard primary limit is 60 requests per hour per originating IP address. Other devices sharing the same public IP can use the same allowance. The page reads `x-ratelimit-remaining` and `x-ratelimit-limit` from the response and displays the values if available. Reading the headers avoids an extra request. A 403 with no remaining allowance, or a 429, can indicate that I need to wait before trying again.

## Repeating the checks

1. Open `START.html` to run the app. For the original plain JavaScript tests, open `/weather.html` and `/weather-then.html` in the project and inspect the forecast request under Fetch/XHR.
2. Select **Projects** and open the completed `repos` request. Compare the first repository name in Response with the first card and the limit headers with the footer.
3. Choose a slow connection in DevTools and reload to see the spinner. Restore No throttling afterwards.
4. To test recovery, block the GitHub API request in DevTools and reload. Unblock the request and select **Try again**.

## References

[Open-Meteo](https://open-meteo.com/en/docs) · [MDN Fetch API](https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API/Using_Fetch) · [HTTP status codes](https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Status) · [React useEffect](https://react.dev/reference/react/useEffect) · [GitHub repositories](https://docs.github.com/en/rest/repos/repos#list-repositories-for-a-user) · [GitHub rate limits](https://docs.github.com/en/rest/using-the-rest-api/rate-limits-for-the-rest-api)
