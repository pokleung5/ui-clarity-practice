import eslint from '@eslint/js';
import stylistic from '@stylistic/eslint-plugin';
import angular from 'angular-eslint';
import tseslint from 'typescript-eslint';
import importPlugin from 'eslint-plugin-import';
import nx from '@nx/eslint-plugin';

export default tseslint.config(
  {
    ignores: ['dist/**', 'coverage/**', '.angular/**'],
  },
  {
    files: ['**/*.ts'],
    extends: [
      eslint.configs.recommended,
      ...tseslint.configs.recommended,
      ...angular.configs.tsRecommended,
    ],
    processor: angular.processInlineTemplates,
    plugins: { '@stylistic': stylistic, '@nx': nx, import: importPlugin },
    rules: {
      '@nx/enforce-module-boundaries': [
        'error',
        {
          allow: [],
          allowCircularSelfDependency: true,
          depConstraints: [
            {
              sourceTag: 'layer:util',
              onlyDependOnLibsWithTags: ['layer:util'],
            },
            {
              sourceTag: 'layer:foundation',
              onlyDependOnLibsWithTags: ['layer:foundation', 'layer:util'],
            },
            {
              sourceTag: 'layer:core',
              onlyDependOnLibsWithTags: ['layer:core', 'layer:util'],
            },
            {
              sourceTag: 'layer:data-access',
              onlyDependOnLibsWithTags: ['layer:data-access', 'layer:core', 'layer:util'],
            },
            {
              sourceTag: 'layer:atom',
              onlyDependOnLibsWithTags: [
                'layer:atom',
                'layer:foundation',
                'layer:util',
                'layer:core',
              ],
            },
            {
              sourceTag: 'layer:molecule',
              onlyDependOnLibsWithTags: [
                'layer:molecule',
                'layer:atom',
                'layer:foundation',
                'layer:util',
                'layer:core',
              ],
            },
            {
              sourceTag: 'layer:organism',
              onlyDependOnLibsWithTags: [
                'layer:organism',
                'layer:molecule',
                'layer:atom',
                'layer:foundation',
                'layer:util',
                'layer:core',
              ],
            },
            {
              sourceTag: 'layer:feature',
              onlyDependOnLibsWithTags: [
                'layer:feature',
                'layer:organism',
                'layer:molecule',
                'layer:atom',
                'layer:foundation',
                'layer:util',
                'layer:core',
                'layer:data-access',
              ],
            },
            {
              sourceTag: 'layer:app',
              onlyDependOnLibsWithTags: ['*'],
            },
            {
              sourceTag: 'scope:shared',
              onlyDependOnLibsWithTags: ['scope:shared'],
            },
            {
              sourceTag: 'scope:appointments',
              onlyDependOnLibsWithTags: ['scope:appointments', 'scope:patients', 'scope:shared'],
            },
            {
              sourceTag: 'scope:patients',
              onlyDependOnLibsWithTags: ['scope:patients', 'scope:tasks', 'scope:shared'],
            },
            {
              sourceTag: 'scope:tasks',
              onlyDependOnLibsWithTags: ['scope:tasks', 'scope:patients', 'scope:shared'],
            },
            {
              sourceTag: 'scope:profile',
              onlyDependOnLibsWithTags: ['scope:profile', 'scope:shared'],
            },
            {
              sourceTag: 'scope:settings',
              onlyDependOnLibsWithTags: ['scope:settings', 'scope:shared'],
            },
            {
              sourceTag: 'scope:stubs',
              onlyDependOnLibsWithTags: ['scope:stubs', 'scope:shared'],
            },
            {
              sourceTag: 'scope:dashboard',
              onlyDependOnLibsWithTags: ['*'],
            },
            {
              sourceTag: 'scope:app',
              onlyDependOnLibsWithTags: ['*'],
            },
          ],
        },
      ],
      '@stylistic/lines-between-class-members': [
        'error',
        'always',
        { exceptAfterSingleLine: false },
      ],
      'import/order': ['error', { 'newlines-between': 'always' }],
      'import/newline-after-import': ['error', { count: 1 }],
    },
  },
  {
    files: ['**/*.html'],
    extends: [...angular.configs.templateRecommended, ...angular.configs.templateAccessibility],
    rules: {
      '@angular-eslint/template/prefer-control-flow': 'off',
      '@angular-eslint/template/label-has-associated-control': [
        'error',
        { controlComponents: ['z-select'] },
      ],
      'max-lines': [
        'error',
        {
          max: 149,
          skipBlankLines: true,
          skipComments: true,
        },
      ],
    },
  },
);
