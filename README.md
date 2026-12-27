# Portfolio API Lab

**Tharuka Samarakoon · Week 1**

Open the extracted **START.html** in Chrome or Edge. The React build is included in the ZIP. No installation is required to view it.

- **Projects** fetches the six most recently updated public repositories. On an error, a labelled copy of the six repositories is available while the API is unavailable. The public repository metadata was captured from GitHub on 28 December 2026.
- **Weather** compares async/await with Promise chaining. Run **Test 404** and then **Restore forecast**. The page displays the returned status and the JSON on successful calls.
- **weather.html** and **weather-then.html** preserve the two original plain JavaScript experiments. The observations and explanations are in **Writeup.md**.

## Editing the code

In a source checkout, use a current Node.js LTS version compatible with Vite 8 and run the following from the directory containing package.json.

```sh
npm ci --include=optional
npm run dev
```

The preview at the local URL printed by Vite updates as the source changes. To test and regenerate the standalone HTML, run these commands.

```sh
npm run lint
npm test
npm run build
```

The build creates START.html and dist/index.html. For static hosting, upload dist. The command-line tests use simulated HTTP responses so they do not spend real API requests. Live API requests need internet access. GitHub requests use public data without a token. Weather data is provided by [Open-Meteo](https://open-meteo.com/). The bundled production code uses React, React DOM and Scheduler under the MIT license. See React-LICENSE.txt.
