# json-api-builder-input-templates

Pure, versioned ESTree AST templates and per-file `*.layout.json` spacing metadata for KeshavSoft JSON API Builder.

## Links

- **Docs (GitHub Pages):** https://keshavsoft.github.io/json-api-builder-input-templates/
- **npm:** https://www.npmjs.com/package/json-api-builder-input-templates
- **GitHub:** https://github.com/keshavsoft/json-api-builder-input-templates
- **Issues:** https://github.com/keshavsoft/json-api-builder-input-templates/issues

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
