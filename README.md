# vvc-fixtures-vue

A Vue 3 + TypeScript + Vite sample app used as a **test fixture for a visual design-mode tool**. It renders one page (`src/App.vue`) that deliberately exercises specific DOM/CSS patterns.

## Run in dev mode

```bash
npm install
npm run dev
```

Default dev server: **http://localhost:5173**

> Run in **dev mode**, not a production build. The design tool reads Vue dev-only metadata (`__vueParentComponent`, `__file`) that is present only in the dev server / non-minified build. `npm run build` output strips it.

Other scripts:

```bash
npm run build     # type-check (vue-tsc) + production build to dist/
npm run preview   # serve the production build
```

## What the fixture exercises

- **a. Keyed list** — `v-for` over 5 products with `:key="item.id"`, each a reusable `<ProductCard>` (title, price, remote `<img>` placeholder, inline `<svg>` star).
- **b. Non-keyed list** — the same 5 items keyed by `index` (the deliberate mis-bind case). The **Shuffle** button reorders the array so re-render reuses DOM nodes by position.
- **c. Shared component** — `<ProductCard>` is rendered 10 times (5 + 5).
- **d. Shadow-DOM web component** — a vanilla `<x-badge>` custom element (`src/x-badge.ts`) with an **open** shadow root, its own `<style>`, and a `<span class="chip">`.
- **e. Mixed CSS strategies**, one element each:
  1. inline `style="color:red !important"`
  2. a rule inside `@media (min-width:1px)` setting `letter-spacing:2px`
  3. a color driven by `var(--brand)`
  4. a Vue `<style scoped>` class (hashed `data-v-*` attribute)
  5. an element with `width: 40rem`
