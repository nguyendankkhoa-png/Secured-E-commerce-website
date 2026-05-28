<template>
  <div class="products">
    <h2>Products</h2>
    
    <div class="filters">
      <input 
        v-model="searchQuery" 
        type="text" 
        placeholder="Search products..."
        @input="handleSearch"
      />
    </div>

    <div v-if="productStore.loading" class="loading">Loading products...</div>

    <div v-else class="products-grid">
      <div v-for="product in productStore.products" :key="product.id" class="product-card">
        <img :src="product.image" :alt="product.name" />
        <h3>{{ product.name }}</h3>
        <p class="description">{{ product.description.substring(0, 100) }}...</p>
        <p class="price">${{ product.price.toFixed(2) }}</p>
        <p class="stock" :class="{ 'out-of-stock': product.stock === 0 }">
          {{ product.stock > 0 ? `In Stock (${product.stock})` : 'Out of Stock' }}
        </p>
        <div class="card-footer">
          <router-link :to="`/products/${product.id}`" class="btn-secondary">View</router-link>
          <button 
            @click="addToCart(product.id)" 
            class="btn-primary"
            :disabled="product.stock === 0"
          >
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { useProductStore } from '@stores/product'
import { useCartStore } from '@stores/cart'
import { useRouter } from 'vue-router'
import { useAuthStore } from '@stores/auth'

const productStore = useProductStore()
const cartStore = useCartStore()
const authStore = useAuthStore()
const router = useRouter()

const searchQuery = ref('')

const handleSearch = () => {
  productStore.fetchProducts({ search: searchQuery.value })
}

const addToCart = async (productId: string) => {
  if (!authStore.isLoggedIn) {
    router.push('/login')
    return
  }

  try {
    await cartStore.addToCart(productId, 1)
    alert('Added to cart!')
  } catch (error) {
    alert('Failed to add to cart')
  }
}

onMounted(() => {
  productStore.fetchProducts()
})
</script>

<style scoped lang="scss">
.products {
  h2 {
    margin-bottom: 2rem;
  }
}

.filters {
  margin-bottom: 2rem;

  input {
    width: 100%;
    max-width: 400px;
    padding: 0.75rem;
    border: 1px solid #ddd;
    border-radius: 4px;
    font-size: 1rem;

    &:focus {
      outline: none;
      border-color: #667eea;
    }
  }
}

.loading {
  text-align: center;
  padding: 2rem;
  color: #666;
}

.products-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
  gap: 2rem;
}

.product-card {
  background: white;
  border-radius: 8px;
  overflow: hidden;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  transition: transform 0.3s, box-shadow 0.3s;

  &:hover {
    transform: translateY(-5px);
    box-shadow: 0 4px 16px rgba(0, 0, 0, 0.15);
  }

  img {
    width: 100%;
    height: 200px;
    object-fit: cover;
  }

  h3 {
    padding: 1rem 1rem 0.5rem;
    margin: 0;
    font-size: 1.1rem;
  }

  .description {
    padding: 0 1rem;
    color: #666;
    font-size: 0.875rem;
    margin: 0.5rem 0;
  }

  .price {
    padding: 0 1rem;
    font-size: 1.5rem;
    font-weight: bold;
    color: #667eea;
    margin: 0.5rem 0;
  }

  .stock {
    padding: 0 1rem;
    color: #27ae60;
    font-size: 0.875rem;
    margin: 0.5rem 0;

    &.out-of-stock {
      color: #e74c3c;
    }
  }
}

.card-footer {
  padding: 1rem;
  display: flex;
  gap: 0.5rem;

  a, button {
    flex: 1;
    padding: 0.5rem;
    border-radius: 4px;
    text-decoration: none;
    text-align: center;
    cursor: pointer;
    border: none;
    font-weight: 500;
    transition: background 0.3s;
  }

  .btn-secondary {
    background: #f5f5f5;
    color: #333;

    &:hover {
      background: #e8e8e8;
    }
  }

  .btn-primary {
    background: #667eea;
    color: white;

    &:hover:not(:disabled) {
      background: #5568d3;
    }

    &:disabled {
      background: #ccc;
      cursor: not-allowed;
    }
  }
}
</style>
