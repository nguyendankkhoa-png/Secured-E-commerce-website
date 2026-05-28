<template>
  <div id="app" class="app">
    <header class="header">
      <div class="header-container">
        <router-link to="/" class="logo">
          <h1>SecureShop</h1>
        </router-link>
        <nav class="nav">
          <router-link to="/">Home</router-link>
          <router-link to="/products">Products</router-link>
          <router-link to="/cart" class="cart-link">
            Cart <span class="cart-count" v-if="cartStore.itemCount > 0">{{ cartStore.itemCount }}</span>
          </router-link>
          <template v-if="authStore.isLoggedIn">
            <router-link to="/orders">Orders</router-link>
            <div class="user-menu">
              <span>{{ authStore.user?.email }}</span>
              <button @click="logout" class="logout-btn">Logout</button>
            </div>
          </template>
          <template v-else>
            <router-link to="/login" class="btn-secondary">Login</router-link>
            <router-link to="/register" class="btn-primary">Register</router-link>
          </template>
        </nav>
      </div>
    </header>

    <main class="main-content">
      <router-view />
    </main>

    <footer class="footer">
      <div class="footer-content">
        <p>&copy; 2024 SecureShop. All rights reserved. OWASP Compliant.</p>
      </div>
    </footer>
  </div>
</template>

<script setup lang="ts">
import { useAuthStore } from '@stores/auth'
import { useCartStore } from '@stores/cart'

const authStore = useAuthStore()
const cartStore = useCartStore()

const logout = () => {
  authStore.logout()
}
</script>

<style scoped lang="scss">
.app {
  display: flex;
  flex-direction: column;
  min-height: 100vh;
}

.header {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  padding: 1rem 0;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
}

.header-container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 1rem;
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.logo {
  text-decoration: none;
  color: white;
  
  h1 {
    margin: 0;
    font-size: 1.5rem;
  }
}

.nav {
  display: flex;
  gap: 2rem;
  align-items: center;
  flex: 1;
  margin-left: 3rem;

  a {
    color: white;
    text-decoration: none;
    transition: opacity 0.3s;
    
    &:hover {
      opacity: 0.8;
    }
    
    &.router-link-active {
      border-bottom: 2px solid white;
      padding-bottom: 0.25rem;
    }
  }
}

.cart-link {
  position: relative;
}

.cart-count {
  position: absolute;
  top: -8px;
  right: -12px;
  background: #ff6b6b;
  color: white;
  border-radius: 50%;
  width: 20px;
  height: 20px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 0.75rem;
  font-weight: bold;
}

.user-menu {
  display: flex;
  align-items: center;
  gap: 1rem;
  margin-left: auto;
}

.btn-primary, .btn-secondary {
  padding: 0.5rem 1rem;
  border-radius: 4px;
  text-decoration: none;
  font-weight: 500;
  transition: all 0.3s;
  border: none;
  cursor: pointer;
}

.btn-primary {
  background: #ff6b6b;
  color: white;
  
  &:hover {
    background: #ff5252;
  }
}

.btn-secondary {
  background: transparent;
  color: white;
  border: 1px solid white;
  
  &:hover {
    background: rgba(255, 255, 255, 0.1);
  }
}

.logout-btn {
  background: #ff6b6b;
  color: white;
  padding: 0.5rem 1rem;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  font-weight: 500;
  transition: background 0.3s;

  &:hover {
    background: #ff5252;
  }
}

.main-content {
  flex: 1;
  max-width: 1200px;
  width: 100%;
  margin: 0 auto;
  padding: 2rem 1rem;
}

.footer {
  background: #333;
  color: white;
  text-align: center;
  padding: 2rem 1rem;
  margin-top: 4rem;
}

.footer-content {
  max-width: 1200px;
  margin: 0 auto;
}

@media (max-width: 768px) {
  .header-container {
    flex-direction: column;
    gap: 1rem;
  }

  .nav {
    flex-direction: column;
    width: 100%;
    gap: 0.5rem;
    margin-left: 0;
  }
}
</style>
