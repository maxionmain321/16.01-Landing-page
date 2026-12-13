/**
 * Writes the Markdown copy of every money page into public/ (public/pricing.md, public/index.md, public/results/<case>.md)
 * so it is served as a static file at <page path>.md. Runs as `prebuild`. The copies are rendered from the same components
 * and content the pages use (lib/markdown/render.tsx), never hand-copied. Generated, gitignored.
 * Bundled with esbuild because the app router refuses to import react-dom/server inside the Next build.
 */
import { build } from 'esbuild'
import { mkdirSync, writeFileSync, rmSync, readFileSync } from 'node:fs'
import { createRequire } from 'node:module'
import { dirname, join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { tmpdir } from 'node:os'

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const out = join(tmpdir(), `md-bundle-${process.pid}.cjs`)

await build({
  stdin: {
    contents: `export { markdownFor } from './lib/markdown/render'\nexport { MD_PATHS, mdUrlPath } from './lib/markdown/paths'\nexport { truckingStates, csvFor, hubCsv } from './lib/trucking-data'`,
    resolveDir: root,
    loader: 'ts',
  },
  bundle: true,
  platform: 'node',
  format: 'cjs',
  outfile: out,
  jsx: 'automatic',
  alias: { '@': root },
  logLevel: 'error',
  define: { 'process.env.NODE_ENV': '"production"' },
})

const { markdownFor, MD_PATHS, mdUrlPath, truckingStates, csvFor, hubCsv } = createRequire(import.meta.url)(out)
rmSync(out, { force: true })

const SITE = 'https://www.maxionlabs.com'
// /llms-full.txt: every Markdown copy in MD_PATHS order, then the committed public/roi.md, each under a URL header line.
const full = []
for (const p of MD_PATHS) {
  const md = markdownFor(p)
  if (!md) throw new Error(`no Markdown for ${p}`)
  const file = join(root, 'public', mdUrlPath(p))
  mkdirSync(dirname(file), { recursive: true })
  writeFileSync(file, md)
  full.push(`===== ${SITE}${mdUrlPath(p)} =====\n\n${md.trim()}\n`)
}
full.push(`===== ${SITE}/roi.md =====\n\n${readFileSync(join(root, 'public', 'roi.md'), 'utf8').trim()}\n`)
writeFileSync(
  join(root, 'public', 'llms-full.txt'),
  `# Maxionlabs, full text\n\nEvery Markdown copy of maxionlabs.com in one file, generated at build time from the same content as the pages. Index: ${SITE}/llms.txt\n\n${full.join('\n')}`,
)
// /data/trucking/<st>.csv: every number on a state page (lib/trucking-data.ts csvFor), plus states.csv for the hub. Generated, gitignored.
const csvDir = join(root, 'public', 'data', 'trucking')
mkdirSync(csvDir, { recursive: true })
const states = truckingStates()
for (const d of states) writeFileSync(join(csvDir, `${d.state.toLowerCase()}.csv`), csvFor(d))
writeFileSync(join(csvDir, 'states.csv'), hubCsv(states))
console.log(`trucking data: wrote ${states.length} state CSVs and states.csv to public/data/trucking/`)
console.log(`markdown copies: wrote ${MD_PATHS.length} files and llms-full.txt (${full.length} sections) to public/`)
