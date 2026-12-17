import { defineConfig } from 'eslint/config'
import cmyr from 'eslint-config-cmyr/vue'

export default defineConfig([
    cmyr,
    {
        files: ['**/*.{ts,tsx,mts,cts}'],
        rules: {
            '@typescript-eslint/ban-ts-comment': [2, { 'ts-ignore': 'allow-with-description' }],
            '@typescript-eslint/explicit-function-return-type': 2,
            '@typescript-eslint/explicit-module-boundary-types': 0,
            '@typescript-eslint/no-empty-function': [2, { allow: ['arrowFunctions'] }],
            '@typescript-eslint/no-explicit-any': 2,
            '@typescript-eslint/no-non-null-assertion': 0,
        },
    },
    {
        files: ['**/*.vue'],
        rules: {
            'vue/no-multiple-template-root': 0,
        },
    },
])
