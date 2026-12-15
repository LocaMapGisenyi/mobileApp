import type { StyleSpecification } from 'maplibre-gl';

// Standard OpenStreetMap tiles: no key needed. The OSM tile usage policy requires
// visible attribution and moderate traffic; move to a paid OSM-based provider if usage grows.
export function osmStyle(): StyleSpecification {
  return {
    version: 8,
    sources: {
      osm: {
        type: 'raster', tileSize: 256, maxzoom: 19,
        tiles: ['https://tile.openstreetmap.org/{z}/{x}/{y}.png'],
        attribution: '&copy; <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">OpenStreetMap contributors</a>',
      },
    },
    layers: [{ id: 'osm-map', type: 'raster', source: 'osm' }],
  };
}
