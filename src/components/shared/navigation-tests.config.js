import { defineConfig } from 'vitest/config';
import { fileURLToPath } from 'node:url';

export default defineConfig({
  resolve: { alias: { '@': fileURLToPath(new URL('../../', import.meta.url)) } },
  test: {
    environment: 'jsdom',
    include: [
      'src/components/shared/recordRoutes.test.js',
      'src/components/shared/RoutePrefetcher.test.jsx',
      'src/components/shared/PerformanceOptimizer.test.jsx',
    ],
  },
});