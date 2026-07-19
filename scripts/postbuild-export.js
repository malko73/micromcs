#!/usr/bin/env node
/**
 * Post-build script for static export.
 * Copies prerendered HTML from .next/server/app/ to out/
 * and copies static assets (_next/static/*) alongside.
 *
 * This is a workaround for Next.js 15.5.18 where output: 'export'
 * does not generate out/ directory automatically.
 */
const fs = require('fs');
const path = require('path');

const projectRoot = path.resolve(__dirname, '..');
const outDir = path.join(projectRoot, 'out');
const serverDir = path.join(projectRoot, '.next', 'server', 'app');
const staticDir = path.join(projectRoot, '.next', 'static');

// Clean out/
fs.rmSync(outDir, { recursive: true, force: true });

// Collect all HTML files from .next/server/app/
const htmlFiles = [];
function walk(dir, basePath = '') {
  if (!fs.existsSync(dir)) return;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const fullPath = path.join(dir, entry.name);
    const relPath = basePath ? path.join(basePath, entry.name) : entry.name;
    if (entry.isDirectory()) {
      walk(fullPath, relPath);
    } else if (entry.name.endsWith('.html') && entry.isFile()) {
      // index.html at root → /index.html
      // index.html in subdir → /subdir/index.html → copy to /subdir/index.html
      const fileRelDir = path.dirname(relPath);
      const targetDir = path.join(outDir, fileRelDir);
      fs.mkdirSync(targetDir, { recursive: true });
      fs.copyFileSync(fullPath, path.join(targetDir, entry.name));
      htmlFiles.push(relPath);

      // Also copy as clean URL: /subdir/ → index.html
      if (entry.name === 'index.html') {
        const cleanDir = path.join(outDir, fileRelDir === '.' ? '' : fileRelDir);
        fs.mkdirSync(cleanDir, { recursive: true });
        fs.copyFileSync(fullPath, path.join(cleanDir, 'index.html'));
      }
    }
  }
}
walk(serverDir);

// Copy _next/static to out/_next/static
if (fs.existsSync(staticDir)) {
  const targetStatic = path.join(outDir, '_next', 'static');
  fs.cpSync(staticDir, targetStatic, { recursive: true });
}

// Copy public/ assets to out/
const publicDir = path.join(projectRoot, 'public');
if (fs.existsSync(publicDir)) {
  for (const entry of fs.readdirSync(publicDir, { withFileTypes: true })) {
    if (entry.isFile()) {
      fs.copyFileSync(
        path.join(publicDir, entry.name),
        path.join(outDir, entry.name)
      );
    }
  }
}

console.log(`Static export complete: ${htmlFiles.length} HTML files → out/`);
console.log('  Files:', htmlFiles);
