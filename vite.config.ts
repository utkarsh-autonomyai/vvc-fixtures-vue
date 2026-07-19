import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    vue({
      // Treat <x-badge> as a native custom element, not a Vue component.
      template: {
        compilerOptions: {
          isCustomElement: (tag) => tag === 'x-badge',
        },
      },
    }),
  ],
})
