<template>
  <div class="home">
    <section class="hero">
      <div class="hero-content">
        <h1>Welcome to SecureShop</h1>
        <p>Your trusted secure e-commerce platform with enterprise-grade security</p>
        <router-link to="/products" class="btn-primary">Shop Now</router-link>
      </div>
    </section>

    <section class="features">
      <div class="feature">
        <h3>🔒 Secure</h3>
        <p>OWASP Top 10 compliant with end-to-end encryption</p>
      </div>
      <div class="feature">
        <h3>🔐 2FA Protection</h3>
        <p>Two-factor authentication with email and authenticator app</p>
      </div>
      <div class="feature">
        <h3>💳 Easy Payment</h3>
        <p>Fast and secure MoMo wallet payment integration</p>
      </div>
      <div class="feature">
        <h3>👤 Quick Login</h3>
        <p>Sign in with Google OAuth or email</p>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
import { onMounted } from 'vue'
import { useProductStore } from '@stores/product'

const productStore = useProductStore()

onMounted(() => {
  productStore.fetchProducts()
})
</script>

<style scoped lang="scss">
.home {
  width: 100%;
}

.hero {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  padding: 4rem 2rem;
  text-align: center;
  border-radius: 8px;
  margin-bottom: 3rem;

  h1 {
    font-size: 2.5rem;
    margin-bottom: 1rem;
  }

  p {
    font-size: 1.25rem;
    margin-bottom: 2rem;
  }
}

.btn-primary {
  display: inline-block;
  background: #ff6b6b;
  color: white;
  padding: 0.75rem 2rem;
  border-radius: 4px;
  text-decoration: none;
  font-weight: 500;
  transition: background 0.3s;

  &:hover {
    background: #ff5252;
  }
}

.features {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 2rem;
}

.feature {
  padding: 2rem;
  background: #f5f5f5;
  border-radius: 8px;
  text-align: center;

  h3 {
    font-size: 1.5rem;
    margin-bottom: 0.5rem;
  }

  p {
    color: #666;
  }
}
</style>
