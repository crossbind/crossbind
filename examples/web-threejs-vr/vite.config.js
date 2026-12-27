import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import crossbind from 'crossbind';

export default defineConfig({ plugins: [react(), crossbind()] });
