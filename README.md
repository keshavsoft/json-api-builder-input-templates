# json-api-builder-input-templates

Pure, versioned ESTree AST templates and per-file `*.layout.json` spacing metadata for KeshavSoft JSON API Builder.

## Links

- **npm:** https://www.npmjs.com/package/json-api-builder-input-templates
- **GitHub:** https://github.com/keshavsoft/json-api-builder-input-templates
- **Issues:** https://github.com/keshavsoft/json-api-builder-input-templates/issues
- **GitHub Pages:** https://keshavsoft.github.io/json-api-builder-input-templates/
- **Monaco Studio:** https://keshavsoft.github.io/json-api-builder-input-templates/monaco/
  - **v4 (Latest):** https://keshavsoft.github.io/json-api-builder-input-templates/monaco/v4/
    - [Complete JSON (JSONPath)](https://keshavsoft.github.io/json-api-builder-input-templates/monaco/v4/json/)
    - [`app` templates](https://keshavsoft.github.io/json-api-builder-input-templates/monaco/v4/app/) (`sendInput`, `simple`)
    - [`routes` templates](https://keshavsoft.github.io/json-api-builder-input-templates/monaco/v4/routes/) (`sendInput`, `simple`)
    - [`end-points` templates](https://keshavsoft.github.io/json-api-builder-input-templates/monaco/v4/end-points/) (`sendInput`)
  - **v2:** https://keshavsoft.github.io/json-api-builder-input-templates/monaco/v2/
  - **v1:** https://keshavsoft.github.io/json-api-builder-input-templates/monaco/v1/
- **JSON Bundle (`v4`):** https://keshavsoft.github.io/json-api-builder-input-templates/json/v4/index.json

## Install & Usage

```bash
npm install json-api-builder-input-templates
```

```js
import templatesPackage from "json-api-builder-input-templates";

const { templates, layouts } = templatesPackage;
// templates.app.sendInput / templates.app.simple
// templates.routes.sendInput / templates.routes.simple
// templates.endPoints.sendInput
// Matching spacing metadata in layouts.{app,routes,endPoints}
```

Or fetch directly from GitHub Pages in the browser:

```js
import bundle from "https://keshavsoft.github.io/json-api-builder-input-templates/json/v4/index.json" with { type: "json" };
```

## Structure

- `src/v4/app/`: `sendInput` and `simple` (`*.estree.json` + `*.layout.json`)
- `src/v4/routes/`: `sendInput` and `simple` (`*.estree.json` + `*.layout.json`)
- `src/v4/end-points/`: `sendInput` (`*.estree.json` + `*.layout.json`)
- `docs/json/`: Published JSON bundles (`v1/`–`v4/` and `index.json`)
- `docs/monaco/`:
  - `json/` — complete JSON viewer with JSONPath autocomplete (read/search only)
  - `app/` — `app.js` flavors studio
  - `routes/` — `routes.js` flavors studio
  - `end-points/` — `endpoints.js` flavors studio
  - `shared/` — single shared Monaco wrapper, stylesheet, printer, and group-studio controller

## Scripts

```bash
npm run build:json   # exports highest src/v* bundle to docs/json/
npm test             # validates all templates and layout metadata
```
