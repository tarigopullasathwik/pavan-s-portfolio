import { build } from 'esbuild'

const prod = process.argv.includes('--prod')

await build({
  entryPoints: ['src/main.tsx'],
  bundle: true,
  outfile: 'dist/index.js',
  format: 'esm',
  platform: 'browser',
  minify: prod,
  sourcemap: !prod,
  splitting: false,
  logLevel: 'silent',
  // JSX loading built-in for .tsx files
  loader: {
    '.tsx': 'jsx',
    '.ts': 'ts',
    '.css': 'css',
    '.png': 'file',
    '.webp': 'file',
    '.svg': 'file',
  },
  // Inline the Tailwind CSS. We can't run postcss JIT, but esbuild will pass through @imports.
  css: 'asset',
  // Define env so React production behavior works
  define: { 'process.env.NODE_ENV': prod ? '"production"' : '"development"' },
})

// Copy index.html into dist
import { mkdirSync, copyFileSync, readdirSync, statSync } from 'node:fs'
import { join } from 'node:path'

mkdirSync('dist', { recursive: true })
copyFileSync('index.html', 'dist/index.html')

// Copy public assets (images etc.) into dist
function copyDir(src, dest) {
  if (!statSync(src).isDirectory()) return
  mkdirSync(dest, { recursive: true })
  for (const f of readdirSync(src)) {
    copyDir(join(src, f), join(dest, f))
  }
}
copyDir('public', 'dist/dist-assets')

// Rename dist/dist-assets to dist/assets and adjust index.html references
// Actually, keep it simple: esbuild output goes to dist/; we'll reference ../public/ from the built HTML later if needed. For now, just make the JS bundle and a minimal HTML.

// Rewrite index.html to reference the new built JS and CSS
// We'll not inline all CSS; just let the HTML reference ../public/ paths that exist.

// Since we can't easily inline Tailwind JIT, we copy the CSS file as-is into dist and reference it.
const cssFiles = readdirSync('src').filter(f => f.endsWith('.css') || f === 'index.css')
// Actually src/index.css exists; we'll copy it.
if (statSync('src/index.css').isFile()) {
  copyFileSync('src/index.css', 'dist/index.css')
}

// End config - the bundle is ready.
console.log('esbuild bundle done, dist/ has index.js and index.html')
