import { defineConfig } from 'vite';
import crossbind from 'crossbind';
import vue from '@vitejs/plugin-vue';
import { svelte } from '@sveltejs/vite-plugin-svelte';
import profileTiles from './probes/jobs/tiles.mjs';

const paged = process.env.VITE_PROFILE_JOBS === 'lists' && process.env.VITE_PROFILE_LIST_PAGED === '1';
export default defineConfig({ plugins: [vue(), svelte(), profileTiles(paged ? 448 : 2), crossbind()] });
