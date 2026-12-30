import js from '@eslint/js'
import globals from 'globals'
import stylistic from '@stylistic/eslint-plugin'
import { defineConfig, globalIgnores } from 'eslint/config'

export default defineConfig([
    globalIgnores(['dist']),
    {
        files: ['**/*.{js,mjs}'],
        extends: [js.configs.recommended],
        plugins: { '@stylistic': stylistic },
        languageOptions: { globals: globals.node },
        rules: {
            '@stylistic/indent': ['error', 4],
            '@stylistic/linebreak-style': ['error', 'unix'],
            '@stylistic/quotes': ['error', 'single'],
            '@stylistic/semi': ['error', 'never'],
        },
    },
    { files: ['**/*.js'], languageOptions: { sourceType: 'commonjs' } },
])
