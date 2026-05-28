<template>
  <div class="cart">
    <h2>Shopping Cart</h2>

    <div v-if="cartStore.items.length === 0" class="empty-cart">
      <p>Your cart is empty</p>
      <router-link to="/products" class="btn-primary">Continue Shopping</router-link>
    </div>

    <div v-else>
      <div class="cart-items">
        <div v-for="item in cartStore.items" :key="item.id" class="cart-item">
          <img :src="item.image" :alt="item.productName" />
          <div class="item-details">
            <h4>{{ item.productName }}</h4>
            <p>${{ item.price.toFixed(2) }}</p>
          </div>
          <div class="quantity-control">
            <button @click="decrementQuantity(item.id, item.quantity)">-</button>
            <input v-model.number="item.quantity" type="number" min="1" />
            <button @click="incrementQuantity(item.id, item.quantity)">+</button>
          </div>
          <p class="item-total">${{ (item.price * item.quantity).toFixed(2) }}</p>
          <button @click="removeFromCart(item.id)" class="btn-remove">Remove</button>
        </div>
      </div>

      <div class="cart-summary">
        <h3>Order Summary</h3>
        <p>Subtotal: <span>${{ cartStore.total.toFixed(2) }}</span></p>
        <p>Tax: <span>${{ (cartStore.total * 0.1).toFixed(2) }}</span></p>
        <p class="total">Total: <span>${{ (cartStore.total * 1.1).toFixed(2) }}</span></p>
        <router-link to="/checkout" class="btn-primary">Proceed to Checkout</router-link>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { onMounted } from 'vue'
import { useCartStore } from '@stores/cart'

const cartStore = useCartStore()

const incrementQuantity = async (itemId: string, currentQuantity: number) => {
  await cartStore.updateCartItem(itemId, currentQuantity + 1)
}

const decrementQuantity = async (itemId: string, currentQuantity: number) => {
  if (currentQuantity > 1) {
    await cartStore.updateCartItem(itemId, currentQuantity - 1)
  }
}

const removeFromCart = async (itemId: string) => {
  await cartStore.removeFromCart(itemId)
}

onMounted(() => {
  cartStore.fetchCart()
})
</script>

<style scoped lang="scss">
.cart {
  h2 {
    margin-bottom: 2rem;
  }
}

.empty-cart {
  text-align: center;
  padding: 3rem;
  background: #f5f5f5;
  border-radius: 8px;

  p {
    color: #666;
    margin-bottom: 1rem;
  }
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

.cart-items {
  margin-bottom: 2rem;
}

.cart-item {
  display: flex;
  gap: 1rem;
  padding: 1.5rem;
  background: white;
  border-radius: 8px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  margin-bottom: 1rem;
  align-items: center;

  img {
    width: 80px;
    height: 80px;
    object-fit: cover;
    border-radius: 4px;
  }

  .item-details {
    flex: 1;

    h4 {
      margin: 0;
    }

    p {
      margin: 0.5rem 0 0;
      color: #667eea;
      font-weight: 500;
    }
  }

  .quantity-control {
    display: flex;
    gap: 0.5rem;
    align-items: center;

    button {
      background: #f5f5f5;
      border: none;
      padding: 0.5rem 0.75rem;
      border-radius: 4px;
      cursor: pointer;

      &:hover {
        background: #e8e8e8;
      }
    }

    input {
      width: 50px;
      padding: 0.5rem;
      border: 1px solid #ddd;
      border-radius: 4px;
      text-align: center;
    }
  }

  .item-total {
    min-width: 80px;
    text-align: right;
    font-weight: 500;
  }

  .btn-remove {
    background: #ff6b6b;
    color: white;
    border: none;
    padding: 0.5rem 1rem;
    border-radius: 4px;
    cursor: pointer;

    &:hover {
      background: #ff5252;
    }
  }
}

.cart-summary {
  background: white;
  padding: 2rem;
  border-radius: 8px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  max-width: 400px;
  margin-left: auto;

  h3 {
    margin-top: 0;
  }

  p {
    display: flex;
    justify-content: space-between;
    margin: 1rem 0;
    color: #666;

    span {
      font-weight: 500;
      color: #333;
    }
  }

  .total {
    font-size: 1.25rem;
    font-weight: bold;
    padding-top: 1rem;
    border-top: 2px solid #f5f5f5;
    color: #667eea;
  }

  .btn-primary {
    display: block;
    width: 100%;
    text-align: center;
    margin-top: 1.5rem;
  }
}
</style>
