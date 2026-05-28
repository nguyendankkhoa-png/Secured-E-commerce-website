<template>
  <div class="order-detail">
    <button @click="goBack" class="btn-back">← Back to Orders</button>
    <h2>Order Details</h2>
    <p class="placeholder">Order details will be displayed here</p>
  </div>
</template>

<script setup lang="ts">
import { useRouter } from 'vue-router'

const router = useRouter()

const goBack = () => router.back()
</script>

<style scoped lang="scss">
.order-detail {
  .btn-back {
    background: #f5f5f5;
    border: none;
    padding: 0.5rem 1rem;
    border-radius: 4px;
    cursor: pointer;
    margin-bottom: 1rem;

    &:hover {
      background: #e8e8e8;
    }
  }

  .placeholder {
    color: #666;
    font-style: italic;
  }
}
</style>
