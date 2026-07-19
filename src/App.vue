<script setup lang="ts">
import { ref } from 'vue'
import ProductCard from './components/ProductCard.vue'

interface Product {
  id: number
  title: string
  price: number
}

const items = ref<Product[]>([
  { id: 1, title: 'Nebula Mug', price: 12.5 },
  { id: 2, title: 'Aurora Notebook', price: 8 },
  { id: 3, title: 'Quasar Pen', price: 3.25 },
  { id: 4, title: 'Comet Sticker Pack', price: 5.75 },
  { id: 5, title: 'Meteor Tote', price: 18 },
])

function shuffle() {
  items.value = [...items.value].sort(() => Math.random() - 0.5)
}
</script>

<template>
  <main class="page">
    <h1>VVC Vue Fixtures</h1>
    <p>A dev-mode Vue 3 sample that exercises DOM/CSS patterns for a visual design-mode tool.</p>

    <section>
      <h2>a. Keyed list — <code>:key="item.id"</code></h2>
      <div class="grid">
        <ProductCard
          v-for="item in items"
          :key="item.id"
          :title="item.title"
          :price="item.price"
        />
      </div>
    </section>

    <section>
      <h2>b. Non-keyed list — <code>:key="index"</code> (mis-bind case)</h2>
      <button type="button" @click="shuffle">Shuffle</button>
      <div class="grid">
        <ProductCard
          v-for="(item, index) in items"
          :key="index"
          :title="item.title"
          :price="item.price"
        />
      </div>
    </section>

    <section>
      <h2>d. Shadow-DOM web component — <code>&lt;x-badge&gt;</code></h2>
      <x-badge label="In Stock"></x-badge>
    </section>

    <section>
      <h2>e. Mixed CSS strategies</h2>
      <ul class="css-samples">
        <li style="color:red !important">(i) inline <code>color:red !important</code></li>
        <li class="media-letterspaced">(ii) <code>@media (min-width:1px)</code> sets letter-spacing:2px</li>
        <li class="brand-text">(iii) color: <code>var(--brand)</code></li>
        <li class="scoped-highlight">(iv) scoped-CSS hashed class</li>
      </ul>
      <div class="wide-block">(v) element with <code>width: 40rem</code></div>
    </section>
  </main>
</template>

<style scoped>
.page {
  max-width: 960px;
  margin: 0 auto;
  padding: 24px;
}

section {
  margin: 28px 0;
}

.grid {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  margin-top: 12px;
}

button {
  margin-bottom: 8px;
}

.css-samples {
  list-style: none;
  padding: 0;
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.scoped-highlight {
  color: rgb(0, 128, 96);
  font-weight: 600;
}
</style>
