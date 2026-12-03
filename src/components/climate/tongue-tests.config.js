import { defineConfig } from 'vitest/config';
import { fileURLToPath } from 'node:url';

export default defineConfig({
  resolve: { alias: { '@': fileURLToPath(new URL('../../', import.meta.url)) } },
  test: {
    environment: 'jsdom',
    include: [
      'src/components/climate/tongueCoverage.test.jsx',
      'src/components/climate/subjectMarkPaths.test.jsx',
    ],
  },
});