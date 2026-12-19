/// <reference types="geojson" />
import type { Map, MapOptions } from 'mapbox-gl';

export function createMap(options: MapOptions & { accessToken: string }): Promise<Map>;
