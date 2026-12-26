import js from '@eslint/js';
import prettier from 'eslint-config-prettier';
import { defineConfig } from 'eslint/config';
import reactHooks from 'eslint-plugin-react-hooks';
import reactRefresh from 'eslint-plugin-react-refresh';
import sonarjs from 'eslint-plugin-sonarjs';
import vitest from '@vitest/eslint-plugin';
import globals from 'globals';
import tseslint from 'typescript-eslint';

const testFiles = ['src/**/*.test.{ts,tsx}'];

const arrayMethods = 'map|flatMap|filter|forEach|reduce|some|every|find|findIndex';

const nestedArrayCallback = {
  selector: `CallExpression[callee.property.name=/^(${arrayMethods})$/] :function CallExpression[callee.property.name=/^(${arrayMethods})$/]`,
  message: 'Nested array callbacks are hard to read. Use a for...of loop and push.',
};

const awaitInsideCall = {
  selector: 'CallExpression > AwaitExpression.arguments',
  message: 'Await into a named const first, then pass the const.',
};

const awaitInsideIf = {
  selector: 'IfStatement > AwaitExpression.test, IfStatement > UnaryExpression.test > AwaitExpression',
  message: 'Await into a named const first, then test the const.',
};

const errorWrappedInObject = {
  selector: "CallExpression[callee.property.name='error'] > ObjectExpression > Property[key.name='error']",
  message: 'Pass the error as is: console.error(message, error).',
};

export default defineConfig([
  { ignores: ['dist'] },
  js.configs.recommended,
  { languageOptions: { globals: globals.browser } },
  tseslint.configs.strict,
  tseslint.configs.stylistic,
  {
    files: ['src/**/*.{ts,tsx}'],
    extends: [reactHooks.configs.flat.recommended, reactRefresh.configs.vite],
  },
  {
    files: ['src/**/*.{ts,tsx}'],
    ignores: testFiles,
    extends: [sonarjs.configs.recommended],
    rules: {
      'sonarjs/argument-type': 'off',
      'sonarjs/deprecation': 'off',
      'sonarjs/unused-import': 'off',
      'sonarjs/no-unused-vars': 'off',
      'sonarjs/null-dereference': 'off',
      'sonarjs/todo-tag': 'off',
      'sonarjs/fixme-tag': 'off',
      'sonarjs/no-alphabetical-sort': 'off',
      'sonarjs/cognitive-complexity': 'warn',
    },
  },
  {
    files: ['src/**/*.{ts,tsx}'],
    languageOptions: {
      parserOptions: { projectService: true, tsconfigRootDir: import.meta.dirname },
    },
    rules: {
      '@typescript-eslint/no-floating-promises': 'error',
      '@typescript-eslint/no-misused-promises': 'error',
      '@typescript-eslint/return-await': ['error', 'error-handling-correctness-only'],
      '@typescript-eslint/no-unnecessary-type-assertion': 'error',
      '@typescript-eslint/restrict-template-expressions': 'error',
      '@typescript-eslint/no-base-to-string': 'error',
      '@typescript-eslint/switch-exhaustiveness-check': 'error',
      '@typescript-eslint/prefer-optional-chain': 'error',
      '@typescript-eslint/only-throw-error': 'error',
      '@typescript-eslint/prefer-promise-reject-errors': 'error',
      '@typescript-eslint/await-thenable': 'error',
      '@typescript-eslint/require-array-sort-compare': 'error',
      '@typescript-eslint/no-unsafe-argument': 'error',
      '@typescript-eslint/no-unsafe-assignment': 'error',
      '@typescript-eslint/no-unsafe-call': 'error',
      '@typescript-eslint/no-unsafe-member-access': 'error',
      '@typescript-eslint/no-unsafe-return': 'error',
      '@typescript-eslint/require-await': 'error',
      '@typescript-eslint/no-deprecated': 'error',
      '@typescript-eslint/use-unknown-in-catch-callback-variable': 'error',
      '@typescript-eslint/no-unnecessary-type-conversion': 'error',
      '@typescript-eslint/no-unnecessary-type-parameters': 'error',
      '@typescript-eslint/no-unnecessary-template-expression': 'error',
      '@typescript-eslint/prefer-includes': 'error',
      '@typescript-eslint/prefer-string-starts-ends-with': 'error',
      '@typescript-eslint/prefer-regexp-exec': 'error',
      '@typescript-eslint/prefer-reduce-type-parameter': 'error',
      '@typescript-eslint/no-unnecessary-type-arguments': 'error',
      '@typescript-eslint/prefer-return-this-type': 'error',
      '@typescript-eslint/no-redundant-type-constituents': 'error',
      '@typescript-eslint/restrict-plus-operands': 'error',
      '@typescript-eslint/prefer-find': 'error',
      '@typescript-eslint/no-implied-eval': 'error',
      '@typescript-eslint/no-unnecessary-condition': 'error',
      '@typescript-eslint/prefer-nullish-coalescing': 'error',
      '@typescript-eslint/no-useless-default-assignment': 'error',
      '@typescript-eslint/no-unnecessary-boolean-literal-compare': 'error',
      '@typescript-eslint/promise-function-async': 'error',
      '@typescript-eslint/no-unsafe-class-instance-assignment': 'error',
    },
  },
  prettier,
  {
    rules: {
      curly: ['error', 'all'],
      eqeqeq: ['error', 'always'],
      'id-length': ['error', { min: 2 }],
      'max-depth': ['error', 4],
      '@typescript-eslint/no-unused-vars': ['error', { args: 'none' }],
      'no-fallthrough': ['error', { allowEmptyCase: true }],
      'padding-line-between-statements': [
        'error',
        { blankLine: 'always', prev: '*', next: ['return', 'if', 'for', 'block-like'] },
        { blankLine: 'always', prev: ['const', 'let'], next: '*' },
        { blankLine: 'any', prev: ['const', 'let'], next: ['const', 'let'] },
        { blankLine: 'always', prev: 'block-like', next: '*' },
      ],
      'lines-between-class-members': ['error', 'always', { exceptAfterSingleLine: true }],
      'object-shorthand': 'error',
      'prefer-template': 'error',
      'no-else-return': ['error', { allowElseIf: false }],
      'no-unneeded-ternary': 'error',
      'no-useless-rename': 'error',
      'prefer-arrow-callback': 'error',
      'prefer-spread': 'error',
      'arrow-body-style': ['error', 'as-needed'],
      'dot-notation': 'error',
      'no-useless-return': 'error',
      'guard-for-in': 'error',
      'no-duplicate-imports': 'error',
      'no-useless-concat': 'error',
      'default-param-last': 'error',
      'no-lonely-if': 'error',
      radix: 'error',
      'no-param-reassign': 'error',
      'no-console': ['error', { allow: ['info', 'warn', 'error'] }],
      'no-restricted-syntax': ['error', nestedArrayCallback, awaitInsideCall, awaitInsideIf, errorWrappedInObject],
    },
  },
  {
    files: testFiles,
    plugins: { vitest },
    rules: {
      'vitest/no-focused-tests': 'error',
      'vitest/valid-expect': 'error',
      'vitest/no-conditional-expect': 'error',
      '@typescript-eslint/no-unsafe-class-instance-assignment': 'off',
      'no-restricted-syntax': ['error', nestedArrayCallback, awaitInsideIf, errorWrappedInObject],
    },
  },
]);
