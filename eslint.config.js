import js from '@eslint/js'
import globals from 'globals'
import reactHooks from 'eslint-plugin-react-hooks'

export default [
  { ignores: ['dist/**', 'coverage/**', 'coverage-e2e/**', '.nyc_output/**', 'node_modules/**', 'public/mockServiceWorker.js'] },
  {
    files: ['src/**/*.{js,jsx}', 'tests/**/*.{js,jsx}', 'cypress/**/*.{js,jsx}'],
    languageOptions: {
      ecmaVersion: 'latest',
      sourceType: 'module',
      parserOptions: { ecmaFeatures: { jsx: true } },
      globals: { ...globals.browser, ...globals.node, ...globals.jest, ...globals.mocha, cy: 'readonly', Cypress: 'readonly' },
    },
    plugins: { 'react-hooks': reactHooks },
    rules: { ...js.configs.recommended.rules, ...reactHooks.configs.recommended.rules,
      'no-unused-vars': ['error', { varsIgnorePattern: '^[A-Z_]', argsIgnorePattern: '^_' }],
    },
  },
]
