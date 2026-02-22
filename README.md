# UI Library Web Components

A framework-agnostic component library built with Web Components (Lit).

## Included starter components

- `ui-button`
- `ui-input`
- `ui-card`
- `ui-badge`
- `ui-modal`
- `ui-tabs` + `ui-tab-panel`
- `ui-toast`

## Quick start

```bash
npm install
npm run lint
npm run test:coverage
npm run test:a11y
npm run build
npm run storybook
```

## Usage

Import once to register all components:

```ts
import '@uilibrary/web-components';
```

### React

```tsx
import '@uilibrary/web-components';

export function App() {
  return <ui-button variant="primary">Save</ui-button>;
}
```

### Vue

```ts
import '@uilibrary/web-components';
```

```vue
<template>
  <ui-card>
    <span slot="header">Plan</span>
    <p>Starter tier active.</p>
    <ui-badge slot="footer" tone="success">Healthy</ui-badge>
  </ui-card>
</template>
```

### Angular

In `app.module.ts` (or `main.ts` for standalone setup):

```ts
import '@uilibrary/web-components';
```

And include `CUSTOM_ELEMENTS_SCHEMA` where required.

## Scripts

- `npm run lint`: ESLint check
- `npm run test`: unit tests
- `npm run test:coverage`: test coverage gate
- `npm run test:a11y`: accessibility tests
- `npm run security:audit`: npm dependency vulnerability scan
- `npm run build`: library build (`dist/`)
- `npm run storybook`: local Storybook
- `npm run build-storybook`: static Storybook build

## GitHub Actions

- `.github/workflows/ci.yml`: lint + tests + coverage + a11y + security + build
- `.github/workflows/security-codeql.yml`: CodeQL static analysis
- `.github/workflows/deploy-storybook.yml`: deploy Storybook to GitHub Pages

To publish Storybook, set GitHub Pages source to **GitHub Actions** in repository settings.

## Publish package

```bash
npm version patch
npm publish --access public
```
