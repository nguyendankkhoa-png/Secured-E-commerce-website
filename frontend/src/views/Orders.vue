<template>
  <div class="orders">
    <h2>My Orders</h2>
    
    <div v-if="orders.length === 0" class="empty-orders">
      <p>You haven't placed any orders yet</p>
      <router-link to="/products" class="btn-primary">Start Shopping</router-link>
    </div>

    <div v-else class="orders-list">
      <div v-for="order in orders" :key="order.id" class="order-card">
        <div class="order-header">
          <h3>Order #{{ order.id }}</h3>
          <span class="status" :class="order.status">{{ order.status }}</span>
        </div>
        <p><strong>Date:</strong> {{ formatDate(order.createdAt) }}</p>
        <p><strong>Total:</strong> ${{ order.total.toFixed(2) }}</p>
        <router-link :to="`/orders/${order.id}`" class="btn-secondary">View Details</router-link>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'

interface Order {
  id: string
  createdAt: string
  total: number
  status: string
}

const orders = ref<Order[]>([])

const formatDate = (date: string) => {
  return new Date(date).toLocaleDateString()
}

onMounted(() => {
  // This will be fetched from API
  orders.value = []
})
</script>

<style scoped lang="scss">
.orders {
  h2 {
    margin-bottom: 2rem;
  }
}

.empty-orders {
  text-align: center;
  padding: 3rem;
  background: #f5f5f5;
  border-radius: 8px;

  p {
    color: #666;
    margin-bottom: 1rem;
  }

  .btn-primary {
    display: inline-block;
    background: #667eea;
    color: white;
    padding: 0.75rem 1.5rem;
    border-radius: 4px;
    text-decoration: none;
    font-weight: 500;

    &:hover {
      background: #5568d3;
    }
  }
}

.orders-list {
  display: grid;
  gap: 1rem;
}

.order-card {
  background: white;
  padding: 1.5rem;
  border-radius: 8px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);

  .order-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 1rem;

    h3 {
      margin: 0;
    }

    .status {
      padding: 0.25rem 0.75rem;
      border-radius: 4px;
      font-size: 0.875rem;
      font-weight: 500;

      &.pending {
        background: #fff3cd;
        color: #856404;
      }

      &.processing {
        background: #cfe2ff;
        color: #084298;
      }

      &.shipped {
        background: #d1e7dd;
        color: #0f5132;
      }

      &.delivered {
        background: #d1e7dd;
        color: #0f5132;
      }

      &.cancelled {
        background: #f8d7da;
        color: #842029;
      }
    }
  }

  p {
    margin: 0.5rem 0;
    color: #666;
  }

  .btn-secondary {
    display: inline-block;
    background: #f5f5f5;
    color: #333;
    padding: 0.5rem 1rem;
    border-radius: 4px;
    text-decoration: none;
    font-weight: 500;
    margin-top: 1rem;

    &:hover {
      background: #e8e8e8;
    }
  }
}
</style>
