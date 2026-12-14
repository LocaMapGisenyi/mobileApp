import { existsSync, readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { expect, it } from 'vitest';

const publicDir = fileURLToPath(new URL('../public/', import.meta.url));

function pngSize(path: string) {
  const image = readFileSync(`${publicDir}/${path}`);
  expect(image.subarray(0, 8)).toEqual(Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]));
  return { width: image.readUInt32BE(16), height: image.readUInt32BE(20) };
}

it('provides an installable LocaMap manifest with correctly sized app icons', () => {
  const manifest = JSON.parse(readFileSync(`${publicDir}/manifest.json`, 'utf8'));

  expect(manifest.name).toBe('LocaMap');
  expect(manifest.short_name).toBe('LocaMap');
  expect(manifest.start_url).toBe('/');
  expect(manifest.scope).toBe('/');
  expect(manifest.display).toBe('standalone');
  expect(manifest.icons).toEqual(expect.arrayContaining([
    expect.objectContaining({ src: '/icons/icon-192.png', sizes: '192x192' }),
    expect.objectContaining({ src: '/icons/icon-512.png', sizes: '512x512', purpose: 'any' }),
  ]));
  expect(pngSize('icons/icon-192.png')).toEqual({ width: 192, height: 192 });
  expect(pngSize('icons/icon-512.png')).toEqual({ width: 512, height: 512 });
  expect(pngSize('icons/apple-touch-icon.png')).toEqual({ width: 180, height: 180 });
});

it('links the PWA manifest and registers its service worker in the Expo web shell', () => {
  const html = readFileSync(`${publicDir}/index.html`, 'utf8');
  expect(html).toContain('<link rel="manifest" href="/manifest.json"');
  expect(html).toContain("location.protocol === 'https:'");
  expect(html).toContain("navigator.serviceWorker.register('/sw.js', { scope: '/' })");
  expect(existsSync(`${publicDir}/sw.js`)).toBe(true);
  expect(existsSync(`${publicDir}/offline.html`)).toBe(true);
  const worker = readFileSync(`${publicDir}/sw.js`, 'utf8');
  expect(worker).toContain('if (url.origin !== self.location.origin) return;');
  expect(worker).toContain("if (!url.pathname.startsWith('/_expo/static/')) return;");
});
