import js from '@eslint/js';
import prettier from 'eslint-config-prettier';
import { defineConfig } from 'eslint/config';
import reactHooks from 'eslint-plugin-react-hooks';
import reactRefresh from 'eslint-plugin-react-refresh';
import globals from 'globals';
import tseslint from 'typescript-eslint';

const databaseImports = {
  group: ['**/db/pool*', 'pg'],
  message: 'Only *.repository.ts files talk to the database. Move this query to the repository.',
};

const repositoryImports = {
  group: ['**/*.repository*'],
  message: 'Controllers and routes call services, never repositories.',
};

export default defineConfig([
  { ignores: ['**/dist', '**/node_modules'] },
  js.configs.recommended,
  tseslint.configs.recommended,
  {
    files: ['client/**/*.{ts,tsx}'],
    languageOptions: { globals: globals.browser },
    extends: [reactHooks.configs.flat.recommended, reactRefresh.configs.vite],
  },
  {
    files: ['server/**/*.ts', '*.js'],
    languageOptions: { globals: globals.node },
  },
  {
    files: ['server/src/**/*.service.ts'],
    rules: {
      'no-restricted-imports': ['error', { patterns: [databaseImports] }],
    },
  },
  {
    files: ['server/src/**/*.controller.ts', 'server/src/**/*.routes.ts'],
    rules: {
      'no-restricted-imports': ['error', { patterns: [databaseImports, repositoryImports] }],
    },
  },
  prettier,
  {
    rules: {
      curly: ['error', 'all'],
      eqeqeq: ['error', 'always'],
      'id-length': ['error', { min: 2 }],
      '@typescript-eslint/no-unused-vars': ['error', { args: 'none' }],
    },
  },
]);
