'use strict';

const fs = require('node:fs');
const path = require('node:path');

const root = path.resolve(__dirname, '..');
const output = path.join(root, 'dist');
const publicFiles = ['app.js', 'seed-products.json', 'icon.svg', 'manifest.webmanifest'];

fs.mkdirSync(output, { recursive: true });
for (const file of publicFiles) fs.copyFileSync(path.join(root, file), path.join(output, file));

const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
const appScript = '  <script src="app.js" defer></script>';
if (!html.includes(appScript)) throw new Error('Could not find the app script tag in index.html.');
const previewHtml = html.replace(appScript, `  <script>window.LOCALMARKET_STATIC_PREVIEW = true;</script>\n${appScript}`);
fs.writeFileSync(path.join(output, 'index.html'), previewHtml);
fs.copyFileSync(path.join(root, 'static-preview-privacy.html'), path.join(output, 'privacy.html'));

