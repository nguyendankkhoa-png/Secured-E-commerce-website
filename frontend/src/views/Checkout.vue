<template>
  <div class="checkout">
    <h2>Checkout</h2>
    <p>Secure payment with MoMo wallet</p>
    
    <div class="checkout-container">
      <form @submit.prevent="handleCheckout" class="checkout-form">
        <h3>Shipping Address</h3>
        <div class="form-group">
          <label>Street Address</label>
          <input v-model="form.address" type="text" required />
        </div>

        <div class="form-group">
          <label>City</label>
          <input v-model="form.city" type="text" required />
        </div>

        <div class="form-group">
          <label>Postal Code</label>
          <input v-model="form.postalCode" type="text" required />
        </div>

        <h3>Payment Method</h3>
        <div class="payment-method">
          <input type="radio" id="momo" value="momo" v-model="form.paymentMethod" />
          <label for="momo">MoMo Wallet 💳</label>
        </div>

        <button type="submit" class="btn-primary">Proceed to Payment</button>
      </form>

      <div class="order-summary">
        <h3>Order Summary</h3>
        <p>Subtotal: <span>${{ cartStore.total.toFixed(2) }}</span></p>
        <p>Tax (10%): <span>${{ (cartStore.total * 0.1).toFixed(2) }}</span></p>
        <p class="total">Total: <span>${{ (cartStore.total * 1.1).toFixed(2) }}</span></p>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useCartStore } from '@stores/cart'

const router = useRouter()
const cartStore = useCartStore()

const form = ref({
  address: '',
  city: '',
  postalCode: '',
  paymentMethod: 'momo'
})

const handleCheckout = () => {
  // This will be implemented in the backend
  alert('Redirecting to MoMo payment...')
}
</script>

<style scoped lang="scss">
.checkout {
  h2 {
    margin-bottom: 0.5rem;
  }

  > p {
    color: #666;
    margin-bottom: 2rem;
  }
}

.checkout-container {
  display: grid;
  grid-template-columns: 2fr 1fr;
  gap: 2rem;
}

.checkout-form {
  background: white;
  padding: 2rem;
  border-radius: 8px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);

  h3 {
    margin-top: 0;
    color: #333;
  }
}

.form-group {
  margin-bottom: 1.5rem;

  label {
    display: block;
    margin-bottom: 0.5rem;
    font-weight: 500;
  }

  input {
    width: 100%;
    padding: 0.75rem;
    border: 1px solid #ddd;
    border-radius: 4px;
    font-size: 1rem;
    box-sizing: border-box;

    &:focus {
      outline: none;
      border-color: #667eea;
    }
  }
}

.payment-method {
  margin-bottom: 1.5rem;

  input {
    margin-right: 0.5rem;
  }

  label {
    margin: 0;
  }
}

.btn-primary {
  width: 100%;
  padding: 1rem;
  background: #667eea;
  color: white;
  border: none;
  border-radius: 4px;
  font-size: 1rem;
  font-weight: 500;
  cursor: pointer;

  &:hover {
    background: #5568d3;
  }
}

.order-summary {
  background: white;
  padding: 2rem;
  border-radius: 8px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  height: fit-content;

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
}

@media (max-width: 768px) {
  .checkout-container {
    grid-template-columns: 1fr;
  }
}
</style>
