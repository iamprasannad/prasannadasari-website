import { readFileSync } from 'node:fs';
import vm from 'node:vm';
import test from 'node:test';
import assert from 'node:assert/strict';

const layout = readFileSync(new URL('../src/layouts/BaseLayout.astro', import.meta.url), 'utf8');
const script = layout.match(/<!-- FOUC-free theme initialization -->\s*<script is:inline>([\s\S]*?)<\/script>/)[1];
function initialize(saved, blocked = false) {
  const classes = new Set();
  const attrs = {};
  const meta = {};
  const root = { classList: {toggle: (name, value) => value ? classes.add(name) : classes.delete(name), add: name => classes.add(name), remove: name => classes.delete(name)}, setAttribute: (name, value) => attrs[name] = value };
  vm.runInNewContext(script, {
    localStorage: {getItem: () => {if (blocked) throw Error('Storage blocked'); return saved;}},
    window: {matchMedia: () => ({matches: false})},
    document: {documentElement: root, querySelector: () => ({setAttribute: (name, value) => meta[name] = value})},
  });
  return {dark: classes.has('dark'), theme: attrs['data-theme']};
}
test('new visitors see light even when the system is not light', () => assert.deepEqual(initialize(null), {dark:false, theme:'light'}));
test('a saved dark choice is respected', () => assert.deepEqual(initialize('dark'), {dark:true, theme:'dark'}));
test('invalid saved choices fall back to light', () => assert.deepEqual(initialize('invalid'), {dark:false, theme:'light'}));
test('blocked storage still produces a light theme', () => assert.deepEqual(initialize(null, true), {dark:false, theme:'light'}));
test('the server-rendered theme is light', () => assert.match(layout, /<html lang="en" data-theme="light">/));
