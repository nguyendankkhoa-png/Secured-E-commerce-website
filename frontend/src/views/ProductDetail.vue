<template>
  <div class="product-detail">
    <div v-if="productStore.loading" class="loading">Loading...</div>
    <div v-else-if="productStore.currentProduct" class="product-content">
      <button @click="goBack" class="btn-back">← Back</button>
      
      <div class="product-container">
        <div class="product-image">
          <img :src="productStore.currentProduct.image" :alt="productStore.currentProduct.name" />
        </div>
        
        <div class="product-info">
          <h1>{{ productStore.currentProduct.name }}</h1>
          <p class="description">{{ productStore.currentProduct.description }}</p>
          
          <div class="product-meta">
            <p><strong>Price:</strong> ${{ productStore.currentProduct.price.toFixed(2) }}</p>
            <p><strong>Category:</strong> {{ productStore.currentProduct.category }}</p>
            <p><strong>Stock:</strong> {{ productStore.currentProduct.stock }}</p>
            <p><strong>Rating:</strong> ⭐ {{ productStore.currentProduct.rating }}/5</p>
          </div>

          <div v-if="productStore.currentProduct.stock > 0" class="quantity-selector">
            <label>Quantity:</label>
            <input v-model.number="quantity" type="number" min="1" :max="productStore.currentProduct.stock" />
          </div>

          <button 
            @click="addToCart" 
            class="btn-add-cart"
            :disabled="productStore.currentProduct.stock === 0"
          >
            {{ productStore.currentProduct.stock > 0 ? 'Add to Cart' : 'Out of Stock' }}
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useProductStore } from '@stores/product'
import { useCartStore } from '@stores/cart'
import { useAuthStore } from '@stores/auth'

const route = useRoute()
const router = useRouter()
const productStore = useProductStore()
const cartStore = useCartStore()
const authStore = useAuthStore()

const quantity = ref(1)

const goBack = () => router.back()

const addToCart = async () => {
  if (!authStore.isLoggedIn) {
    router.push('/login')
    return
  }

  try {
    await cartStore.addToCart(productStore.currentProduct!.id, quantity.value)
    alert('Added to cart!')
  } catch (error) {
    alert('Failed to add to cart')
  }
}

onMounted(async () => {
  const productId = route.params.id as string
  await productStore.fetchProductById(productId)
})
</script>

<style scoped lang="scss">
.product-detail {
  padding-top: 1rem;
}

.loading {
  text-align: center;
  padding: 2rem;
  color: #666;
}

.btn-back {
  background: #f5f5f5;
  border: none;
  padding: 0.5rem 1rem;
  border-radius: 4px;
  cursor: pointer;
  margin-bottom: 2rem;

  &:hover {
    background: #e8e8e8;
  }
}

.product-container {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 2rem;
  margin-bottom: 2rem;
}

.product-image {
  img {
    width: 100%;
    border-radius: 8px;
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  }
}

.product-info {
  h1 {
    margin-top: 0;
    color: #333;
  }

  .description {
    color: #666;
    line-height: 1.6;
    margin-bottom: 1.5rem;
  }
}

.product-meta {
  background: #f5f5f5;
  padding: 1.5rem;
  border-radius: 8px;
  margin-bottom: 1.5rem;

  p {
    margin: 0.5rem 0;
    color: #333;
  }
}

.quantity-selector {
  margin-bottom: 1.5rem;

  label {
    display: block;
    margin-bottom: 0.5rem;
    font-weight: 500;
  }

  input {
    padding: 0.5rem;
    border: 1px solid #ddd;
    border-radius: 4px;
    width: 100px;
  }
}

.btn-add-cart {
  width: 100%;
  padding: 1rem;
  background: #667eea;
  color: white;
  border: none;
  border-radius: 4px;
  font-size: 1rem;
  font-weight: 500;
  cursor: pointer;

  &:hover:not(:disabled) {
    background: #5568d3;
  }

  &:disabled {
    background: #ccc;
    cursor: not-allowed;
  }
}

@media (max-width: 768px) {
  .product-container {
    grid-template-columns: 1fr;
  }
}
</style>
