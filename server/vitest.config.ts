import { defineConfig } from 'vitest/config';

export default defineConfig({
  test: {
    env: { DATABASE_URL: 'postgres://unit-tests@localhost:1/no-database' },
    coverage: {
      include: ['src/**/*.service.ts', 'src/middleware/**/*.ts', 'src/utils/**/*.ts'],
      thresholds: {
        perFile: true,
        lines: 80,
        functions: 80,
        branches: 80,
        statements: 80,
      },
    },
  },
});
