import { expect, it } from 'vitest';
import { osmStyle } from '../src/lib/osmMap';

it('uses the standard OpenStreetMap raster tiles without a key', () => {
  const style = osmStyle();
  expect(Object.keys(style.sources)).toEqual(['osm']);
  const source = style.sources.osm;
  expect(source).toMatchObject({ type: 'raster', tileSize: 256, maxzoom: 19 });
  if (source.type !== 'raster') throw new Error('Unexpected source');
  expect(source.tiles).toEqual(['https://tile.openstreetmap.org/{z}/{x}/{y}.png']);
  expect(source.tiles![0]).not.toContain('key=');
});

it('keeps the OpenStreetMap attribution required by the tile usage policy', () => {
  const source = osmStyle().sources.osm;
  if (source.type !== 'raster') throw new Error('Unexpected source');
  expect(source.attribution).toContain('OpenStreetMap contributors');
  expect(source.attribution).toContain('https://www.openstreetmap.org/copyright');
});
