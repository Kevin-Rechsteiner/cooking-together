// https://docs.expo.dev/guides/using-eslint/
const { defineConfig, globalIgnores } = require('eslint/config');
const expoConfig = require('eslint-config-expo/flat');
const prettierConfig = require('eslint-config-prettier/flat');

module.exports = defineConfig([
  globalIgnores(['node_modules/*', 'dist/*', 'coverage/*', '.expo/*', 'expo-env.d.ts']),
  expoConfig,
  {
    rules: {
      eqeqeq: ['error', 'always'],
      'no-console': ['warn', { allow: ['warn', 'error'] }],
    },
  },
  // Schaltet Regeln aus, die sich mit Prettier überschneiden. Formatiert wird mit Prettier.
  prettierConfig,
]);
