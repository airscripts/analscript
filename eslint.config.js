import js from '@eslint/js';
import globals from 'globals';

export default [
  // The documentation site is a separate package with its own tooling.
  { ignores: ['docs/**', 'coverage/**'] },

  js.configs.recommended,

  {
    languageOptions: {
      ecmaVersion: 'latest',
      sourceType: 'module',
      globals: globals.node,
    },
  },
];
