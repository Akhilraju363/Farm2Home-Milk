// Baseline ESLint config for the Farm2Home frontend (flat config, ESLint 10).
// The codebase predates any lint setup, so `@typescript-eslint/no-explicit-any`
// is left off for now (tracked as tech debt) rather than forcing a wide refactor.
// Everything else in the recommended sets is enforced so regressions are caught.
import js from '@eslint/js'
import globals from 'globals'
import reactHooks from 'eslint-plugin-react-hooks'
import tseslint from 'typescript-eslint'

export default tseslint.config(
  { ignores: ['dist', 'node_modules', 'coverage', 'vite.config.ts', '*.cjs'] },
  js.configs.recommended,
  tseslint.configs.recommended,
  {
    files: ['**/*.{ts,tsx}'],
    languageOptions: {
      ecmaVersion: 'latest',
      sourceType: 'module',
      globals: { ...globals.browser, ...globals.node },
    },
    plugins: { 'react-hooks': reactHooks },
    rules: {
      // Same two rules eslint-plugin-react-hooks v4's "recommended" set enabled. v7's
      // recommended set adds the React Compiler rules, which this codebase hasn't adopted.
      'react-hooks/rules-of-hooks': 'error',
      'react-hooks/exhaustive-deps': 'warn',
      '@typescript-eslint/no-explicit-any': 'off',
      '@typescript-eslint/no-unused-vars': [
        'error',
        { argsIgnorePattern: '^_', varsIgnorePattern: '^_' },
      ],
    },
  },
)
