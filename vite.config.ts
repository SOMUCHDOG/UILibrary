import { defineConfig } from 'vite';

export default defineConfig({
  build: {
    lib: {
      entry: 'src/index.ts',
      name: 'UiLibrary',
      formats: ['es', 'cjs'],
      fileName: (format) => (format === 'es' ? 'index.js' : 'index.cjs')
    },
    sourcemap: true,
    rollupOptions: {
      external: ['lit']
    }
  },
  test: {
    environment: 'jsdom',
    coverage: {
      enabled: false,
      provider: 'v8',
      reporter: ['text', 'lcov'],
      include: ['src/components/**/*.ts'],
      thresholds: {
        lines: 85,
        functions: 85,
        branches: 80,
        statements: 85
      }
    }
  }
});
