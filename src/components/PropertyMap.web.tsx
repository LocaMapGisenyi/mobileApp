import ContentSkeleton from './ContentSkeleton';
import React, { forwardRef, useEffect, useImperativeHandle, useRef, useState } from 'react';
import { StyleSheet, View } from 'react-native';
import { Button, Text } from 'react-native-paper';
import { useTranslation } from 'react-i18next';
import { Map as WebMap, Marker, setWorkerUrl } from 'maplibre-gl';
import 'maplibre-gl/dist/maplibre-gl.css';
import { osmStyle } from '../lib/osmMap';
import { validCoordinate } from '../lib/mapTypes';
import type { Region } from '../lib/mapTypes';
import type { PropertyMapHandle, PropertyMapProps } from './PropertyMap.types';
import { colors } from '../theme';
export type { PropertyMapHandle, Region } from './PropertyMap.types';

function fitRegion(map: WebMap, region: Region, duration = 0) {
  if (!validCoordinate(region)) return;
  map.fitBounds([
    [region.longitude - region.longitudeDelta / 2, Math.max(-85, region.latitude - region.latitudeDelta / 2)],
    [region.longitude + region.longitudeDelta / 2, Math.min(85, region.latitude + region.latitudeDelta / 2)],
  ], { padding: 0, duration });
}

const SVG_NS = 'http://www.w3.org/2000/svg';

// Map pin with an optional price bubble above it; built with DOM APIs so labels are never parsed as HTML.
function pinElement(label: string | undefined, selected: boolean): HTMLButtonElement {
  const fill = selected ? colors.primaryDark : colors.primary;
  const element = document.createElement('button');
  element.type = 'button';
  Object.assign(element.style, { display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '2px',
    padding: '0', border: 'none', background: 'transparent', cursor: 'pointer',
    zIndex: selected ? '2' : '1', filter: 'drop-shadow(0 2px 3px rgba(37, 53, 31, 0.35))' });
  if (label) {
    const bubble = document.createElement('span');
    bubble.textContent = label;
    Object.assign(bubble.style, { padding: '3px 8px', borderRadius: '12px', font: '600 12px system-ui', whiteSpace: 'nowrap',
      background: selected ? fill : colors.surface, color: selected ? colors.onPrimary : colors.primaryDark,
      border: `1px solid ${fill}` });
    element.appendChild(bubble);
  }
  const size = selected ? 40 : 32;
  const svg = document.createElementNS(SVG_NS, 'svg');
  svg.setAttribute('viewBox', '0 0 24 32');
  svg.setAttribute('width', String(size * 0.75));
  svg.setAttribute('height', String(size));
  svg.setAttribute('aria-hidden', 'true');
  const body = document.createElementNS(SVG_NS, 'path');
  body.setAttribute('d', 'M12 0C5.4 0 0 5.3 0 11.9 0 20.8 12 32 12 32s12-11.2 12-20.1C24 5.3 18.6 0 12 0z');
  body.setAttribute('fill', fill);
  body.setAttribute('stroke', '#ffffff');
  body.setAttribute('stroke-width', '1.5');
  const dot = document.createElementNS(SVG_NS, 'circle');
  dot.setAttribute('cx', '12'); dot.setAttribute('cy', '12'); dot.setAttribute('r', '4.5');
  dot.setAttribute('fill', '#ffffff');
  svg.append(body, dot);
  element.appendChild(svg);
  return element;
}

