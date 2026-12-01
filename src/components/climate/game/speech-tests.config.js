import { defineConfig } from 'vitest/config';
import { fileURLToPath } from 'node:url';

export default defineConfig({
  resolve: { alias: { '@': fileURLToPath(new URL('../../../', import.meta.url)) } },
  test: {
    environment: 'jsdom',
    include: ['src/components/climate/game/cardSpeech.test.jsx'],
  },
});