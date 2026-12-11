import path from 'node:path';
import { defineConfig } from 'vitest/config';

export default defineConfig({
  resolve: {
    alias: {
      '@': path.resolve(import.meta.dirname, 'src'),
      '@root': path.resolve(import.meta.dirname, '.'),
    },
  },
  test: {
    environment: 'jsdom',
    environmentOptions: {
      jsdom: {
        url: 'http://localhost/',
      },
    },
    include: ['**/*.{test,spec}.?(c|m)[jt]s?(x)', '**/__tests__/**/*.[jt]s?(x)'],
    setupFiles: ['src/tests/setup-tests.ts'],
  },
});
