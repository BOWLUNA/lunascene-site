import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';

const root = new URL('../', import.meta.url);
const text = path => readFileSync(new URL(path, root), 'utf8').replaceAll('\r\n', '\n');
const dir = 'downloads/v0.1.0-rc.1/';
const file = 'LunaScene-0.1.0-rc.1-runtime.tar.gz';
const hash = 'd2ba488b84f4be20dddd2308cecd51a357a0f5aaa209cb11e044f363f1b134f7';
const home = text('index.html');
const guides = ['guide/index.html', 'guide/en/index.html'].map(text);

test('the standard Linux runtime matches the published checksum and size', () => {
  const bytes = readFileSync(new URL(dir + file, root));
  assert.equal(bytes.length, 8653498);
  assert.equal(createHash('sha256').update(bytes).digest('hex'), hash);
  assert.equal(text(dir + 'SHA256SUMS.txt'), hash + '  ' + file + '\n');
  const metadata = JSON.parse(home.match(/<script type="application\/ld\+json">([\s\S]+?)<\/script>/)[1]);
  assert.equal(metadata.downloadUrl, 'https://lunascene.bowluna.com/' + dir + file);
  assert.equal(metadata.softwareVersion, '0.1.0-rc.1');
});

test('both downloads work as static same-origin links without JavaScript', () => {
  for (const html of [home, ...guides]) {
    const links = new Set([...html.matchAll(/<a\b[^>]*\bhref="([^"]+)"[^>]*\bdownload\b[^>]*>/g)].map(m => m[1]));
    assert.deepEqual(links, new Set(['/' + dir + file, '/' + dir + 'SHA256SUMS.txt']));
    assert.ok(html.includes(hash));
  }
});

test('homepage, alternate language and recovery paths link to the guides', () => {
  const error = text('404.html');
  const script = text('assets/site.js');
  for (const path of ['/guide/', '/guide/en/']) {
    assert.ok(error.includes('href="' + path + '"'));
    assert.ok(script.includes("'" + path + "'"));
    assert.ok(text('sitemap.xml').includes('https://lunascene.bowluna.com' + path + '</loc>'));
  }
  assert.match(home, /href="\/guide\/" data-copy="guide"/);
  assert.match(guides[0], /href="\/guide\/en\/" lang="en"/);
  assert.match(guides[1], /href="\/guide\/" lang="zh-CN"/);
});

test('both guides use identical commands with distinct outer and inner checksums', () => {
  const [cn, en] = guides.map(html => [...html.matchAll(/<code id="(\w+)">([\s\S]*?)<\/code>/g)].map(m => m.slice(1)));
  assert.deepEqual(cn, en);
  assert.deepEqual(cn.map(([key]) => key), ['verify', 'start']);
  assert.ok(cn[0][1].includes('file=' + file));
  assert.ok(cn[0][1].includes('hash=' + hash));
  assert.match(cn[0][1], /sha256sum -c SHA256SUMS\.txt\s+mkdir workbench\s+tar -xzf/);
  assert.match(cn[0][1], /sha256sum --quiet -c SHA256SUMS\n/);
  assert.match(cn[1][1], /lunascene\.mjs serve --port 0 --json/);
});
