<script setup lang="ts">
defineProps<{
  title: string
  price: number
}>()
</script>

<template>
  <article class="product-card">
    <img
      class="product-thumb"
      src="https://placehold.co/80"
      :alt="title"
      width="80"
      height="80"
    />
    <div class="product-body">
      <h3 class="product-title">{{ title }}</h3>
      <p class="product-price">${{ price.toFixed(2) }}</p>
      <svg
        class="star-icon"
        width="16"
        height="16"
        viewBox="0 0 24 24"
        aria-hidden="true"
      >
        <path
          fill="currentColor"
          d="M12 2l2.9 6.3 6.9.7-5.2 4.6 1.5 6.8L12 17.8 5.9 20.4l1.5-6.8L2.2 9l6.9-.7z"
        />
      </svg>
    </div>
  </article>
</template>

<style scoped>
.product-card {
  display: flex;
  gap: 12px;
  align-items: center;
  padding: 12px;
  border: 1px solid #e2e2e2;
  border-radius: 8px;
  background: #fff;
}

.product-thumb {
  border-radius: 6px;
  flex: none;
}

.product-body {
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.product-title {
  margin: 0;
  font-size: 15px;
}

.product-price {
  margin: 0;
  color: #555;
}

.star-icon {
  color: #f5a623;
}
</style>
