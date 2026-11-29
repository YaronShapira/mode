import js from '@eslint/js';
import prettier from 'eslint-config-prettier';
import { defineConfig } from 'eslint/config';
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
  { ignores: ['coverage'] },
  js.configs.recommended,
  tseslint.configs.recommended,
  { languageOptions: { globals: globals.node } },
  {
    files: ['src/**/*.service.ts'],
    rules: {
      'no-restricted-imports': ['error', { patterns: [databaseImports] }],
    },
  },
  {
    files: ['src/**/*.controller.ts', 'src/**/*.routes.ts'],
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
