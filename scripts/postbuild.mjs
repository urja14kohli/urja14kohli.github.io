// After `vite build`: give every route a real index.html so direct links return 200 on GitHub Pages.
import { copyFileSync, mkdirSync, readFileSync, readdirSync } from 'node:fs'
const slugs = readdirSync('public/media', { withFileTypes: true }).filter((d) => d.isDirectory()).map((d) => d.name)
copyFileSync('dist/index.html', 'dist/404.html')
for (const r of ['research', 'projects']) {
  mkdirSync(`dist/${r}`, { recursive: true })
  copyFileSync('dist/index.html', `dist/${r}/index.html`)
}
for (const s of slugs) {
  mkdirSync(`dist/projects/${s}`, { recursive: true })
  copyFileSync('dist/index.html', `dist/projects/${s}/index.html`)
}
// Each project on the SO-101 page has its own address.
for (const [, c] of readFileSync('src/data/so101.ts', 'utf8').matchAll(/^    slug: '([^']+)'/gm)) {
  mkdirSync(`dist/projects/so101-arm/${c}`, { recursive: true })
  copyFileSync('dist/index.html', `dist/projects/so101-arm/${c}/index.html`)
}
console.log(`postbuild: 404.html + ${slugs.length} project pages`)
