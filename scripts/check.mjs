#!/usr/bin/env node
import { existsSync, readFileSync, statSync } from 'node:fs';
import { spawnSync } from 'node:child_process';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { dirname, join, resolve } from 'node:path';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const failures = [];

function fail(message) {
  failures.push(message);
}

function filePath(name) {
  return join(root, name.replace(/^\.\//, ''));
}

function requireFile(name) {
  if (!existsSync(filePath(name))) {
    fail(`missing file: ${name}`);
    return false;
  }
  return true;
}

function readJson(name) {
  try {
    return JSON.parse(readFileSync(filePath(name), 'utf8'));
  } catch (error) {
    fail(`${name}: invalid JSON (${error.message})`);
    return undefined;
  }
}

const pkg = readJson('package.json');

if (pkg) {
  if (pkg.private === true) fail('package.json: private must not be true for a publishable package');
  if (typeof pkg.name !== 'string' || pkg.name.startsWith('@local/')) fail('package.json: use a publishable package name');
  for (const field of ['version', 'description', 'license']) {
    if (typeof pkg[field] !== 'string' || pkg[field].trim() === '') fail(`package.json: missing ${field}`);
  }
  if (!pkg.repository || typeof pkg.repository.url !== 'string' || pkg.repository.url.trim() === '') {
    fail('package.json: repository.url is required to link the npm package to the repository');
  }
  if (!pkg.engines || typeof pkg.engines.dsh !== 'string' || pkg.engines.dsh.trim() === '') {
    fail('package.json: engines.dsh is required');
  }
  if (!pkg.dsh || !pkg.dsh.bundle || typeof pkg.dsh.bundle.patch !== 'string') {
    fail('package.json: dsh.bundle.patch is required');
  }
  if (!pkg.dsh || !pkg.dsh.client) fail('package.json: dsh.client is required');

  for (const file of [
    'index.js',
    'client.js',
    'cordis.patch.yml',
    'icon.svg',
    'README.md',
    'README.en.md',
    'plugin-detail.zh.md',
    'plugin-detail.en.md',
    'LICENSE',
  ]) {
    requireFile(file);
  }

  if (pkg.dsh && pkg.dsh.bundle && pkg.dsh.bundle.patch) requireFile(pkg.dsh.bundle.patch);
  for (const entry of Object.values(pkg.exports || {})) {
    if (typeof entry !== 'string') continue;
    const target = entry.replace(/^\.\//, '');
    if (!target.includes('*')) requireFile(target);
  }
}

const patchPath = filePath('cordis.patch.yml');
const patch = existsSync(patchPath) ? readFileSync(patchPath, 'utf8') : '';
if (!/^\s*-\s*insert:/m.test(patch)) fail('cordis.patch.yml: expected an insert entry');
if (pkg && !patch.includes(pkg.name)) fail(`cordis.patch.yml: row must use package name ${pkg.name}`);

for (const locale of ['en', 'zh']) {
  const name = `locale/${locale}.json`;
  if (!requireFile(name)) continue;
  const data = readJson(name);
  const meta = data && data.meta;
  if (!meta || typeof meta.title !== 'string' || meta.title.trim() === '') fail(`${name}: meta.title is required`);
  if (!meta || typeof meta.description !== 'string' || meta.description.trim() === '') fail(`${name}: meta.description is required`);
  if (meta && meta.detail) requireFile(meta.detail);
}

const iconPath = filePath('icon.svg');
if (existsSync(iconPath)) {
  if (statSync(iconPath).size > 256 * 1024) fail('icon.svg exceeds 256 KiB');
  if (!/<svg[\s>]/.test(readFileSync(iconPath, 'utf8'))) fail('icon.svg does not look like an SVG document');
}

for (const file of ['index.js', 'client.js']) {
  if (!existsSync(filePath(file))) continue;
  const result = spawnSync(process.execPath, ['--check', filePath(file)], { encoding: 'utf8' });
  if (result.status !== 0) fail(`${file}: syntax check failed\n${(result.stderr || '').trim()}`);
}

let definition;
const previousWindow = globalThis.window;
globalThis.window = {
  __ModuleLoader__: {
    load(value) {
      definition = value;
    },
  },
};

try {
  await import(pathToFileURL(filePath('client.js')).href + `?check=${Date.now()}`);
  if (!definition) {
    fail('client.js: no ModuleLoader definition was registered');
  } else {
    if (pkg && definition.id !== pkg.name) {
      fail(`client.js: module id ${definition.id} must equal package name ${pkg.name}`);
    }
    const React = {
      createElement() { return {}; },
      useState(initial) { return [typeof initial === 'function' ? initial() : initial, () => {}]; },
      useEffect() {},
      useRef(initial) { return { current: initial === undefined ? null : initial }; },
    };
    const plugin = definition.factory((name) => {
      if (name !== 'react') throw new Error(`unexpected require: ${name}`);
      return React;
    });
    if (!plugin || typeof plugin.apply !== 'function') fail('client.js: factory must return a plugin with apply()');
    if (
      !plugin
      || !Array.isArray(plugin.inject)
      || !['slots', 'locale', 'theme'].every((name) => plugin.inject.includes(name))
    ) {
      fail('client.js: client plugin must inject slots, locale, and theme');
    }
  }
} catch (error) {
  fail(`client.js: factory smoke test failed: ${error instanceof Error ? error.message : String(error)}`);
} finally {
  if (previousWindow === undefined) delete globalThis.window;
  else globalThis.window = previousWindow;
}

if (failures.length > 0) {
  console.error('dsh-easybf check failed:');
  for (const failure of failures) console.error(` - ${failure}`);
  process.exit(1);
}

console.log(`dsh-easybf check passed${pkg ? ` (${pkg.name}@${pkg.version})` : ''}`);
