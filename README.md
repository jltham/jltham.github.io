# jltham.github.io

Personal portfolio. Each project lives in its own repo; this site holds one write-up per project and links out.

## Stack, and why

- **Astro, static output, zero client-side JS.** Every page is plain HTML with inlined CSS (about 8 KB). Nothing here is interactive, so nothing ships JavaScript.
- **Typed content collections.** The case-study rules (one number, one failure, 3 to 5 AI-use moments) live in `src/content.config.ts`. A page that breaks them fails the build instead of shipping half-done.
- **Datasheet styling: IBM Plex Sans and Plex Mono, ink on white, one cobalt accent.** Fonts are self-hosted (Latin only, about 75 KB total). Hairline rules and tables instead of cards, pills or shadows. Motion is CSS only (view transitions, scroll reveals) and is off under reduced-motion.
- **GitHub Actions to Pages.** Every PR builds (and so validates content); only `main` deploys.

## Run it

```sh
npm install
npm run dev      # http://localhost:4321
npm run build    # type-check, validate content, build to dist/
```

Requires Node 22.23 or later.

## Adding a project write-up

Each project also gets an animated schematic in `src/components/Schematic.astro` (add a case for the new id) and a signal colour in `global.css` under "Per-project signal colours". Schematics show what the system does, never a result.

Create `src/content/projects/<slug>.md`. The slug becomes `/projects/<slug>/`. Frontmatter:

| Field | Required | What goes in it |
| --- | --- | --- |
| `title`, `summary` | yes | Name, and one sentence for the home page. |
| `question` | yes | The question the project answers. |
| `area` | yes | Short theme label, e.g. "Efficiency". Shown on the home page card. |
| `status` | yes | `planned`, `in-progress` or `done`. |
| `order` | yes | Position on the home page, lowest first. |
| `repo` | no | Link to the project's own repo. |
| `stack` | no | List of tools, shown under the title. |
| `headline` | yes | The one number: `value`, optional `unit`, and `context` (what it measures, against what baseline). |
| `failure` | yes | The one failure: `title` and `detail` (what broke, how you noticed, what changed). |
| `aiMoments` | yes, 3 to 5 | Each has `task`, `model` (exact id), `harness`, `prompt` (real, not cleaned up), `accepted`, `rejected`, `why`. |
| `placeholder` | no | `true` shows a "Draft" banner on the page. Remove once nothing is TODO. |

The markdown body holds the narrative. The placeholder pages use four headings: *Why this question*, *Method*, *Results*, *What I'd do differently*. The page renders the number and the failure above the body and "How this was built" below it.

Curating AI moments: pick ones where you overruled or reshaped the output, not ones where it was simply right. The `why` field is what readers are looking for.

Essays go in `src/content/writing/` with `title`, `summary`, optional `date` and `placeholder`.

## Before going live

Search for `TODO` and replace or remove every one. `src/site.ts` holds the name and contact links.
