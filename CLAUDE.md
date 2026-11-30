# ome-yei.github.io

Static GitHub Pages site (plain HTML/CSS/JS, no build step). The root `index.html` is a personal dashboard that links to the pages in `pages/`.

## Dashboard structure

| File | Role |
| --- | --- |
| `index.html` | Dashboard shell (header, search box, `#sections` container) |
| `apps.js` | **The only data file.** Defines `SECTIONS`: every section and the apps/pages inside it |
| `script.js` | Renders the dashboard from `SECTIONS`; no edits needed to add content |
| `dashboard.css` | Dashboard styles (light/dark via `prefers-color-scheme`) |
| `pages/<name>/` | Each app/page lives in its own self-contained folder with its own `index.html` and assets |

How it behaves:
- Home (`/`) shows one card per section.
- Clicking a section card goes to `#<section id>` and shows that section's apps, with a "← All sections" link back.
- Search on home finds apps across all sections; inside a section it filters that section only.

## Adding a new section

Edit **only `apps.js`**: append an object to the `SECTIONS` array.

```js
{
  id: "personal",            // unique, lowercase, URL-safe; becomes the #hash (e.g. index.html#personal)
  title: "Personal",         // shown on the card and as the page heading
  icon: "🏠",                // one emoji
  description: "Side projects and experiments", // short one-liner
  apps: [
    // see "Adding an app" below; a section can start with an empty array
  ],
},
```

Rules:
- `id` must be unique across sections and must not change once published (it's in bookmarked URLs).
- Order in the array = order on the home page.
- Don't touch `script.js` or `index.html`; the new card appears automatically.

## Adding an app/page to a section

1. Put the page in its own folder: `pages/<folder_name>/index.html`, with all its CSS/JS/images inside that folder and referenced with **relative** paths.
2. Add an entry to the section's `apps` array in `apps.js`:

```js
{
  name: "My New Page",
  icon: "✨",
  href: "./pages/my_new_page/index.html", // relative to the site root
  description: "What it is, in one short line",
},
```

## Rules

- Don't move or rename existing folders in `pages/`. They are live URLs on GitHub Pages.
- Keep descriptions to one short line so cards stay even.
- No frameworks or build tools; keep everything plain HTML/CSS/JS.

## Checking your change

1. Confirm every `href` in `apps.js` points to a file that exists:
   ```bash
   node -e "eval(require('fs').readFileSync('apps.js','utf8')+';global.S=SECTIONS');S.forEach(s=>s.apps.forEach(a=>console.log(require('fs').existsSync(a.href)?'ok     ':'MISSING',a.href)))"
   ```
2. Open `index.html` in a browser (or VS Code Live Server, port 5501). Check that the new section card shows on home, that clicking it lists its apps, that "← All sections" returns home, and that search finds the new apps.
