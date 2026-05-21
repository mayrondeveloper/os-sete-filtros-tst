#!/usr/bin/env node
const { mkdirSync, cpSync, copyFileSync, existsSync } = require('node:fs');
const { resolve } = require('node:path');

const root = resolve(__dirname, '..');
const src = resolve(root, 'src');
const dist = resolve(root, 'dist');

mkdirSync(dist, { recursive: true });
mkdirSync(resolve(dist, 'js'), { recursive: true });
mkdirSync(resolve(dist, 'img'), { recursive: true });
mkdirSync(resolve(dist, 'css'), { recursive: true });

copyFileSync(resolve(src, 'index.html'), resolve(dist, 'index.html'));
cpSync(resolve(src, 'js'), resolve(dist, 'js'), { recursive: true });

const imgSrc = resolve(src, 'img');
if (existsSync(imgSrc)) {
  cpSync(imgSrc, resolve(dist, 'img'), { recursive: true });
}

console.log('✓ assets synced to dist/');
