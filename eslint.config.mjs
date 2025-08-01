// @ts-check
import withNuxt from './.nuxt/eslint.config.mjs';
import eslintPluginPrettier from 'eslint-plugin-prettier';
import eslintConfigPrettier from 'eslint-config-prettier';
import unocss from '@unocss/eslint-config/flat';

export default withNuxt(
  // Your custom configs here
  unocss,
  {
    plugins: {
      prettier: eslintPluginPrettier
    },
    rules: {
      // Prettier integration
      'unocss/order': 'error', // Default is 'warn'
      'unocss/order-attributify': 'error', // Default is 'warn'
      'prettier/prettier': 'error',

      // Disable ESLint rules that conflict with Prettier
      'vue/html-self-closing': 'off',
      'vue/max-attributes-per-line': 'off',
      'vue/singleline-html-element-content-newline': 'off',
      'vue/multiline-html-element-content-newline': 'off',
      'vue/html-closing-bracket-newline': 'off',
      'vue/html-closing-bracket-spacing': 'off',
      'vue/html-indent': 'off',

      // Other useful rules
      'vue/multi-word-component-names': 'off',
      'no-console': 'warn',
      'no-debugger': 'error',

      // Apply prettier config to disable conflicting rules
      ...eslintConfigPrettier.rules
    }
  }
);