const PropertyMap = forwardRef<PropertyMapHandle, PropertyMapProps>(function PropertyMap(props, ref) {
  const container = useRef<HTMLDivElement>(null);
  const map = useRef<WebMap | null>(null);
  const latest = useRef(props); latest.current = props;
  const [initial] = useState(props.initialRegion);
  const queued = useRef<Region | null>(null);
  const [ready, setReady] = useState(false);
  const [error, setError] = useState(false);
  const [attempt, setAttempt] = useState(0);
  const { t } = useTranslation();

  useImperativeHandle(ref, () => ({ animateToRegion(region, duration) {
    queued.current = region;
    if (map.current) fitRegion(map.current, region, duration);
  } }), []);

  useEffect(() => {
    let instance: WebMap | null = null;
    let observer: ResizeObserver | undefined;
    setReady(false); setError(false);
    try {
      if (!container.current) return;
      // Metro rewrites import.meta.url; serve the matching module worker from
      // Expo's public directory instead of MapLibre's inferred bundle URL.
      setWorkerUrl('/maplibre/maplibre-gl-worker.mjs');
      instance = new WebMap({ container: container.current,
        style: osmStyle(),
        center: [initial.longitude, initial.latitude], zoom: 14,
        interactive: latest.current.interactive !== false,
        attributionControl: { compact: true },
        maxZoom: 19, pitchWithRotate: false,
      });
      map.current = instance;
      instance.on('load', () => setReady(true));
      instance.on('error', () => setError(true));
      instance.on('click', event => {
        if (latest.current.interactive !== false) {
          const point = event.lngLat.wrap();
          latest.current.onMapPress?.({ latitude: point.lat, longitude: point.lng });
        }
      });
      instance.on('moveend', () => {
        if (!instance) return;
        const center = instance.getCenter().wrap(); const bounds = instance.getBounds();
        latest.current.onRegionChangeComplete?.({ latitude: center.lat, longitude: center.lng,
          latitudeDelta: Math.min(180, bounds.getNorth() - bounds.getSouth()),
          longitudeDelta: Math.min(360, bounds.getEast() - bounds.getWest()) });
      });
      fitRegion(instance, queued.current ?? initial);
      observer = new ResizeObserver(() => instance?.resize());
      observer.observe(container.current);
    } catch { setError(true); }
    return () => { observer?.disconnect(); map.current = null; instance?.remove(); };
  }, [attempt, initial]);

  useEffect(() => {
    const instance = map.current;
    if (!ready || !instance) return;
    const markers = props.markers.filter(validCoordinate).map(point => {
      const element = pinElement(point.label, !!point.selected);
      element.setAttribute('aria-label', point.title || point.label || t('map.locationMarker'));
      element.title = point.title || '';
      element.addEventListener('click', event => {
        event.stopPropagation();
        if (latest.current.interactive !== false) latest.current.onMarkerPress?.(point.id);
      });
      // anchor 'bottom' puts the pin tip exactly on the coordinate.
      const marker = new Marker({ element, anchor: 'bottom', draggable: props.interactive !== false && !!point.draggable })
        .setLngLat([point.longitude, point.latitude]).addTo(instance);
      marker.on('dragend', () => {
        const position = marker.getLngLat().wrap();
        latest.current.onMarkerDragEnd?.(point.id, { latitude: position.lat, longitude: position.lng });
      });
      return marker;
    });
    return () => markers.forEach(marker => marker.remove());
  }, [ready, props.markers, props.interactive, t]);

  return <View style={[styles.root, props.style]}>
    <div ref={container} aria-label={t('map.title')} style={{ position: 'absolute', inset: 0 }} />
    {!ready && !error && <ContentSkeleton variant="map" style={styles.loading} />}
    {error && <View style={styles.error}>
      <Text accessibilityRole="alert">{t('map.networkError')}</Text>
      <Button onPress={() => setAttempt(value => value + 1)}>{t('common.retry')}</Button>
    </View>}
  </View>;
});

const styles = StyleSheet.create({
  root: { overflow: 'hidden', backgroundColor: colors.surface },
  loading: { position: 'absolute', top: 0, bottom: 0, left: 0, right: 0, backgroundColor: colors.surface },
  error: { position: 'absolute', top: 8, left: 8, right: 8, padding: 12, borderRadius: 8, backgroundColor: colors.white },
});
export default PropertyMap;
